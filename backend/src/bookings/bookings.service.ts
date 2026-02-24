import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';
import dayjs from 'dayjs';

@Injectable()
export class BookingsService {
    constructor(
        private prisma: PrismaService,
        private redis: RedisService,
    ) { }

    async create(customerId: string, dto: CreateBookingDto) {
        const { startTime, serviceId, employeeId } = dto;
        const start = dayjs(startTime);

        // Get service duration
        const service = await this.prisma.service.findUnique({ where: { id: serviceId } });
        if (!service) throw new BadRequestException('Service not found');

        const end = start.add(service.durationMin, 'minute');

        // Redis Lock Key
        const lockKey = `lock:booking:${employeeId}:${start.unix()}`;
        const acquired = await this.redis.acquireLock(lockKey, 10);

        if (!acquired) {
            throw new ConflictException('This slot is currently being booked by someone else. Please try again in a few seconds.');
        }

        try {
            // 1. Check Working Hours
            const dayOfWeek = start.day();
            const employee = await this.prisma.employee.findUnique({
                where: { id: employeeId },
                include: { workingHours: { where: { dayOfWeek } } },
            });

            if (!employee || employee.workingHours.length === 0) {
                throw new BadRequestException('Employee is not working on this day');
            }

            const wh = employee.workingHours[0];
            const whStart = dayjs(`${start.format('YYYY-MM-DD')} ${wh.startTime}`);
            const whEnd = dayjs(`${start.format('YYYY-MM-DD')} ${wh.endTime}`);

            if (start.isBefore(whStart) || end.isAfter(whEnd)) {
                throw new BadRequestException('Booking is outside employee working hours');
            }

            // 2. Check Overlapping Bookings
            const overlap = await this.prisma.booking.findFirst({
                where: {
                    employeeId,
                    status: { in: [BookingStatus.PENDING, BookingStatus.CONFIRMED] },
                    OR: [
                        { startTime: { lt: end.toDate() }, endTime: { gt: start.toDate() } },
                    ],
                },
            });

            if (overlap) {
                throw new ConflictException('Employee already has a booking at this time');
            }

            // 3. Create Booking
            return await this.prisma.booking.create({
                data: {
                    startTime: start.toDate(),
                    endTime: end.toDate(),
                    customerId,
                    employeeId,
                    serviceId,
                    status: BookingStatus.PENDING,
                },
            });
        } finally {
            await this.redis.releaseLock(lockKey);
        }
    }

    async findAll() {
        return this.prisma.booking.findMany({
            include: { customer: true, employee: true, service: true },
        });
    }

    async findByCustomer(customerId: string) {
        return this.prisma.booking.findMany({
            where: { customerId },
            include: { employee: true, service: true },
        });
    }

    async updateStatus(id: string, status: BookingStatus) {
        return this.prisma.booking.update({
            where: { id },
            data: { status },
        });
    }
}

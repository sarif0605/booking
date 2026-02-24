import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class EmployeesService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.EmployeeCreateInput) {
        return this.prisma.employee.create({ data });
    }

    async findAll() {
        return this.prisma.employee.findMany({
            include: { workingHours: true },
        });
    }

    async findOne(id: string) {
        return this.prisma.employee.findUnique({
            where: { id },
            include: { workingHours: true },
        });
    }

    async update(id: string, data: Prisma.EmployeeUpdateInput) {
        return this.prisma.employee.update({
            where: { id },
            data,
        });
    }

    async remove(id: string) {
        return this.prisma.employee.delete({
            where: { id },
        });
    }

    async setWorkingHours(employeeId: string, hours: { dayOfWeek: number; startTime: string; endTime: string }[]) {
        // Delete existing hours first
        await this.prisma.workingHour.deleteMany({
            where: { employeeId },
        });

        return this.prisma.employee.update({
            where: { id: employeeId },
            data: {
                workingHours: {
                    create: hours,
                },
            },
            include: { workingHours: true },
        });
    }
}

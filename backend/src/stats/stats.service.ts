import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import dayjs from 'dayjs';

@Injectable()
export class StatsService {
    constructor(private prisma: PrismaService) { }

    async getDashboardStats() {
        const today = dayjs().startOf('day').toDate();
        const startOfMonth = dayjs().startOf('month').toDate();

        // 1. Revenue
        const dailyRevenue = await this.prisma.transaction.aggregate({
            where: { createdAt: { gte: today }, status: 'SUCCESS' },
            _sum: { amount: true },
        });

        const monthlyRevenue = await this.prisma.transaction.aggregate({
            where: { createdAt: { gte: startOfMonth }, status: 'SUCCESS' },
            _sum: { amount: true },
        });

        // 2. Most Popular Services
        const popularServices = await this.prisma.booking.groupBy({
            by: ['serviceId'],
            _count: { id: true },
            orderBy: { _count: { id: 'desc' } },
            take: 5,
        });

        // Resolve service names
        const serviceDetails = await Promise.all(
            popularServices.map(async (ps: { serviceId: string; _count: { id: number } }) => {
                const service = await this.prisma.service.findUnique({ where: { id: ps.serviceId } });
                return { name: service?.name, count: ps._count.id };
            }),
        );

        // 3. Top Customers
        const topCustomers = await this.prisma.booking.groupBy({
            by: ['customerId'],
            _count: { id: true },
            orderBy: { _count: { id: 'desc' } },
            take: 5,
        });

        const customerDetails = await Promise.all(
            topCustomers.map(async (tc) => {
                const customer = await this.prisma.user.findUnique({ where: { id: tc.customerId } });
                return { name: customer?.name, count: tc._count.id };
            }),
        );

        // 4. Revenue growth for chart (last 7 days)
        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
            const date = dayjs().subtract(i, 'day');
            const start = date.startOf('day').toDate();
            const end = date.endOf('day').toDate();

            const rev = await this.prisma.transaction.aggregate({
                where: { createdAt: { gte: start, lte: end }, status: 'SUCCESS' },
                _sum: { amount: true },
            });

            last7Days.push({
                date: date.format('MMM DD'),
                revenue: rev._sum.amount || 0,
            });
        }

        return {
            dailyRevenue: dailyRevenue._sum.amount || 0,
            monthlyRevenue: monthlyRevenue._sum.amount || 0,
            popularServices: serviceDetails,
            topCustomers: customerDetails,
            revenueChart: last7Days,
        };
    }
}

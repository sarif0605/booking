import { Injectable } from '@nestjs/common';
const midtransClient = require('midtrans-client');
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentService {
    private snap: any;

    constructor(private prisma: PrismaService) {
        this.snap = new midtransClient.Snap({
            isProduction: false,
            serverKey: process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-XXXX',
            clientKey: process.env.MIDTRANS_CLIENT_KEY || 'SB-Mid-client-XXXX',
        });
    }

    async createTransaction(bookingId: string) {
        const booking = await this.prisma.booking.findUnique({
            where: { id: bookingId },
            include: { customer: true, service: true },
        });

        if (!booking) throw new Error('Booking not found');

        const parameter = {
            transaction_details: {
                order_id: `BOOK-${booking.id}-${Date.now()}`,
                gross_amount: booking.service.price,
            },
            customer_details: {
                first_name: booking.customer.name,
                email: booking.customer.email,
            },
            item_details: [
                {
                    id: booking.service.id,
                    price: booking.service.price,
                    quantity: 1,
                    name: booking.service.name,
                },
            ],
            usage_limit: 1,
        };

        const transaction = await this.snap.createTransaction(parameter);

        // Save transaction record to DB
        await this.prisma.transaction.create({
            data: {
                bookingId: booking.id,
                amount: booking.service.price,
                customerId: booking.customerId,
                method: 'MIDTRANS',
                status: 'PENDING',
                id: parameter.transaction_details.order_id, // temporarily use order_id as ID
            },
        });

        return transaction; // Contains redirect_url and token
    }

    async handleWebhook(payload: any) {
        const { order_id, transaction_status } = payload;

        let dbStatus = 'PENDING';
        let bookingStatus: any = 'PENDING';

        if (transaction_status === 'settlement' || transaction_status === 'capture') {
            dbStatus = 'SUCCESS';
            bookingStatus = 'CONFIRMED';
        } else if (transaction_status === 'deny' || transaction_status === 'cancel' || transaction_status === 'expire') {
            dbStatus = 'FAILED';
            bookingStatus = 'CANCELLED';
        }

        const transaction = await this.prisma.transaction.update({
            where: { id: order_id },
            data: { status: dbStatus },
            include: { booking: { include: { customer: true, service: true, employee: true } } },
        });

        if (bookingStatus !== 'PENDING') {
            await this.prisma.booking.update({
                where: { id: transaction.bookingId },
                data: { status: bookingStatus },
            });
        }

        return { transaction, bookingStatus };
    }
}

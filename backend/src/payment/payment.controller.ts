import { Controller, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { NotificationService } from '../notification/notification.service';
import { AuthGuard } from '../auth/guards/auth.guard';
import dayjs from 'dayjs';

@Controller('payment')
export class PaymentController {
    constructor(
        private readonly paymentService: PaymentService,
        private readonly notificationService: NotificationService,
    ) { }

    @UseGuards(AuthGuard)
    @Post('create/:bookingId')
    async create(@Param('bookingId') bookingId: string) {
        return this.paymentService.createTransaction(bookingId);
    }

    @Post('webhook')
    async webhook(@Body() payload: any) {
        const { transaction, bookingStatus } = await this.paymentService.handleWebhook(payload);

        if (bookingStatus === 'CONFIRMED') {
            const { customer, service, startTime } = transaction.booking;
            // In real scenario, user should have a phone field. We'll use a placeholder or check DB.
            // For now, if customer has phone:
            const phone = (customer as any).phone || '08123456789';
            const date = dayjs(startTime).format('DD MMM YYYY');
            const time = dayjs(startTime).format('HH:mm');

            await this.notificationService.sendBookingConfirmation(
                customer.name,
                phone,
                service.name,
                date,
                time
            );
        }

        return { status: 'OK' };
    }
}

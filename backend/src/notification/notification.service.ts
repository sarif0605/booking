import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class NotificationService {
    private readonly logger = new Logger(NotificationService.name);

    async sendWhatsApp(to: string, message: string) {
        const apiKey = process.env.WHATSAPP_API_KEY; // e.g., Fonnte API Key
        const url = 'https://api.fonnte.com/send';

        try {
            this.logger.log(`Sending WhatsApp to ${to}: ${message}`);

            // In production, uncomment this:
            /*
            await axios.post(url, {
              target: to,
              message: message,
            }, {
              headers: { Authorization: apiKey }
            });
            */

            return { success: true };
        } catch (error) {
            this.logger.error('Failed to send WhatsApp', error.message);
            return { success: false };
        }
    }

    async sendBookingConfirmation(customerName: string, phone: string, service: string, date: string, time: string) {
        const message = `Halo ${customerName}! 💇‍♂️\n\nBooking Anda untuk *${service}* telah dikonfirmasi.\n📅 Tanggal: ${date}\n⏰ Jam: ${time}\n\nTerima kasih telah memilih Luxury Salon!`;
        return this.sendWhatsApp(phone, message);
    }
}

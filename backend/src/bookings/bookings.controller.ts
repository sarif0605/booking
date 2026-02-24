import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { AuthGuard } from '../auth/guards/auth.guard';
import { Role, BookingStatus } from '@prisma/client';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('bookings')
@UseGuards(AuthGuard)
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Post()
    create(@Req() req: any, @Body() dto: CreateBookingDto) {
        return this.bookingsService.create(req.user.sub, dto);
    }

    @Get()
    @UseGuards(RolesGuard)
    @Roles(Role.ADMIN, Role.STAFF)
    findAll() {
        return this.bookingsService.findAll();
    }

    @Get('my')
    findMy(@Req() req: any) {
        return this.bookingsService.findByCustomer(req.user.sub);
    }

    @Patch(':id/status')
    @UseGuards(RolesGuard)
    @Roles(Role.ADMIN, Role.STAFF)
    updateStatus(@Param('id') id: string, @Body('status') status: BookingStatus) {
        return this.bookingsService.updateStatus(id, status);
    }
}

import { IsDateString, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateBookingDto {
    @IsDateString()
    startTime: string;

    @IsUUID()
    serviceId: string;

    @IsUUID()
    employeeId: string;
}

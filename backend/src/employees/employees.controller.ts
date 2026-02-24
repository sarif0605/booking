import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Prisma, Role } from '@prisma/client';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('employees')
export class EmployeesController {
    constructor(private readonly employeesService: EmployeesService) { }

    @Post()
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    create(@Body() data: Prisma.EmployeeCreateInput) {
        return this.employeesService.create(data);
    }

    @Get()
    findAll() {
        return this.employeesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.employeesService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    update(@Param('id') id: string, @Body() data: Prisma.EmployeeUpdateInput) {
        return this.employeesService.update(id, data);
    }

    @Post(':id/working-hours')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    setWorkingHours(
        @Param('id') id: string,
        @Body() hours: { dayOfWeek: number; startTime: string; endTime: string }[],
    ) {
        return this.employeesService.setWorkingHours(id, hours);
    }

    @Delete(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    remove(@Param('id') id: string) {
        return this.employeesService.remove(id);
    }
}

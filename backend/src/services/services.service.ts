import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ServicesService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.ServiceCreateInput) {
        return this.prisma.service.create({ data });
    }

    async findAll() {
        return this.prisma.service.findMany();
    }

    async findOne(id: string) {
        return this.prisma.service.findUnique({
            where: { id },
        });
    }

    async update(id: string, data: Prisma.ServiceUpdateInput) {
        return this.prisma.service.update({
            where: { id },
            data,
        });
    }

    async remove(id: string) {
        return this.prisma.service.delete({
            where: { id },
        });
    }
}

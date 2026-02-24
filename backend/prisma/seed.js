const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
    const adminPassword = await bcrypt.hash('admin123', 10);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@luxurysalon.com' },
        update: {},
        create: {
            email: 'admin@luxurysalon.com',
            name: 'Admin Owner',
            password: adminPassword,
            role: 'ADMIN',
        },
    });

    console.log('Seed data created:');
    console.log({ admin });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

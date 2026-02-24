import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private client: Redis;

    onModuleInit() {
        this.client = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
    }

    onModuleDestroy() {
        this.client.disconnect();
    }

    async set(key: string, value: string, ttl?: number) {
        if (ttl) {
            await this.client.set(key, value, 'EX', ttl);
        } else {
            await this.client.set(key, value);
        }
    }

    async get(key: string) {
        return this.client.get(key);
    }

    async del(key: string) {
        await this.client.del(key);
    }

    async acquireLock(key: string, ttl: number = 30): Promise<boolean> {
        const result = await this.client.set(key, 'locked', 'EX', ttl, 'NX');
        return result === 'OK';
    }

    async releaseLock(key: string) {
        await this.client.del(key);
    }
}

import 'reflect-metadata';
import * as n from '@nestjs/common';
import * as v from 'class-validator';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Account } from './dto/account.dto';
import { ApiService } from './services/api.service';
import { ErrorFilter } from './common/error.filter';
import { secret } from './config/jwt.config';
async function main() {
    if (process.argv.includes('--seed-admin')) {
        const app = await NestFactory.createApplicationContext(AppModule);
        try {
            const d = Object.assign(new Account(), { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: 'admin' });
            await v.validateOrReject(d);
            const result = await app.get(ApiService).account(d);
            console.log('Created administrator:', result.email);
        }
        catch {
            console.error('Admin creation failed. Check credentials, password policy, and duplicate email.');
            process.exitCode = 1;
        }
        finally {
            await app.close();
        }
    }
    else {
        const app = await NestFactory.create(AppModule);
        secret();
        app.setGlobalPrefix('api/v1');
        app.useGlobalPipes(new n.ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }));
        app.useGlobalFilters(new ErrorFilter());
        await app.listen(Number(process.env.PORT ?? 3000), '127.0.0.1');
    }
}
void main();

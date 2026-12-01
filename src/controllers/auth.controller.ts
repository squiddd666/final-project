import * as n from '@nestjs/common';
import { ApiService } from '../services/api.service';
import { Login } from '../dto/login.dto';
import { Account } from '../dto/account.dto';
@n.Controller('auth')
export class AuthController {
    private attempts = new Map<string, {
        count: number;
        until: number;
    }>();
    constructor(private api: ApiService) { }
    @n.Post('login')
    @n.HttpCode(200)
    login(
    @n.Body()
    d: Login, 
    @n.Req()
    r: any) {
        const now = Date.now();
        for (const [ip, entry] of this.attempts)
            if (entry.until <= now)
                this.attempts.delete(ip);
        const entry = this.attempts.get(r.ip) ?? { count: 0, until: now + 60000 };
        if (++entry.count > 10)
            throw new n.HttpException('Try again in one minute', 429);
        this.attempts.set(r.ip, entry);
        return this.api.login(d);
    }
    @n.Get('profile')
    profile(
    @n.Req()
    r: any) { return this.api.identity(r); }
    @n.Post('accounts')
    async create(
    @n.Req()
    r: any, 
    @n.Body()
    d: Account) { await this.api.identity(r, ['admin']); return this.api.account(d); }
}

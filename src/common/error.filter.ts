import * as n from '@nestjs/common';
@n.Catch()
export class ErrorFilter implements n.ExceptionFilter {
    catch(e: any, h: n.ArgumentsHost) {
        const sql = e?.driverError?.code;
        const status = e instanceof n.HttpException ? e.getStatus() : ['ER_DUP_ENTRY', 'ER_ROW_IS_REFERENCED_2'].includes(sql) ? 409 : sql === 'ER_NO_REFERENCED_ROW_2' ? 404 : 500;
        const raw: any = e instanceof n.HttpException ? e.getResponse() : null;
        const message = typeof raw === 'string' ? raw : raw?.message ?? ({ 409: 'Duplicate or referenced record', 404: 'Related record not found' } as any)[status] ?? 'Internal server error';
        h.switchToHttp().getResponse().status(status).json({ success: false, statusCode: status, message: Array.isArray(message) ? 'Validation failed' : message, errors: Array.isArray(message) ? message : [message], timestamp: new Date().toISOString() });
    }
}

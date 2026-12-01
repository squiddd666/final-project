import * as n from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { schemas } from './entities/schemas';
import { ApiService } from './services/api.service';
import { ApiRepository } from './repositories/api.repository';
import { AuthController } from './controllers/auth.controller';
import { StudentsController } from './controllers/students.controller';
import { TeachersController } from './controllers/teachers.controller';
import { CoursesController } from './controllers/courses.controller';
import { EnrollmentsController } from './controllers/enrollments.controller';
import { AttendancesController } from './controllers/attendances.controller';
import { GradesController } from './controllers/grades.controller';
@n.Module({ imports: [ConfigModule.forRoot({ isGlobal: true }), TypeOrmModule.forRootAsync({ useFactory: () => ({
                type: 'mysql', host: process.env.DB_HOST ?? '127.0.0.1', port: Number(process.env.DB_PORT ?? 3306), username: process.env.DB_USERNAME ?? 'root', password: process.env.DB_PASSWORD ?? '', database: 'edutrack', entities: schemas, synchronize: false, retryAttempts: 1
            }) })], controllers: [AuthController, StudentsController, TeachersController, CoursesController, EnrollmentsController, AttendancesController, GradesController], providers: [ApiService, ApiRepository] })
export class AppModule {
}

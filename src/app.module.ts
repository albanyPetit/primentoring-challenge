import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
//modules
import { UsersModule } from './users/users.module';
import { CreditsModule } from './credits/credits.module';
import { BookingsModule } from './bookings/bookings.module';
//entities
//import { User } from './users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'primentoring',
      autoLoadEntities: true,
      synchronize: true
    }),
    UsersModule,
    CreditsModule,
    BookingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

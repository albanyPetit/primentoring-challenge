import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { CreditsService } from 'src/credits/credits.service';
import { CreditPackage } from 'src/credits/entities/credit-package.entity';
import { CreditTransaction } from 'src/credits/entities/credit-transaction.entity';
import { UserCredit } from 'src/credits/entities/user-credit.entity';
import { User } from 'src/users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, CreditPackage, CreditsService, CreditTransaction, UserCredit, User])],
  controllers: [BookingsController],
  providers: [BookingsService, CreditsService, CreditTransaction, UserCredit, User]
})
export class BookingsModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserCredit } from './entities/user-credit.entity';
import { CreditPackage } from './entities/credit-package.entity';
import { CreditTransaction } from './entities/credit-transaction.entity';
import { CreditsController } from './credits.controller';
import { CreditsService } from './credits.service';
import { User } from 'src/users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserCredit, CreditPackage, CreditTransaction, User])],
  controllers: [CreditsController],
  providers: [CreditsService]
})
export class CreditsModule {}

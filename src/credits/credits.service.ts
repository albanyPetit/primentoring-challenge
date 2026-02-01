import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreditPackage } from './entities/credit-package.entity';
import { CreditTransaction } from './entities/credit-transaction.entity';
import { UserCredit } from './entities/user-credit.entity';
import { CreditTransactionType } from './enums/credit-transaction-type.enum';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class CreditsService {
  constructor(
    @InjectRepository(CreditPackage) private creditPackageRepo: Repository<CreditPackage>,
    @InjectRepository(CreditTransaction) private creditTransRepo: Repository<CreditTransaction>,
    @InjectRepository(UserCredit) private userCreditRepo: Repository<UserCredit>,
    @InjectRepository(User) private userRepo: Repository<User>){}

  findAll(){
    //listing all active credite packages
    return this.creditPackageRepo.find({where: {isActive: true}});
  }

  async findUserBalance(userId: number){
    //get current user's credit balance
    const credit = await this.userCreditRepo.findOne({
      where: {user: {id: userId}},
      relations: ['user']
    });
    if(!credit){
      throw new NotFoundException('User credit not found');
    }
    return {
      balance: credit.balance
    }
  }

  async updateCreditPackage(userId: number, packageId: number){
    //purchase a credit package

    const user = await this.userRepo.findOne({where: {id: userId}});
    if(!user){
      throw new NotFoundException('User not found');
    }

    //validating that the package exists and is active
    const creditPackage = await this.creditPackageRepo.findOne({where: {id: packageId, isActive: true}});
    if(!creditPackage){
      throw new NotFoundException('Package not found or not active');
    }

    let userCredit = await this.userCreditRepo.findOne({where: {user: {id: userId}}});

    if(!userCredit){
      //this must be the first transaction
      userCredit = this.userCreditRepo.create({user: user});
    }

    userCredit.balance += creditPackage.credits;
    await this.userCreditRepo.save(userCredit);

    //creating a purchase transaction record
    const purchase = this.creditTransRepo.create({
      user: user,
      amount: creditPackage.credits,
      type: CreditTransactionType.PURCHASE
    });
    await this.creditTransRepo.save(purchase);

    //returning updated balance with a message
    return {
      message: 'Credits purchased successfully',
      newBalance: userCredit.balance
    }
  }

  findACreditTransHistory(){}

  async consumeCredits(userId: number, amount: number){
    //this method evaluates that the mentee has sufficient credits

    //get current user's credit balance
    const credit = await this.userCreditRepo.findOne({
      where: {user: {id: userId}},
      relations: ['user']
    });
    if(!credit){
      throw new NotFoundException('User credit not found');
    }

    if(credit.balance < amount){
      throw new BadRequestException('Insufficient credits');
    }

    //update the balance and the totalUsed with the credits consumed
    credit.balance -= amount;
    credit.totalUsed =+ amount;

    await this.userCreditRepo.save(credit);

    const transaction = this.creditTransRepo.create({
      user: credit.user,
      amount: amount,
      type: CreditTransactionType.BOOKING
    });

    await this.creditTransRepo.save(transaction);

    return {
      message: 'Credits consumed successfully',
      newBalance: credit.balance
    };

  }

}

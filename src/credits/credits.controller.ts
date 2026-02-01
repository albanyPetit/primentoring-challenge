import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { CreditsService } from './credits.service';

@Controller('credits')
export class CreditsController {

  constructor(private creditsService: CreditsService){}

  @Get('/packages')
  findActiveCreditPackages(){
    console.log("we're in controller finding active packages");
    return this.creditsService.findAll();
  }

  @Post('/purchase/:id') //later, should be the current user and a specific creditPackage
  purchaseACredit(@Param('id') userId: string){
    console.log("we're in controller simulating a purchase");
    return this.creditsService.updateCreditPackage(parseInt(userId), 1);
  }

  @Get('/balance/:id') //later, should be the current user
  findUserBalance(@Param('id') userId: string){
    console.log("we're in controller finding user balance")
    return this.creditsService.findUserBalance(parseInt(userId));
  }

  @Get('/transactions')
  findTransactionHistory(){
    console.log("we're in controller finding an user's transaction history")
  }
}

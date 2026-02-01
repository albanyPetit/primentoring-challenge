import { CreditsService } from './../credits/credits.service';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class BookingsService {

  constructor(
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>,
    private creditsService: CreditsService){}

  findOne(id: number){
  //getting a specific booking
  return this.bookingRepo.findOne({where: {id}});
  }

  async createBooking(userIdMentor: number, userIdMentee: number, duration: number, scheduledAt: Date){
    //validate scheduledAt is in the future
    const now = new Date();
    const minDate = new Date(now.getTime() + 24*60*60*1000);
    console.log(minDate);
    console.log(scheduledAt);

    if(scheduledAt < minDate){
      throw new BadRequestException('Booking must be scheduled at least 24 hours in advance');
    }
    
    //we calculate the credits required for the booking
    let credits = duration == 30 ? 1 : 2;

    //consume credits
    await this.creditsService.consumeCredits(userIdMentee, credits);

    //creating the booking
    const booking = this.bookingRepo.create({
      userMentor: {id: userIdMentor},
      userMentee: {id: userIdMentee},
      creditsUsed: credits,
      duration,
      scheduledAt
    });

    return this.bookingRepo.save(booking);
  }

}

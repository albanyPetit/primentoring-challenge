import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings')
export class BookingsController {
  constructor(private bookingsService: BookingsService){}

  @Get('/:id')
  findBookingDetails(@Param('id') bookingId: string){
    console.log("we're in controller finding a booking");
    return this.bookingsService.findOne(parseInt(bookingId));
  }

  @Post()
  async createABooking(@Body() body: CreateBookingDto){
    console.log("we're in controller creating a booking");
    /*
    console.log(body);
    const scheduledAt = new Date(body.scheduledAt);
    const booking = await this.bookingsService.createBooking(body.idMentor, body.idMentee, body.duration, scheduledAt);
    return booking;
    */
  }

}

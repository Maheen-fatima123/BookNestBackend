import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common'
import { ReservationsService } from './reservations.service'
import { CreateReservationDto } from './dto/create-reservation.dto'

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Get('user/:userId')
  findForUser(@Param('userId') userId: string) {
    return this.reservationsService.findForUser(userId)
  }

  @Post()
  create(@Body() dto: CreateReservationDto) {
    return this.reservationsService.create(dto)
  }

  @Put(':id/pickup')
  pickup(@Param('id') id: string) {
    return this.reservationsService.pickup(id)
  }

  @Patch(':id/extend/:bookId')
  extend(@Param('id') id: string, @Param('bookId') bookId: string) {
    return this.reservationsService.extend(id, bookId)
  }

  @Delete(':id')
  cancel(@Param('id') id: string) {
    return this.reservationsService.cancel(id)
  }
}

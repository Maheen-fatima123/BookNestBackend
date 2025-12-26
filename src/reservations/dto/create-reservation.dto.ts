import { ArrayNotEmpty, IsArray, IsDateString, IsIn, IsInt, IsUUID, Min, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'

class ReservationItemDto {
  @IsUUID()
  bookId!: string

  @IsInt()
  @Min(1)
  quantity!: number

  @IsDateString()
  pickupDate!: string

  @IsInt()
  @IsIn([7, 14, 21])
  duration!: number
}

export class CreateReservationDto {
  @IsUUID()
  userId!: string

  // status is set server-side as 'pending'
  // optional client-provided status is ignored
  // kept for forward-compat but not required

  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => ReservationItemDto)
  items!: ReservationItemDto[]
}

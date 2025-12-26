import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common'
import { WishlistService } from './wishlist.service'

@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get(':userId')
  list(@Param('userId') userId: string) {
    return this.wishlistService.list(userId)
  }

  @Post()
  add(@Body() body: { userId: string; bookId: string }) {
    return this.wishlistService.add(body.userId, body.bookId)
  }

  @Delete(':userId/:bookId')
  remove(@Param('userId') userId: string, @Param('bookId') bookId: string) {
    return this.wishlistService.remove(userId, bookId)
  }
}

import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { PrismaService } from './prisma.service'
import { AppController } from './app.controller'
import { BooksModule } from './books/books.module'
import { ReviewsModule } from './reviews/reviews.module'
import { ReservationsModule } from './reservations/reservations.module'
import { WishlistModule } from './wishlist/wishlist.module'
import { UsersModule } from './users/users.module'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), BooksModule, ReviewsModule, ReservationsModule, WishlistModule, UsersModule],
  controllers: [AppController],
  providers: [PrismaService],
})
export class AppModule {}

import { Module } from '@nestjs/common'
import { UsersController } from './users.controller'
import { UsersService } from './users.service'
import { PrismaService } from '../prisma.service'
import { UsersSummaryController } from './users.summary.controller'

@Module({
  controllers: [UsersController, UsersSummaryController],
  providers: [UsersService, PrismaService],
})
export class UsersModule {}

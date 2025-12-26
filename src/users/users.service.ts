import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreateDemo() {
    const email = 'demo@booknest.local'
    const user = await this.prisma.user.upsert({
      where: { email },
      update: {},
      create: { name: 'Demo User', email, membershipId: 'MEM-0001' },
    })
    return user
  }
}

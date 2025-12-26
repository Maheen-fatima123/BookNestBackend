import { Controller, Get } from '@nestjs/common'

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      message: 'BookNest API',
      version: '1.0.0',
      endpoints: {
        books: '/books',
        reviews: '/reviews',
        reservations: '/reservations',
        wishlist: '/wishlist',
        users: '/users/demo',
      },
    }
  }

  @Get('health')
  health() {
    return { status: 'ok', timestamp: new Date().toISOString() }
  }
}

import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors()
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  const port = process.env.PORT || 4000
  await app.listen(port, '0.0.0.0')
  console.log(`API listening on http://localhost:${port}`)
}

bootstrap().catch((err) => {
  console.error('Error starting server:', err)
  process.exit(1)
})

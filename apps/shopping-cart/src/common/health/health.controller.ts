import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return { status: 'OK', message: 'Health check passed for shopping-cart' };
  }
}

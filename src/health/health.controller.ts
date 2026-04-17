import { Controller, Get, HttpStatus } from '@nestjs/common';

import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('live')
  live() {
    return this.healthService.live();
  }

  @Get('ready')
  async ready() {
    const status = await this.healthService.ready();

    if (!status.ok) {
      return {
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        ...status,
      };
    }

    return status;
  }
}

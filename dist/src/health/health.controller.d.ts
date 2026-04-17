import { HttpStatus } from '@nestjs/common';
import { HealthService } from './health.service';
export declare class HealthController {
  private readonly healthService;
  constructor(healthService: HealthService);
  live(): {
    ok: boolean;
    service: string;
    timestamp: string;
  };
  ready(): Promise<
    | {
        ok: boolean;
        db: boolean;
        timestamp: string;
      }
    | {
        ok: boolean;
        db: boolean;
        timestamp: string;
        statusCode: HttpStatus;
      }
  >;
}

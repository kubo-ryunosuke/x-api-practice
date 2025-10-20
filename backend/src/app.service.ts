import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'NestJS backend is running on Docker!'
    };
  }
}

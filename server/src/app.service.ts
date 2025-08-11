import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const test = 'test1';
    return `${test} Hello World!`;
  }
}

import { Controller, Get } from '@nestjs/common';

const APP_VERSION = '1.0.0';

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      status: 'ok',
      app: 'nestjs-autodeploy-test',
      version: APP_VERSION,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('/new-info')
  getNewInfo() {
    return {
      status: 'notOk',
    };
  }

  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }
}

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern } from '@nestjs/microservices';
import { GetUserRequestDto } from './dtos/get-user-request.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

 @MessagePattern('get_user')
  getUser(data: GetUserRequestDto): string {
    return this.appService.getUser(data);
  }
}

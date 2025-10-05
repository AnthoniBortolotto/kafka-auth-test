import { Injectable } from '@nestjs/common';
import { GetUserRequestDto } from './dtos/get-user-request.dto';

@Injectable()
export class AppService {
  private readonly users = {
    123: '43245',
    345: '54354',
    456: '65465',
  }

  getUser(getUserRequest: GetUserRequestDto) {
    console.log('Fetching user with ID:', getUserRequest);
    const result = this.users[getUserRequest.userId] || 'User not found';
    console.log('Result:', result);
    return result;
  }
}

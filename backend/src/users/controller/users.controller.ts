import { UsersService } from './../service/users.service';
import { Controller, Post, Body } from '@nestjs/common';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('signup')
  signup(@Body() body) {
    return this.usersService.signup(body.email, body.password);
  }

  @Post('login')
  login(@Body() body) {
    return this.usersService.login(body.email, body.password);
  }
}

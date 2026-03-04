import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from '../schema/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async signup(email: string, password: string) {
    const hash = await bcrypt.hash(password, 10);

    const user = new this.userModel({
      email,
      password: hash,
      loginAttempts: 0,
    });

    return user.save();
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    if (user.lockUntil && user.lockUntil > new Date()) {
      throw new UnauthorizedException('Cuenta bloqueada por 3 minutos');
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      user.loginAttempts += 1;

      if (user.loginAttempts >= 3) {
        user.lockUntil = new Date(Date.now() + 3 * 60 * 1000);
        user.loginAttempts = 0;
      }

      await user.save();

      throw new UnauthorizedException('Credenciales invalidas');
    }

    user.loginAttempts = 0;
    user.lockUntil = null;

    await user.save();

    return {
      message: 'Ingreso exitoso',
    };
  }
}

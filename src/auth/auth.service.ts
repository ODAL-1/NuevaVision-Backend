import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { comparePassword } from 'src/common/utils/password.utils';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(identifier: string, password: string) {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);

    const user = isEmail
      ? await this.userService.findUserByEmail(identifier)
      : await this.userService.findUserByUsername(identifier);

    const isValidPassword = await comparePassword(password, user.password);

    if (!user && !isValidPassword)
      throw new UnauthorizedException(
        '¡Usuario no encontrado, credenciales invalidas!',
      );

    const payload = {
      email: user.email,
      username: user.username,
      profilePicture: user.profilePicture,
      privilege: user.privilege,
    };

    const token = this.jwtService.sign(payload);

    return { token };
  }
}

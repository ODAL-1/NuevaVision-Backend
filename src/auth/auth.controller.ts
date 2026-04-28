import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { UserCredentialsDTO } from 'src/common/dtos/user-credentials.dto';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión con usuario o email y contraseña' })
  @ApiResponse({ status: 200, description: 'Sesión iniciada correctamente' })
  @ApiResponse({ status: 401, description: 'Credenciales inválidas' })
  async loginWithIdentifierAndPassword(
    @Body() userCredentials: UserCredentialsDTO,
  ) {
    return this.authService.validateUser(
      userCredentials.identifier,
      userCredentials.password,
    );
  }
}

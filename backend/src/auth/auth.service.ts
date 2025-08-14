import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import { User } from '../models/user.model';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await bcrypt.compare(password, user.password))) {
      const plainUser = user.get({ plain: true });
      const { password, ...userWithoutPassword } = plainUser;
      return userWithoutPassword;
    }
    return null;
  }

  async login(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      schema: user.schema_name,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async signup(signupDto: SignupDto): Promise<User> {
    const { name, email, password, schema_name } = signupDto;

    const hashedPassword = await bcrypt.hash(password, 10);

    // Step 1: Create user in `public.users`
    const user = await this.usersService.create({
      name,
      email,
      password: hashedPassword,
      schema_name,
    });

    // Step 2: Create a copy in the business-specific schema
    const shadowUserData = {
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      schema_name: user.schema_name,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };

    // Dynamically bind the User model to the business schema
    const ShadowUserModel = User.schema(schema_name);

    await ShadowUserModel.create(shadowUserData);

    return user;
  }
}

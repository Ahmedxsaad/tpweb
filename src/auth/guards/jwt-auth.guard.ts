import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// @UseGuards(JwtAuthGuard) on a route = "logged-in users only":
// it runs JwtStrategy and answers 401 if the token is missing or invalid.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

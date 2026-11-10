import { HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NextFunction, Request, Response } from 'express';
// jsonwebtoken is CommonJS: in this ESM project only the default import works.
import jwt from 'jsonwebtoken';
import { JwtPayload } from '../interfaces/jwt-payload.interface.js';
import { AUTH_MESSAGES } from '../validation/validation-messages.js';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}

  use(request: Request, response: Response, next: NextFunction): void {
    const token = request.headers['auth-user'];

    if (typeof token !== 'string') {
      this.deny(response, AUTH_MESSAGES.missingToken);
      return;
    }

    let payload: unknown;
    try {
      // verify, not decode: decode skips the signature, so anyone could forge a userId.
      payload = jwt.verify(
        token,
        this.configService.getOrThrow<string>('JWT_SECRET'),
      );
    } catch {
      this.deny(response, AUTH_MESSAGES.invalidToken);
      return;
    }

    if (!this.hasUserId(payload)) {
      this.deny(response, AUTH_MESSAGES.missingUserId);
      return;
    }

    request.userId = payload.userId;
    next();
  }

  // The slide asks for a response to the client, so we answer and never call next().
  private deny(response: Response, message: string): void {
    response.status(HttpStatus.UNAUTHORIZED).json({ message });
  }

  // verify returns a string when the payload is a string, hence the object check.
  private hasUserId(payload: unknown): payload is JwtPayload {
    return (
      typeof payload === 'object' &&
      payload !== null &&
      typeof (payload as JwtPayload).userId === 'number'
    );
  }
}

import { HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NextFunction, Request, Response } from 'express';
// jsonwebtoken is a CommonJS package: in this ESM project
// `import { verify } from 'jsonwebtoken'` crashes, the default import works.
import jwt from 'jsonwebtoken';
import { AUTH_MESSAGES } from '../validation/validation-messages.js';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction): void {
    const token = req.get('auth-user');
    const userId = token ? this.extractUserId(token) : undefined;

    if (userId === undefined) {
      res.status(HttpStatus.UNAUTHORIZED).json({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: AUTH_MESSAGES.cannotAccess,
      });
      return; // no next(): the request stops here
    }

    req.userId = userId;
    next(); // let the request continue to the controller
  }

  // Returns the userId of a valid token, or undefined if the token is
  // invalid (bad signature, malformed) or has no numeric userId.
  private extractUserId(token: string): number | undefined {
    try {
      const payload = jwt.verify(
        token,
        this.configService.getOrThrow<string>('JWT_SECRET'),
      );
      if (typeof payload === 'object' && typeof payload.userId === 'number') {
        return payload.userId;
      }
    } catch {
      // verify throws when the token is invalid: treated like no token
    }
    return undefined;
  }
}

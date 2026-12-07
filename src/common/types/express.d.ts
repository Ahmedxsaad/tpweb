// Tells TypeScript that an Express request can now carry a userId
// (the AuthMiddleware puts it there, the @UserId() decorator reads it).
declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export {};

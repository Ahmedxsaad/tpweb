// Declaration merging: adds userId to Express's Request so the middleware can
// attach it and the @UserId() decorator can read it without a cast.
declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export {};

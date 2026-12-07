// Tells TypeScript that an Express request can now carry a userId
// (the exercise 1 AuthMiddleware puts it there; unused on the auth branch).
declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export {};

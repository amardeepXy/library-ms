import { z } from "zod";

// import {UserPayloadSchema}

declare global {
  namespace Express {
    interface Request {
      user?: z.infer<typeof UserPayloadSchema>;

      data?: Record<string, unknown>
    }
  }
}

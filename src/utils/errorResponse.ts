export class ErrorResponse<T> extends Error {
  ok: boolean;
  constructor(
    public statusCode: number,
    public message: string,
    public err: T[] | [] = []
  ) {
    super(message);
    this.ok = false;
    Error.captureStackTrace(this, this.constructor);
  }

}

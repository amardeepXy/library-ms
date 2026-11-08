
export class AppError extends Error {
  constructor(
    public message: string, public status: number, public issues: any
  ) {
    super(message);
  }
}

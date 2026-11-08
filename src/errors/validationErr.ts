import { AppError } from "./AppError";

export class ValidationError extends AppError {

  constructor(public message: string, public readonly issues: any) {
    super(message, 400, issues);
    this.name = "ValidatinError"
  }
}

export class ApiResponse<T> {
  status: number;
  message: string;
  ok: boolean;
  data: T[];

  constructor(status: number, message: string, data?: T[]) {
    this.status = status;
    this.message = message;
    this.ok = true;
    this.data = data ?? [];
  }
}


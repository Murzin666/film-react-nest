import { LoggerService } from '@nestjs/common';

export abstract class BaseLogger implements LoggerService {
  abstract formatMessage(
    level: string,
    message: any,
    ...optionalParams: any[]
  ): string;

  abstract log(message: any, ...optionalParams: any[]): void;
  abstract error(message: any, ...optionalParams: any[]): void;
  abstract warn(message: any, ...optionalParams: any[]): void;
  abstract debug?(message: any, ...optionalParams: any[]): void;
  abstract verbose?(message: any, ...optionalParams: any[]): void;
  abstract fatal?(message: any, ...optionalParams: any[]): void;

  protected getTimestamp(): string {
    return new Date().toISOString();
  }

  protected formatContext(context?: string): string {
    return context || '';
  }

  protected formatError(error: any): any {
    if (error instanceof Error) {
      return {
        message: error.message,
        name: error.name,
        stack: error.stack,
      };
    }
    return error;
  }
}

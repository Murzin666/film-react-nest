import { Injectable } from '@nestjs/common';
import { BaseLogger } from './abstract.logger';

@Injectable()
export class JsonLogger extends BaseLogger {
  private readonly levels = {
    log: 'INFO',
    error: 'ERROR',
    warn: 'WARN',
    debug: 'DEBUG',
    verbose: 'VERBOSE',
    fatal: 'FATAL',
  };

  formatMessage(level: string, message: any, ...optionalParams: any[]): string {
    const logEntry: any = {
      timestamp: this.getTimestamp(),
      level: this.levels[level] || level.toUpperCase(),
      message:
        typeof message === 'string' ? message : this.formatError(message),
    };

    if (optionalParams.length > 0) {
      logEntry.details = optionalParams.map((param) => this.formatError(param));
    }

    return JSON.stringify(logEntry);
  }

  log(message: any, ...optionalParams: any[]) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: any, ...optionalParams: any[]) {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }

  warn(message: any, ...optionalParams: any[]) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  debug(message: any, ...optionalParams: any[]) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }

  verbose(message: any, ...optionalParams: any[]) {
    console.info(this.formatMessage('verbose', message, ...optionalParams));
  }

  fatal(message: any, ...optionalParams: any[]) {
    console.error(this.formatMessage('fatal', message, ...optionalParams));
  }
}

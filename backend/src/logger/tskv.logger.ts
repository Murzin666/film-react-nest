import { Injectable } from '@nestjs/common';
import { BaseLogger } from './abstract.logger';

@Injectable()
export class TskvLogger extends BaseLogger {
  private readonly levels = {
    log: 'INFO',
    error: 'ERROR',
    warn: 'WARN',
    debug: 'DEBUG',
    verbose: 'VERBOSE',
    fatal: 'FATAL',
  };

  formatMessage(level: string, message: any, ...optionalParams: any[]): string {
    const entries: string[] = [
      `timestamp=${this.getTimestamp()}`,
      `level=${this.levels[level] || level.toUpperCase()}`,
      `message=${this.escapeValue(String(message))}`,
    ];

    if (optionalParams.length > 0) {
      entries.push(
        `details=${this.escapeValue(JSON.stringify(optionalParams))}`,
      );
    }

    return entries.join('\t');
  }

  private escapeValue(value: string): string {
    return value.replace(/\n/g, '\\n').replace(/\t/g, '\\t');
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

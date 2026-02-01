import { env } from '@/config/env';

export class Logger {
  private static formatLog(level: string, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const logData = data ? ` | ${JSON.stringify(data)}` : '';
    return `[${timestamp}] [${level}] ${message}${logData}`;
  }

  static info(message: string, data?: any): void {
    if (env.NODE_ENV === 'development') {
      console.log(this.formatLog('INFO', message, data));
    }
  }

  static error(message: string, error?: any): void {
    console.error(this.formatLog('ERROR', message, error));
  }

  static warn(message: string, data?: any): void {
    console.warn(this.formatLog('WARN', message, data));
  }

  static debug(message: string, data?: any): void {
    if (env.NODE_ENV === 'development') {
      console.debug(this.formatLog('DEBUG', message, data));
    }
  }
}

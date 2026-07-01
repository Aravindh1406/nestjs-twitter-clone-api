import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Something went wrong';
    let errorCode = 'INTERNAL_ERROR';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res: any = exception.getResponse();

      message = res?.message || message;
      errorCode = res?.error || exception.name;
    }
    else if (
      typeof exception === 'object' &&
      exception !== null &&
      'code' in exception
    ) {
      const err = exception as any;

      // DB connection error
      if (err.code === 'ECONNREFUSED') {
        status = HttpStatus.REQUEST_TIMEOUT;
        message = 'Database not reachable';
        errorCode = 'DB_CONNECTION_ERROR';
      }
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      errorCode,
      timestamp: new Date().toISOString(),
    });
  }
}
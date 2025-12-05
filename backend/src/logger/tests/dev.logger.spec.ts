import { DevLogger } from '../dev.logger';

describe('DevLogger', () => {
  let logger: DevLogger;

  beforeEach(() => {
    logger = new DevLogger('TestContext');
  });

  it('should create logger with context', () => {
    expect(logger).toBeInstanceOf(DevLogger);
  });

  it('should log all level types without errors', () => {
    expect(() => {
      logger.log('log message');
      logger.error('error message');
      logger.warn('warning message');
      logger.debug('debug message');
      logger.verbose('verbose message');
    }).not.toThrow();
  });

  it('should work with different contexts', () => {
    expect(() => {
      const customLogger = new DevLogger('CustomContext');
      customLogger.log('test message');

      const noContextLogger = new DevLogger();
      noContextLogger.log('test message');
    }).not.toThrow();
  });
});

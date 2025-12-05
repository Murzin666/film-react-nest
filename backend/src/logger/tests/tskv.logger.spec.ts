import { TskvLogger } from '../tskv.logger';

describe('TskvLogger', () => {
  let logger: TskvLogger;

  beforeEach(() => {
    logger = new TskvLogger();
  });

  it('should log all levels without errors', () => {
    expect(() => {
      logger.log('info');
      logger.warn('warn');
      logger.error('error');
      logger.debug('debug');
      logger.verbose('verbose');
    }).not.toThrow();
  });

  it('should format TSKV structure correctly', () => {
    const formatted = logger.formatMessage('log', 'test');

    expect(formatted).toContain('timestamp=');
    expect(formatted).toContain('level=INFO');
    expect(formatted).toContain('message=test');
  });
});

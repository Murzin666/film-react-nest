import { JsonLogger } from '../json.logger';

describe('JsonLogger', () => {
  let logger: JsonLogger;

  beforeEach(() => {
    logger = new JsonLogger();
  });

  it('should format valid JSON for all log levels', () => {
    const levels = ['log', 'warn', 'error', 'debug', 'verbose'] as const;

    levels.forEach((level) => {
      const formatted = logger.formatMessage(level, 'test message');
      const parsed = JSON.parse(formatted);

      expect(parsed.level).toBeDefined();
      expect(parsed.message).toBe('test message');
      expect(parsed.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
    });
  });

  it('should include additional parameters as details', () => {
    const formatted = logger.formatMessage('log', 'test', 'context', {
      data: 123,
    });
    const parsed = JSON.parse(formatted);

    expect(parsed.details).toHaveLength(2);
  });

  it('should log without errors', () => {
    expect(() => {
      logger.log('info');
      logger.error('error');
      logger.warn('warn');
    }).not.toThrow();
  });
});

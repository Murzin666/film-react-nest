import { LoggerFactory } from '../logger.factory';
import { DevLogger } from '../dev.logger';
import { JsonLogger } from '../json.logger';
import { TskvLogger } from '../tskv.logger';

describe('LoggerFactory', () => {
  it('should create DevLogger by default', () => {
    const logger = LoggerFactory.createLogger();
    expect(logger).toBeInstanceOf(DevLogger);
  });

  it('should create DevLogger for "dev" type', () => {
    const logger = LoggerFactory.createLogger('dev');
    expect(logger).toBeInstanceOf(DevLogger);
  });

  it('should create DevLogger with context', () => {
    const context = 'TestContext';
    const logger = LoggerFactory.createLogger('dev', context);
    expect(logger).toBeInstanceOf(DevLogger);
  });

  it('should create JsonLogger for "json" type', () => {
    const logger = LoggerFactory.createLogger('json');
    expect(logger).toBeInstanceOf(JsonLogger);
  });

  it('should create TskvLogger for "tskv" type', () => {
    const logger = LoggerFactory.createLogger('tskv');
    expect(logger).toBeInstanceOf(TskvLogger);
  });

  it('should ignore context for non-DevLogger types', () => {
    const logger = LoggerFactory.createLogger('json', 'TestContext');
    expect(logger).toBeInstanceOf(JsonLogger);
  });
});

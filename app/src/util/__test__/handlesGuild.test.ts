import { handlesGuild } from '../handlesGuild';

describe('handlesGuild', () => {
  const OLD_ENVIRONMENT_VARIABLES = process.env;

  afterEach(() => {
    process.env = OLD_ENVIRONMENT_VARIABLES;
  });

  const withEnvironment = (nodeEnv: string | undefined, devGuildId: string | undefined) => {
    process.env = { ...OLD_ENVIRONMENT_VARIABLES, NODE_ENV: nodeEnv, DEV_GUILD_ID: devGuildId };
  };

  it('plays only on the test server in development', () => {
    withEnvironment('development', 'test');

    expect(handlesGuild('test')).toBe(true);
    expect(handlesGuild('other')).toBe(false);
    expect(handlesGuild(undefined)).toBe(false);
  });

  it('plays nowhere in development without a test server', () => {
    withEnvironment('development', undefined);

    expect(handlesGuild('other')).toBe(false);
  });

  it('plays everywhere but the test server in production', () => {
    withEnvironment('production', 'test');

    expect(handlesGuild('test')).toBe(false);
    expect(handlesGuild('other')).toBe(true);
    expect(handlesGuild(undefined)).toBe(true);
  });

  it('plays everywhere without a test server outside development', () => {
    withEnvironment(undefined, ' ');

    expect(handlesGuild('test')).toBe(true);
  });
});

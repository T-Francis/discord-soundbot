// Splits servers between a development and a production instance sharing one token: development only plays on the
// DEV_GUILD_ID server (none when it is unset), any other instance everywhere else.
const isDevelopment = () => process.env.NODE_ENV === 'development';
const devGuildId = () => process.env.DEV_GUILD_ID?.trim() || undefined;

export const handlesGuild = (guildId: string | undefined) => {
  const testGuild = devGuildId();
  if (isDevelopment()) return testGuild !== undefined && guildId === testGuild;

  return testGuild === undefined || guildId !== testGuild;
};

export const describeGuilds = () => {
  const testGuild = devGuildId();
  if (isDevelopment()) return `development, server ${testGuild ?? 'none: set DEV_GUILD_ID'}`;

  return testGuild ? `all servers but ${testGuild}` : 'all servers';
};

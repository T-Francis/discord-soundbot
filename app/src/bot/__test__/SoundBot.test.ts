import Config from '~/config/Config';
import SoundQueue from '~/queue/SoundQueue';
import { initDb } from '~/util/db/connection';

import CommandCollection from '../CommandCollection';
import MessageHandler from '../MessageHandler';
import SoundBot from '../SoundBot';

jest.mock('~/util/Container');
jest.mock('~/util/db/connection');

describe('SoundBot', () => {
  it('loads the database before logging in', async () => {
    const config = { token: 'TOKEN' } as unknown as Config;
    const bot = new SoundBot(
      config,
      {} as unknown as CommandCollection,
      {} as unknown as MessageHandler,
      {} as unknown as SoundQueue
    );
    const calls: string[] = [];
    (initDb as jest.Mock).mockImplementation(async () => {
      calls.push('initDb');
    });
    const login = jest.spyOn(bot, 'login').mockImplementation(async () => {
      calls.push('login');
      return 'TOKEN';
    });

    await bot.start();

    expect(calls).toEqual(['initDb', 'login']);
    expect(login).toHaveBeenCalledWith('TOKEN');
    await bot.destroy();
  });
});

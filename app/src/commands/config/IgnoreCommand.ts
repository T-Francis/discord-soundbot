import { Message } from 'discord.js';

import * as ignoreList from '~/util/db/IgnoreList';
import localize from '~/util/i18n/localize';
import reply from '~/util/reply';

import Command from '../base/Command';

export class IgnoreCommand extends Command {
  public readonly triggers = ['ignore'];
  public readonly usage = 'Usage: !ignore <user>';
  public readonly elevated = true;

  public run(message: Message) {
    const { users } = message.mentions;
    if (users.size < 1) {
      reply(message, this.usage);
      reply(message, localize.t('helpers.userFinder.error'));
      return;
    }

    users.forEach(user => {
      ignoreList.add(user.id);
      reply(message, localize.t('commands.ignore.add', { user: user.username }));
    });
  }
}

import { Message } from 'discord.js';

import * as ignoreList from '~/util/db/IgnoreList';
import localize from '~/util/i18n/localize';
import reply from '~/util/reply';

import Command from '../base/Command';

export class UnignoreCommand extends Command {
  public readonly triggers = ['unignore'];
  public readonly usage = 'Usage: !unignore <user>';
  public readonly elevated = true;

  public run(message: Message) {
    const { users } = message.mentions;
    if (users.size < 1) {
      reply(message, this.usage);
      reply(message, localize.t('helpers.userFinder.error'));
      return;
    }

    users.forEach(user => {
      ignoreList.remove(user.id);
      reply(message, localize.t('commands.ignore.remove', { user: user.username }));
    });
  }
}

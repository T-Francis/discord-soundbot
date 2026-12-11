import { Message } from 'discord.js';

import localize from '~/util/i18n/localize';
import reply from '~/util/reply';

import ConfigCommand from '../base/ConfigCommand';

export class WelcomeCommand extends ConfigCommand {
  public readonly triggers = ['welcome'];

  public run(message: Message) {
    reply(message, localize.t('welcome', { prefix: this.config.prefix }));
  }
}

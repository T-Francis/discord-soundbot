import { Message } from 'discord.js';

import Command from '../base/Command';

import reply from '~/util/reply';

export class PingCommand extends Command {
  public readonly triggers = ['ping'];

  public run(message: Message) {
    reply(message, 'Pong!');
  }
}

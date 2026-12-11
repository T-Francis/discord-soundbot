import { Message, MessageCreateOptions } from 'discord.js';

// Sends in the message's channel; some channel types cannot receive messages, which is logged, not silent
export default function reply(message: Message, content: string | MessageCreateOptions) {
  const { channel } = message;
  if (!('send' in channel) || typeof channel.send !== 'function') {
    console.error(`Cannot reply in channel ${channel.id} (type ${channel.type}):`, content);
    return undefined;
  }
  return channel.send(content);
}

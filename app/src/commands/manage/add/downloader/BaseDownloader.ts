import { Message } from 'discord.js';

import { FormatError, ValidationError } from '~/util/Errors';
import localize from '~/util/i18n/localize';
import reply from '~/util/reply';

import BaseValidator from '../validator/BaseValidator';

const HANDLED_ERRORS = [FormatError.name, ValidationError.name];

export default abstract class BaseDownloader {
  protected abstract readonly validator: BaseValidator;

  public abstract handle(message: Message, params: string[]): void;

  protected handleError(message: Message, error: Error) {
    if (HANDLED_ERRORS.includes(error.name)) {
      reply(message, error.message);
      return;
    }

    console.error(error);
    reply(message, localize.t('errors.unspecific'));
  }
}

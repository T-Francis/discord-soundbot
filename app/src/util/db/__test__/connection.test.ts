import connection, { save } from '../connection';

// lowdb is ESM-only, which jest cannot load: replaced by a Low whose write fails
jest.mock('lowdb', () => ({
  Low: jest.fn().mockImplementation(() => ({ write: jest.fn() }))
}));
jest.mock('lowdb/node', () => ({ JSONFile: jest.fn() }));

describe('save', () => {
  afterEach(() => jest.restoreAllMocks());

  it('logs a failed write instead of leaving the rejection unhandled', async () => {
    const failure = new Error('disk full');
    jest.spyOn(connection, 'write').mockRejectedValue(failure);
    const logged = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    save();
    await new Promise(resolve => setImmediate(resolve));

    expect(logged).toHaveBeenCalledWith(expect.any(String), failure);
  });
});

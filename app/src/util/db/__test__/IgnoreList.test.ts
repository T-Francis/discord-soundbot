import connection from '../connection';
import { add, exists, remove } from '../IgnoreList';

jest.mock('../connection');

describe('IgnoreList', () => {
  const userId = '123';

  beforeEach(() => {
    connection.data.ignoreList = [];
  });

  it('adds users', () => {
    add(userId);

    expect(exists(userId)).toBe(true);
  });

  it('does nothing when user already added', () => {
    add(userId);
    add(userId);

    expect(connection.data.ignoreList).toEqual([userId]);
    expect(connection.write).toHaveBeenCalledTimes(1);
  });

  it('removes users', () => {
    add(userId);
    remove(userId);

    expect(exists(userId)).toBe(false);
  });
});

// In-memory stand-in for the lowdb connection: same data shape, nothing written to disk
const connection = {
  data: {
    entrances: {} as Record<string, string>,
    exits: {} as Record<string, string>,
    ignoreList: [] as string[],
    sounds: [] as unknown[]
  },
  read: jest.fn(),
  write: jest.fn()
};

export const initDb = jest.fn();
export const save = jest.fn();

export default connection;

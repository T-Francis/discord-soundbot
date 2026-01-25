
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

type Data = {
  entrances: Record<string, string>;
  exits: Record<string, string>;
  ignoreList: string[];
  sounds: unknown[];
};

const adapter = new JSONFile<Data>('db.json');
const connection = new Low<Data>(adapter, {
  entrances: {},
  exits: {},
  ignoreList: [],
  sounds: []
});

export async function initDb() {
  await connection.read();
  connection.data ||= {
    entrances: {},
    exits: {},
    ignoreList: [],
    sounds: []
  };
  await connection.write();
}

export default connection;

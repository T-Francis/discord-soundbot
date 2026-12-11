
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

// Writes are not awaited by callers: a failed write is logged here instead of crashing the process.
export function save() {
  connection.write().catch(err => console.error('Could not write db.json:', err));
}

export default connection;

import connection, { save } from './connection';

const table = 'exits';

export const get = (userId: string) => connection.data.exits[userId];
export const exists = (userId: string) => !!connection.data.exits[userId];
export const add = (userId: string, sound: string) => {
  connection.data.exits[userId] = sound;
  save();
};

export const remove = (userId: string) => {
  delete connection.data.exits[userId];
  save();
};

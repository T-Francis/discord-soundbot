import connection from './connection';

const table = 'entrances';

export const get = (userId: string) => connection.data.entrances[userId];
export const exists = (userId: string) => !!connection.data.entrances[userId];
export const add = (userId: string, sound: string) => {
  connection.data.entrances[userId] = sound;
  connection.write();
};

export const remove = (userId: string) => {
  delete connection.data.entrances[userId];
  connection.write();
};

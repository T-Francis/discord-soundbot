import connection from './connection';

export const exists = (id: string) => {
  return Array.isArray(connection.data.ignoreList) && connection.data.ignoreList.includes(id);
};

export const add = (id: string) => {
  if (exists(id)) return;
  if (!Array.isArray(connection.data.ignoreList)) connection.data.ignoreList = [];
  connection.data.ignoreList.push(id);
  connection.write();
};

export const remove = (id: string) => {
  if (!Array.isArray(connection.data.ignoreList)) return;
  connection.data.ignoreList = connection.data.ignoreList.filter((v: string) => v !== id);
  connection.write();
};

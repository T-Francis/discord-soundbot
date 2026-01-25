import connection from './connection';
import Sound from './models/Sound';

const all = () => connection.data.sounds as Sound[];
export const findByName = (name: string) => all().find((s: Sound) => s.name === name);

const addSingleTag = (sound: string, tag: string) => {
  const soundObj = findByName(sound);
  if (!soundObj) return;
  if (soundObj.tags.includes(tag)) return;
  soundObj.tags.push(tag);
  connection.write();
};

export const exists = (name: string) => !!findByName(name);
export const add = (sound: string) => {
  all().push(new Sound(sound));
  connection.write();
};

export const rename = (oldName: string, newName: string) => {
  const soundsArr = all();
  const idx = soundsArr.findIndex((s: Sound) => s.name === oldName);
  if (idx !== -1) {
    const soundObj = soundsArr[idx];
    // Crée un nouvel objet Sound avec le nouveau nom et les mêmes propriétés
    const updated = new Sound(newName);
    Object.assign(updated, { tags: [...soundObj.tags], count: soundObj.count });
    soundsArr[idx] = updated;
    connection.write();
  }
};

export const remove = (name: string) => {
  const soundsArr = all();
  const idx = soundsArr.findIndex((s: Sound) => s.name === name);
  if (idx !== -1) {
    soundsArr.splice(idx, 1);
    connection.write();
  }
};

export const incrementCount = (sound: string) => {
  let soundObj = findByName(sound);
  if (!soundObj) {
    add(sound);
    soundObj = findByName(sound);
  }
  if (soundObj) {
    // Crée un nouvel objet Sound avec le même nom, tags, et count + 1
    const updated = new Sound(soundObj.name);
    Object.assign(updated, { tags: [...soundObj.tags], count: (soundObj.count || 0) + 1 });
    const soundsArr = all();
    const idx = soundsArr.findIndex((s: Sound) => s.name === soundObj!.name);
    if (idx !== -1) {
      soundsArr[idx] = updated;
      connection.write();
    }
  }
};

export const withTag = (tag: string) =>
  all()
    .filter((sound: Sound) => sound.tags.includes(tag))
    .map((sound: Sound) => sound.name);

export const addTags = (sound: string, tags: string[]) => {
  if (!exists(sound)) add(sound);
  tags.forEach(tag => addSingleTag(sound, tag));
};

export const listTags = (sound: string) => {
  const soundObj = findByName(sound);
  if (!soundObj) return [];
  return [...soundObj.tags].sort();
};

export const clearTags = (sound: string) => {
  const soundObj = findByName(sound);
  if (!soundObj) return;
  const updated = new Sound(soundObj.name);
  Object.assign(updated, { tags: [], count: soundObj.count });
  const soundsArr = all();
  const idx = soundsArr.findIndex((s: Sound) => s.name === soundObj.name);
  if (idx !== -1) {
    soundsArr[idx] = updated;
    connection.write();
  }
};

export const mostPlayed = (limit = 15) => {
  return [...all()]
    .sort((a, b) => (b.count || 0) - (a.count || 0))
    .slice(0, limit);
};

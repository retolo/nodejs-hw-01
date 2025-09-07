import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';
export const getAllContacts = async () => {
    const res = await fs.readFile(PATH_DB, {encoding: 'utf-8'});
    return JSON.parse(res);
};

console.log(await getAllContacts());

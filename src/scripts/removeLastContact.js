import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';
export const removeLastContact = async () => {
    const read = await fs.readFile(PATH_DB, {encoding: 'utf-8'});
    if(read.length >= 1){
        const arr = JSON.parse(read);
        arr.pop();
    }
};

removeLastContact();

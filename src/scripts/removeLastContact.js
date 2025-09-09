
import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';
let arr = [];
export const removeLastContact = async () => {
    const read = await fs.readFile(PATH_DB, {encoding: 'utf-8'});
    const parseData = JSON.parse(read);
    arr.push(...parseData);
    if(arr.length > 1){
        arr.pop();
    }
    await fs.writeFile(PATH_DB, JSON.stringify(arr));
};

removeLastContact();

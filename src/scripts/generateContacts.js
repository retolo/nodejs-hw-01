import { createFakeContact } from "../utils/createFakeContact.js";
import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';

let res = [];
const generateContacts = async (number) => {

    for(let i = 0; i < number; i++){
        const newContacts =  createFakeContact();
        console.log(newContacts);
        res.push(newContacts);

    }
    const readData = await fs.readFile(PATH_DB, {encoding: 'utf-8'});
    const parseData = JSON.parse(readData);
    res.push(...parseData);


    await fs.writeFile(PATH_DB, JSON.stringify(res));



};


generateContacts(5);

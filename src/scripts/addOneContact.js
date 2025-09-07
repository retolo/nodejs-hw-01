import { createFakeContact } from "../utils/createFakeContact.js";
let res = [];
export const addOneContact = async () => {
    const newContacts =  createFakeContact();
    res.push(newContacts);
    console.log(JSON.stringify(res));
    return JSON.stringify(res);
};

addOneContact();

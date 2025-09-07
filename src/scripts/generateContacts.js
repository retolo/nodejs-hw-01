import { createFakeContact } from "../utils/createFakeContact.js";
let res = [];
const generateContacts = async (number) => {

    for(let i = 0; i < number; i++){
        const newContacts =  createFakeContact();
        console.log(newContacts);
        res.push(newContacts);

    }
    console.log(res.length);
    return JSON.stringify(res);



};


generateContacts(5);

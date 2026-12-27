// default import
import chat from "./cat.mjs";
chat();

// named import
import { deleteChat, updateChat } from "./cat.mjs";
deleteChat();
updateChat();

console.log(import.meta.dirname) //
console.log(import.meta.filename) //file 

import {createRequire} from "module";
const require = createRequire(import.meta.url);
console.log(path.dirname(import.meta.url));
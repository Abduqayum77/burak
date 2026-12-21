// Architectural Pattern: MVC, Dependency Injection, MVP (backend'ning suyagi yani backend'dagi ma'lumotlar oqimini tartibga soladigan arhitekturasi hisoblanadi)
// MVC = MODEL VIEW CONTROLLER
// Design Pattern: Middleware, Decotar (backend'ning "ma'lum bir" qismini strukturasini tartibga soladigan arhitekturasi hisoblanadi)

import moment from 'moment'; // => CommonJS // const moment = require('moment') => ModuleJS
import dotenv from 'dotenv';
dotenv.config();

// CLUSTER => DATABASE => COLLECTION => DOCUMENT

console.log('PORT:', process.env.PORT);
console.log('MONGO_URL:', process.env.MONGO_URL);

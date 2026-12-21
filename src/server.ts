// Architectural Pattern: MVC, Dependency Injection, MVP (backend'ning suyagi yani backend'dagi ma'lumotlar oqimini tartibga soladigan arhitekturasi hisoblanadi)
// MVC = MODEL VIEW CONTROLLER
// Design Pattern: Middleware, Decotar (backend'ning "ma'lum bir" qismini strukturasini tartibga soladigan arhitekturasi hisoblanadi)

import moment from 'moment'; // => CommonJS // const moment = require('moment') => ModuleJS
import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();

// CLUSTER => DATABASE => COLLECTION => DOCUMENT
console.log('PORT:', process.env.PORT);

mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log('MongoDB connection succeed');
        const PORT = process.env.PORT ?? 3003;
    })
    .catch((err) => console.log('ERROR on connection MongoDB', err));

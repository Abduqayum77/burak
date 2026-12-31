// Architectural Pattern: MVC, Dependency Injection, MVP (backend'ning suyagi yani backend'dagi ma'lumotlar oqimini tartibga soladigan arhitekturasi hisoblanadi)
// MVC = MODEL VIEW CONTROLLER
// Design Pattern: Middleware, Decotar (backend'ning "ma'lum bir" qismini strukturasini tartibga soladigan arhitekturasi hisoblanadi)

import moment from 'moment'; // => CommonJS // const moment = require('moment') => ModuleJS
import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import app from './app';

// CLUSTER => DATABASE => COLLECTION => DOCUMENT

mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log('MongoDB connection succeed');
        const PORT = process.env.PORT ?? 3003;
        app.listen(PORT, function () {
            console.info(`The server is running successfully on port: ${PORT}`);
            console.info(`Admin project on http://localhost:${PORT}/admin \n`);
        });
    })
    .catch((err) => console.log('ERROR on connection MongoDB', err));

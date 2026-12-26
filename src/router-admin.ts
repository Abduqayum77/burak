import express from 'express';
const routerAdmin = express.Router();
import restaunrantController from './controllers/restaurant.controller';

/** Restaurant */
routerAdmin.get('/', restaunrantController.goHome);
routerAdmin
    .get('/login', restaunrantController.getLogin)
    .post('/login', restaunrantController.processLogin);
routerAdmin
    .get('/signup', restaunrantController.getSignup)
    .post('/signup', restaunrantController.processSignup);

/** Product */
/** User */

export default routerAdmin;

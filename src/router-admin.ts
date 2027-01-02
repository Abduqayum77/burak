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

routerAdmin.get('/logout', restaunrantController.logout);
routerAdmin.get('/check-me', restaunrantController.CheckAuthSession);

/** Product */
/** User */

export default routerAdmin;

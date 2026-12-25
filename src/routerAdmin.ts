import express from 'express';
const routerAdmin = express.Router();
import restaunrantController from './controllers/restaurant.controller';

routerAdmin.get('/', restaunrantController.goHome);

routerAdmin.get('/login', restaunrantController.getLogin);

routerAdmin.get('/signup', restaunrantController.getSignup);

export default routerAdmin;

import {Router} from 'express';
import {
    getHome,
    getLogin,
    postLogin,
    postLogout,
    preventBack,
    getRegister,
    insertUser
} from '../controllers/userController.js';

const router = Router();

router.get('/register',preventBack,getRegister);

router.post('/register',insertUser);

router.get('/login',preventBack,getLogin);

router.get('/',preventBack,getHome);

router.post('/login',postLogin);

router.post('/logout',postLogout);

export default router;
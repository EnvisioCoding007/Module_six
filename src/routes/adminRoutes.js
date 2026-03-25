import {Router} from 'express';
import {adminCheck} from '../middleware/adminAuth.js';
import {
    adminDashboard,
    addUserLoad,
    newUser,
    getAdminHome,
    adminLogout,
    editUserLoad,
    updateUser,
    deleteUser,
    preventBack,
    toggleBlockUser} from '../controllers/adminController.js';


const adminRoute = Router();

adminRoute.get('/dashboard',adminCheck,preventBack,adminDashboard);

adminRoute.get('/newUser',adminCheck,addUserLoad);

adminRoute.post('/newUser',adminCheck,newUser);

adminRoute.get('/home',adminCheck,preventBack,getAdminHome);

adminRoute.get('/logout',adminLogout);

adminRoute.get('/edit-user',adminCheck,editUserLoad);

adminRoute.post('/edit-user',adminCheck,updateUser);

adminRoute.get('/delete-user',adminCheck,deleteUser);

adminRoute.get('/block-user',adminCheck,toggleBlockUser);

export default adminRoute;
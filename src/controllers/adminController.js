import User from '../models/User.js';
import bcrypt from 'bcrypt';

export const adminDashboard = async (req,res) =>{
    try{
        const usersData = await User.find({is_admin:false});

        res.render('admin/dashboard',{
            admin:req.session.admin,
            users: usersData
    });
    } catch (error){
        console.log(error.message);
        res.redirect('/admin/home');
    }
};


export const addUserLoad = (req,res) =>{

    res.render('admin/newUser',{message:undefined});
};

export const newUser = async (req,res) =>{
    try{
        const {name,email,password} = req.body;

        if(!name||!email||!password){
            return res.render('admin/newUser',{message:'Please fill in the form'});
        }

        const existingUser = await User.findOne({email:email});

        if(existingUser){
            return res.render('admin/newUser',{message:'Email already exists!'});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new User({
            name:name,
            email:email,
            password:hashedPassword,
            is_admin:false,
            is_blocked:false
        })

        await user.save();

        res.redirect('/admin/dashboard');
    } catch (error){
        console.log(error.message);
        res.render('admin/newUser',{message:'An error occurred, please try again.'});
    }


};

export const getAdminHome = (req,res) =>{
    try{
        res.render('admin/home',{admin:req.session.admin});
    } catch (error){
        console.log(error.message);
    }
};

export const adminLogout = (req,res) =>{
    try{
        req.session.destroy((err)=>{
            if(err){
                console.log(err);
                return res.redirect('/admin/home');
            }
            res.clearCookie('connect.sid');
            res.redirect('/login');
        })
    } catch (error){
        console.log(error.message);
        res.redirect('/admin/home');
    }
};

export const editUserLoad = async(req,res)=>{
    try{
        const id = req.query.id;

        const userData = await User.findById(id);
        if(userData){
            res.render('admin/edit-user',{user:userData, message:undefined});
        }else {
            res.redirect('/admin/dashboard');
        }
    } catch(error){
        console.log(error.message);
        res.redirect('/admin/dashboard');
    }
}

export const updateUser = async (req,res)=>{
    try{

        const{id, name, email} = req.body;

        const emailCheck = await User.findOne({email:email,_id:{$ne:id}})

        if(emailCheck){
            return res.render('admin/edit-user',{user:req.body,message:'Email already exists!'});
        }

        await User.findByIdAndUpdate(id,{
            $set:{
                name: name,
                email: email
            }
        });

        res.redirect('/admin/dashboard');
    } catch (error){
        console.log(error.message);
        res.redirect('/admin/dashboard');
    }
};

export const deleteUser = async (req,res)=>{
    try{
        const id = req.query.id;

        await User.findByIdAndDelete(id);

        res.redirect('/admin/dashboard');
    } catch (error){
        console.log(error.message);
        res.redirect('/admin/dashboard');
    }
};

export const preventBack = (req,res,next) => {
    res.header('Cache-Control','private, no-cache, no-store, must-revalidate');
    res.header('Expires','-1');

    next();
};

export const toggleBlockUser = async (req,res)=>{
    try{
        const id = req.query.id;

        const userData = await User.findById(id);
        if(userData){
            // Toggle to the opposite state
            userData.is_blocked = !userData.is_blocked;
            await userData.save();
        }
        res.redirect('/admin/dashboard');
    } catch (error){
        console.log(error.message);
        res.redirect('/admin/dashboard');
    }
};
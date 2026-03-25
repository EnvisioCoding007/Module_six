import User from '../models/User.js';
import bcrypt from 'bcrypt';

export const getHome = (req,res)=>{
    if(req.session.user){
        return res.render('users/home',{user:req.session.user});
    } else {
        return res.redirect('/login');
    }
};

export const getLogin = (req,res)=>{
    if(req.session.admin && req.session.user){
        return res.redirect('/admin/home');
    }
    if(req.session.user){
        return res.redirect('/');
    }
    if(req.session.admin){
        return res.redirect('/admin/home');
    } else {
        const errorMessage = req.session.error;
        req.session.error = null;
        res.render('users/login',{message:errorMessage});
    }
    
};

export const postLogin = async (req,res)=>{
    try{
        const {email,password} = req.body;
        
        if (!email || !password) {
            return res.render('users/login', { message: 'Please fill out all fields.' });
        }

        const userData = await User.findOne({email:email});

        if(userData){
            if(userData.is_blocked===true){
                return res.render('users/login',{message:'Your account has been blocked.'});
            } 
            const passwordMatch = await bcrypt.compare(password, userData.password);
            if(!passwordMatch){
                return res.render('users/login',{message:'Incorrect username or password.'});
            }
            if(passwordMatch&&(userData.is_admin===false||userData.is_admin===0)){
                req.session.user = {
                    _id: userData._id,
                    name: userData.name,
                    email: userData.email,
                    is_admin: false
                };
                
                if(req.session.user){
                    return res.render('users/home',{user:req.session.user});
                }

            }

            if(passwordMatch&&(userData.is_admin===true||userData.is_admin===1)){
                req.session.admin={
                    _id:userData.id,
                    name:userData.name,
                    email:userData.email,
                    is_admin: true
                };

                if(req.session.admin){
                    return res.render('admin/home',{admin:req.session.admin});
                }
            }
        }else {
            res.render('users/login',{message:'Incorrect email or password.'});
        }
    } catch(error){
        console.log(error.message);
        res.render('users/login',{message:'An error occurred. Please try again.'});
    }
};

export const postLogout = (req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            console.log(err);
            if(req.session.user){
                return res.redirect('/');
            }
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
};

export const preventBack = (req,res,next) => {
    res.header('Cache-Control','private, no-cache, no-store, must-revalidate');
    res.header('Expires','-1');

    next();
};

export const getRegister = (req,res)=>{
    if(req.session.user){
        return res.redirect('/');
    }
    if(req.session.admin){
        return res.redirect('/admin/home');
    }
    res.render('users/registration',{message:undefined});
};

export const insertUser = async (req,res)=>{
    try{
        const {name,email,password} = req.body;
 
        if(!name||!email||!password){
            return res.render('users/registration',{message:'Please fill the form.'});
        }

        const existingUser = await User.findOne({email:email});
        if(existingUser){
            return res.render('users/registration',{message:'Email already exists!'});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new User({
            name:name,
            email:email,
            password:hashedPassword,
            is_admin:false,
            is_verified:false
        });

        await user.save();

        res.render('users/registration',{message:'Registration successful!'});
    } catch(error){
        console.log(error.message);
        res.render('users/registration',{message:'Something went wrong! Please try again.'});
    }

};
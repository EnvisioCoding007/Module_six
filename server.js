import mongoose from 'mongoose';
import express from 'express';
import expressLayouts from 'express-ejs-layouts';
import session from 'express-session';
import path from 'path';
import {fileURLToPath} from 'url';
import 'dotenv/config';
import userRoutes from './src/routes/userRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';

const app = express();
const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(expressLayouts);

app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));
app.set('views',path.join(__dirname,'src','views'));
app.set('layout','layout');

app.use((req,res,next)=>{
    res.set('Cache-Control','no-store, no-cache, must-revalidate, private');
    next();
});

app.use(express.urlencoded({extended:true}));

app.use(session({secret:'_the_forebiddenKey_',resave:false,saveUninitialized:true}));

app.use('/',userRoutes);

app.use('/admin',adminRoutes);

app.use((req,res)=>{
    res.status(404).send('<h2>Page Not Found!</h2>');
    
});

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/module_six';

mongoose.connect(mongoURI)
    .then(()=> console.log("MongoDB connection successful!"))
    .catch((err)=>console.log('MongoDB connection failed: ',err));


app.listen(port,()=>{
    console.log(`Server is running on: http://localhost:${port}`);
});


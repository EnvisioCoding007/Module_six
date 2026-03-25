
export const adminCheck = (req,res,next)=>{
    try{
        if(req.session.admin){
            next();
        } else {
            return res.redirect('/login')
        }
    } catch(error){
        console.log(error.message);
    }
};
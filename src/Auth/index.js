const Auth ={
    private:(req,res,next)=>{
        const success = false;
        if(!success){
            next();
        }else{
            res.status(403);
            res.json({'error':'não autorizado'});
        }
    }
}

module.exports = Auth;
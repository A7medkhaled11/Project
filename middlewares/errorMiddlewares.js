function errorMiddlewares (error,req,res,next){
    console.log(error.stack);
    res.send(error.message);
}
module.exports={errorMiddlewares};
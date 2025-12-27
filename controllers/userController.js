let users=[{id:1, email:'ahmed@gmail.com' , password:'ahmed123'},
    {id:2, email:'rana@gmail.com' , password:'rana123'}
];
function fetchAll (req,res){
    res.send({message:'All users' , data:users})
} ;
function fetchById (req,res,next){
    const id = req.params.id ;
    const findUser = users.find(item=>item.id==id);
    if(!findUser) {
        const error = new Error('user not found');
        return next(error);
    }
    res.send({message:'user found' , data:findUser});
}
function createuser (req,res,next){
    const {email , password} = req.body;
    const findUser = users.find(item=>item.email==email);
    if(findUser) {
        const error = new Error('user is already exist');
        return next(error);
    }
    const user = {id:users.length+1 , email , password};
    users.push(user);
    res.send({message:'user create' , data:user});

}
function updateuser (req,res,next){
    const id = req.params.id;
    const indexUser = users.findIndex(item=>item.id==id);
    if(indexUser==-1) {
        const error = new Error('user not found');
        return next(error);
    }
    const data = req.body ;
users[indexUser]={...users[indexUser],...data};
    res.send({message:'user updated' , data:users});

}
function deleteuser(req,res,next){
const id = req.params.id;
    const indexUser = users.findIndex(item=>item.id==id);
    if(indexUser == -1) {
        const error = new Error('user not found');
        return next(error);
    }
users.splice(indexUser,1);
    res.send({message:'user deleted' , data:users});

}
module.exports={fetchAll,
    fetchById,
    createuser,
    updateuser,
    deleteuser
}
const express = require('express');
const route = express.Router();
const userControlles = require('../controllers/userController')

 route.get('/' , userControlles.fetchAll);
  route.get('/:id' ,userControlles.fetchById );
   route.post('/' ,userControlles.createuser );
 route.put('/:id' ,userControlles.updateuser );
  route.delete('/:id' , userControlles.deleteuser);


module.exports= route ;


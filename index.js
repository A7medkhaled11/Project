const express = require('express');
const { errorMiddlewares } = require('./middlewares/errorMiddlewares');
const userRoutes = require('./routes/userRoutes')
const app = express();
const PORT = 3000;
app.use(express.json());
app.use('/api/users' ,userRoutes);



app.use(errorMiddlewares)
app.listen(PORT,()=>{
    console.log(`Server run on port ${PORT}`);
})
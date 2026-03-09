import express from 'express';
import mongoose from 'mongoose';
import studentRouter from './routes/studentRouter.js';
import userRouter from './routes/userRouter.js';
import jwt from 'jsonwebtoken';
import productRouter from './routes/productRouter.js';

const app = express(); 

app.use(express.json()); // Middleware to parse JSON bodies

app.use( (req, res, next) => {

    let token = req.headers['authorization'];

    if (token != null) {
        token = token.replace('Bearer ', '');

        jwt.verify(token, 'secretKey', (error, decoded) => {
          if (decoded == null) {
            res.status(401).json({ message: 'User not authenticated' });
            return;
          } else {
            req.user = decoded; // Attach decoded user information to the request object
          }
        });
    } 
    next(); // Proceed to the next middleware or route handler
});


const connectionString = 'mongodb+srv://admin:123@cluster0.vuihaar.mongodb.net/?appName=Cluster0';

mongoose.connect(connectionString)
  .then( () => {
    console.log('Connected to MOngoDB');
  })
  .catch( (error) => {
    console.error('Error connecting to MongoDB:', error);
  });


app.use('/users', userRouter); // Use the user router for routes starting with /users
app.use('/products', productRouter); // Use the product router for routes starting with /products


// Start the server and listen on port 5000
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});


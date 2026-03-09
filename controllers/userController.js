import User from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export function createUser (req, res){

    const hashedPassword = bcrypt.hashSync(req.body.password, 10);

    const user = new User({
        email : req.body.email,
        firstName : req.body.firstName,
        lastName : req.body.lastName,
        role : req.body.role,
        isBlocked : req.body.isBlocked,
        isEmailVerified : req.body.isEmailVerified,
        image : req.body.image,
        password : hashedPassword
    })

    user.save()
        .then( () => {
            res.json({ message: 'User created successfully'});
        })
        .catch( (error) => {
            console.error('Error creating user:', error);
            res.status(500).json({ error: 'Error creating user' });
        });
}



export function loginUser (req, res){
    User.findOne({ email: req.body.email })
        .then( (user) => {
            if (!user) {
                res.json({ error: 'User not found' });
                return;
            } else {

                const isPasswordMatch = bcrypt.compareSync(req.body.password, user.password);
                const token = jwt.sign({
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    isEmailVerified: user.isEmailVerified
                }, 'secretKey');

                if (isPasswordMatch) {
                    res.json({ message: 'Login successful', token });
                    return;
                } else {
                    res.json({ error: 'Invalid password' });
                    return;
                }
            }
            // Further logic for password verification and token generation would go here
        })
        .catch( (error) => {
            console.error('Error logging in user:', error);
            res.status(500).json({ error: 'Error logging in user' });
        });
}


export function isAdmin(req) {
    if (req.user == null){
        return false;
    }
    if (req.user.role != 'admin'){
        return false;
    }
    return true;
}
import * as authService from './auth.service.js';

export async function register(req, res,next) {
    try {
        const {userName, email, password} = req.body;
        const user=await authService.register(userName, email, password);
        return res.status(200).json({
            message: 'User created successfully',
            success: true,
            data:user

        })

    }
    catch(err){
        next(err);
    }
}


export async function verifyAccount(req, res,next) {
    try {
        const { email, code} = req.body;
        // console.log("Body received:", req.body);
        await authService.verifyAccount( email, code);
        return res.json({
            message: 'User verified successfully',
            success: true,
        })
    }
    catch(err){
        next(err);
    }
}


export async function sendOtp(req, res,next) {
    try {
        const { email} = req.body;
        await authService.sendOtp( email);
        return res.json({
            message: ' new otp sent successfully',
            success: true,
        })
    }
    catch(err){
        next(err);
    }
}


export async function login(req, res,next) {
    try {
        const { email , password} = req.body;
       const user =await authService.login( email, password);
        return res.json({
            message: ' ok',
            success: true,
            data:user
        })
    }
    catch(err){
        next(err);
    }
}
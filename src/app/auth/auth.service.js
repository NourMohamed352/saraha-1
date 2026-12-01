import * as userRepo from "../../app/users/user.repository.js";
import * as authRepo from "../../app/auth/auth.repository.js";
import bcrypt from 'bcryptjs';
import {sendEmail} from "../../common/email/nodemailer.js";
import { generateOtp } from '../../common/email/otp.js';
import {toMS} from "../../common/utils/time.js";
import jwt from 'jsonwebtoken';

export async function register(userName,email,password) {
    const user =  await userRepo.findUserByEmail(email);
    if(user) throw new Error("User already exists");
    const hashedPassword = await bcrypt.hash(password,10 );
    const createdUser = await userRepo.createUser({
        userName,
        email,
        password: hashedPassword
    });
    const code = generateOtp();
    await authRepo.createOtp(code, createdUser._id, new Date(Date.now() + toMS(15, 'm')));
    await sendEmail(email,'verify your account',`<h3>your code to verify account is ${code}</h3>`)
    createdUser.password = undefined;
    return createdUser;
}


export async function verifyAccount(email,code) {
    const user =  await userRepo.findUserByEmail(email);
    if(!user) throw new Error("User not found");
    const otp = await authRepo.findOtpByUserId(user._id);
    if(!otp) throw new Error("invalid or expired otp");
    if (otp.code !== code) throw new Error("invalid otp");
    const updatedUser= await userRepo.updateUser(user._id , {isVerified:true});
    await authRepo.deleteOtp(user._id);
}

export async function sendOtp(email) {
    const user = await userRepo.findUserByEmail(email);
    if(!user) throw new Error("User not found");
    await authRepo.deleteAllOtps(user._id);
    const code = generateOtp();
    await authRepo.createOtp(code, user._id, new Date(Date.now() + toMS(5, 'm')));
    await sendEmail(email, 'new otp', `<h3>your new otp is ${code}</h3>`);
}

export async function login(email,password) {
    const user = await userRepo.findUserByEmail(email);
    if(!user) throw new Error("User not found");
    if(user.isVerified === false) throw new Error("invalid or expired otp");
    const match = bcrypt.compare(password, user.password);
    if(!match) throw new Error("Incorrect password");
    const payloed = {
      name : user.userName,
      email : user.email,
      sub : user._id
    };
   const token = jwt.sign(payloed ,process.env.JWT_SECRET,{expiresIn: toS(1,'h')});
   return token;
}

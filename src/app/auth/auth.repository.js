import {OTP} from "../../common/db/otp.model.js";

export async  function createOtp(code , userId, expiresAt){
    return await OTP.create({
        code: code,
        userId: userId,
        expiresAt: expiresAt
    });
}


export async function findOtpByUserId(userId){
    return await OTP.findOne({userId : userId});
}


export async function deleteOtp(id) {
    return await OTP.deleteOne({ userId: id });
}

export async function deleteAllOtps(id){
    return await OTP.deleteMany({userId : id});
}
import {model,Schema} from "mongoose";
const schema = new Schema(
    {
        code: {type: String , length :6 , required:true},
        userId: {type: Schema.Types.ObjectId, ref: "User"},
        expiresAt: {type: Date, required: true,index: {expires:0}},
    });

export const OTP= model("OTP",schema);
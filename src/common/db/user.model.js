import {model,Schema} from "mongoose";
const schema = new Schema(
    {
        userName: {type : String , required : true ,trim: true,minlength : 2,maxlength : 20},
        email: {type : String , required : true,unique : true},
        password: {type : String, required : function (){
            return this.provider==='local'
            }
        },
        provider: {type : String, enum :['local','Google','Facebook'],default:"local"},

        isVerified:{type : Boolean , default: false},
        isDeleted:{type : Boolean , default: false},
    },
    {
        timestamps: true,

    }

);

export const User= model("User",schema);
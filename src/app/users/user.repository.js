import {User} from "../../common/db/user.model.js";

export async function findUserByEmail(email) {
   return  User.findOne({email : email});
}

export async function createUser(userData) {
   const user = new User({
      userName: userData.userName,
      email: userData.email,
      password: userData.password
   });
   return await user.save();
}

export async function updateUser(id, data) {
   return await User.findByIdAndUpdate(id, data, { returnDocument: 'after' });
}
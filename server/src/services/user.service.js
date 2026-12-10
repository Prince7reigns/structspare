import {
    createUser,
    findUserByEmail,
    findUserById
} from "../repositories/user.repository.js"

import { ApiError } from "../utils/ApiError.js"
import { signAccessToken ,verifyAccessToken } from "../utils/tokens.js"


const registerUser = async ({ name,email,password }) =>{
   const user = await findUserByEmail(email)

   if(user) throw ApiError.conflict("Email already exists")

   const newUser = await createUser({ name,email,password })

    const  token =  signAccessToken(newUser.id)
   return {user:newUser,token}
}

const loginUser = async ({ email,password }) =>{
    const user = await findUserByEmail(email,true)

    if(!user ||!( await user.comparePassword(password))) throw ApiError.unauthorized("Invalid email or password")

   const  token =  signAccessToken(user.id)
   return {user,token} 
}

export {
    registerUser,
    loginUser
}
import { sendSuccess } from "../utils/Apiresponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


import {
    registerUser,
    loginUser
} from "../services/user.service.js"

const registerController = asyncHandler(async(req,res)=>{
    const {name,password,email} = req.valid.body
    
    const  {user,token} = await registerUser({name,password,email})

    sendSuccess(res,{status:201, message:"User registered successfully !!!" , data:{user,token}})
})

const loginController = asyncHandler(async(req,res)=>{
    const {email,password} = req.valid.body

    const {user,token} = await loginUser({email,password})

    sendSuccess(res,{status:200, message:"Logged in successfully" , data:{user,token}})
})

export {
    registerController,
    loginController
}
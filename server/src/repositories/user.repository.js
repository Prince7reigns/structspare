import { User } from "../models/user.model.js"


const createUser  = async ({ name,email,password }) =>{
     const user = await User.create({ name,email,password })

     return user.toJSON()
}

const findUserByEmail = async (email, includePassword = false) =>{
    if(includePassword) return await User.findOne({ email }).select("+password")

    return await User.findOne({ email })
}

const findUserById = async (userId) =>{
    return await User.findById( userId )
}

export {
    createUser,
    findUserByEmail,
    findUserById
}
import jwt from 'jsonwebtoken'
import crypto from 'crypto'


export const signAccessToken = (id) => jwt.sign({id},process.env.JWT_ACCESS_SECRET,{expiresIn:process.env.JWT_ACCESS_EXPIRES_IN})
export const verifyAccessToken = (token) => jwt.verify(token,process.env.JWT_ACCESS_SECRET)
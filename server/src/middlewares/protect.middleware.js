import { verifyAccessToken } from "../utils/tokens.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { findUserById } from "../repositories/user.repository.js";




export const protect = asyncHandler(async(req,_res,next)=>{
   const header = req.headers.authorization || '';
   

   if(!header.startsWith('Bearer ')) throw ApiError.unauthorized('Missing Access Token');

   const token = header.split(' ')[1];

   if (!token) throw ApiError.unauthorized('Missing Access Token');

   const payload = verifyAccessToken(token)

   const user = await findUserById(payload.id);
   if (!user) throw ApiError.unauthorized('User no longer exists');

  req.user= user;
  next()
})
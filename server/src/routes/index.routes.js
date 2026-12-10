import questionRoutes from './question.routes.js'
import userRoutes from "./user.routes.js"
import { Router } from 'express'


const r = Router()

r.use('/questions',questionRoutes)
r.use('/auth',userRoutes)


import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from '../utils/Apiresponse.js';

const healthCheck = asyncHandler((_req,res)=> sendSuccess(res,{message:"Server is running and everything is OK"}))

r.get("/healthcheck",healthCheck)

export default r;
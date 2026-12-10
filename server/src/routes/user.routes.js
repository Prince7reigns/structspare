import { Router } from "express"
import {
 registerController,
 loginController
} from "../controllers/user.controller.js"

import {
  userLoginSchema,
  userRegisterSchema
} from "../validators/user.validator.js"

import { validate } from "../middlewares/validate.middleware.js"

const r = Router()

r.post("/register",validate(userRegisterSchema),registerController)
r.post("/login",validate(userLoginSchema),loginController)

export default r


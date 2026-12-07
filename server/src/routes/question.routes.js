import { 
    createQuestionController,
    getRevisionQueueController,
    reviseQuestionController
} from "../controllers/question.controller.js"
import { protect } from "../middlewares/protect.middleware.js"
import { validate } from "../middlewares/validate.middleware.js"

import {
    questionValidator,
    getRevisionQueueSchema,
    reviseQuestionSchema
} from "../validators/question.validator.js"

import {Router} from 'express'

const r = Router()

r.use(protect)
r.post("/add",validate(questionValidator),createQuestionController);
r.get("/queue",validate(getRevisionQueueSchema),getRevisionQueueController);
r.patch("/:id/revise",validate(reviseQuestionSchema),reviseQuestionController)

export default r;


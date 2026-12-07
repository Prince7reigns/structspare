
import { sendSuccess } from "../utils/Apiresponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

import {
    addNewQuestion,
  getRevisionQueue,
  reviseQuestion
} from "../services/question.service.js"

const createQuestionController =  asyncHandler(async (req,res)=>{
     const ownerId = req.user.id;
     const question = await addNewQuestion(ownerId, req.valid.body);

     sendSuccess(res,{status:201, message:"Question added successfully !!!" , data:question})
})

const getRevisionQueueController = asyncHandler(async (req,res) =>{
     const ownerId = req.user.id;

      const pattern = req.query.pattern

      const questions = await getRevisionQueue(ownerId, pattern)

      sendSuccess(res,{status:200, message:"Questions Queue Created successfully !!!" , data:questions})
})

const reviseQuestionController = asyncHandler(async (req,res) =>{
    const ownerId = req.user.id;
    const questionId = req.valid.params.id

    const q = await reviseQuestion(questionId,ownerId,req.valid.body)

    sendSuccess(res,{status:200, message:"Questions successfully revised !!!" , data:q})
})

export {
    createQuestionController,
    getRevisionQueueController,
    reviseQuestionController
}
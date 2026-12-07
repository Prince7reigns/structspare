import {createQuestion,
    findQuestionByIdAndOwner,
    updateQuestionRevision,
    findQuestionsByOwner
} from "../repositories/question.repository.js"
import { ApiError } from "../utils/ApiError.js"

const addNewQuestion = async(ownerId,questionData) =>{
  const payload = {
    ...questionData,
    owner: ownerId
  }

  return await createQuestion(payload)
}

const getRevisionQueue = async(ownerId, pattern)=>{
   const questions = await findQuestionsByOwner(ownerId,pattern);

    return questions.map((q=>{
    const daysAgo = Math.floor((Date.now() - new Date(q.lastRevisedAt)) / (1000 * 60 * 60 * 24))

    const priorityScore = daysAgo + q.effortLevel * 5

   return {
    ...q.toJSON(),
    daysAgo,
    priorityScore
   }
   })).sort((a,b)=>b.priorityScore - a.priorityScore)
  
}

const reviseQuestion = async (questionId,ownerId,updateData)=>{
   const question = await findQuestionByIdAndOwner(questionId,ownerId);

   if(!question) throw ApiError.notFound("Question not found");

   return await updateQuestionRevision(question.id,updateData)
}

export {
  addNewQuestion,
  getRevisionQueue,
  reviseQuestion
}

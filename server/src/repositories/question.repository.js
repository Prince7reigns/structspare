import {Question} from "../models/question.model.js"


const createQuestion = async (questionData)=>{
    return Question.create(questionData)
}

const findQuestionsByOwner = async(ownerId,pattern) =>{
    const filter = {owner:ownerId}

    if(pattern){
        filter.pattern = pattern.toLowerCase();
    }

    return await Question.find(filter)
}

const updateQuestionRevision =  async (questionId, updateData) =>{
    return await Question.findByIdAndUpdate(
        {_id:questionId},
        {$set:{
            effortLevel:updateData.effortLevel,
            approachNote:updateData.approachNote,
            lastRevisedAt:Date.now(),
        },
        $inc: { revisionCount: 1 }
       },
       
        { new: true, runValidators: true }
    )
}

const findQuestionByIdAndOwner = async (questionId,ownerId)=>{
    return await Question.findOne({_id:questionId,owner:ownerId})
}

export {createQuestion,findQuestionByIdAndOwner,updateQuestionRevision,findQuestionsByOwner}
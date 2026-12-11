import apiClient from "./axios.js";

export const createQuestion = async (questionData) =>{
    const response = await apiClient.post("/questions/add",questionData)

    return response.data
}

export const getQuestionQueue = async (pattern)=>{
    const response = await apiClient.get("/questions/queue",{
        params: pattern ? { pattern } : {}
    })
    return response.data
}

export const reviseQuestion = async (questionId,updateData={}) =>{
    const response = await apiClient.patch(`/questions/${questionId}/revise`,updateData)
    
    return response.data
}


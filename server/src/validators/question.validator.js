import {z} from "zod"

const questionValidator = z.object({
    body:z.object({
    title:z.string().trim().min(1).max(100),
    problemLink:z.string().trim().url().optional().or(z.literal("")),
    pattern:z.string().trim().min(1).max(50),
    effortLevel:z.number().int().min(1).max(3),
    approachNote:z.string().trim().max(500).optional(),
   }).strict()
});

const reviseQuestionSchema = z.object({
    params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid question ID"),
    }),
    body:z.object({
    effortLevel:z.number().int().min(1).max(3),
    approachNote:z.string().trim().max(500).optional(),
    }).strict()
})

 const getRevisionQueueSchema = z.object({
  query: z
    .object({
      pattern: z.string().trim().min(1).max(50).optional(),
    })
    .strict(),
});

export {
    questionValidator,
    getRevisionQueueSchema,
    reviseQuestionSchema
}
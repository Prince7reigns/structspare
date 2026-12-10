import { z } from 'zod'


const userRegisterSchema  = z.object({
    body:z.object({
        name:z.string({
            required_error: 'Name is required',
            invalid_type_error: 'Name must be text',
        })
        .trim()
        .min(3,"'Name is too short'")
        .max(50,"Name is too long"),

        email:z.string({
             required_error: 'Email is required',
             invalid_type_error: 'Email must be text',
        })
        .trim()
        .lowercase()
        .email("Invalid email"),

        password:z.string({
             required_error: 'Password is required',
             invalid_type_error: 'Password must be text',
        })
         .min(8,'password is too short')
         .max(72,'password is too long')
         .regex(/[A-Za-z]/, 'Needs a letter')
         .regex(/\d/, 'Needs a number'),
    }).strict()
})

const userLoginSchema = z.object({
    body:z.object({
        email:z.string({
             required_error: 'Email is required',
             invalid_type_error: 'Email must be text',
        })
        .trim()
        .toLowerCase()
        .email("Invalid email"),

         password:z.string({
             required_error: 'Password is required',
             invalid_type_error: 'Password must be text',
        })
         .min(1,'password is required')
    }).strict()
})

//TODO: update profile ------- in v2
//TODO:update Password ----- in v2

export {
    userRegisterSchema,
    userLoginSchema
}
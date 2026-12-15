import {z} from 'zod'


export const signupPayloadModel = z.object({
    firstName: z.string().min(2),
    lastName : z.string().min(2).optional(),
    email:z.email(),
    password:z.string().min(5)
})

export const signinPayloadmodel = z.object({
    email:z.email(),
    password:z.string().min(5)
})
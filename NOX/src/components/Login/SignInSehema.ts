 import z from 'zod'
export const SigninSehema = z.object({
    Email: z.string().email(),
    Password:z.string().min(6,{message:'password is Short'}).max(20,{message:'Password is To Long'})
})
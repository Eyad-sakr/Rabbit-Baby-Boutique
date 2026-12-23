 import z from 'zod'
export const SignUpSehema = z.object({
      fullName: z.string().min(1,{message:'Full Name Is Required'}),
      email: z.string().email({message:'Email Is Not Vailed'}),
      Password: z.string().min(6,{message:'password is Short'}).max(20,{message:'Password is too long'}),
      ConfirmPassword: z.string().min(6,{message:'password is Short'}).max(20,{message:'Password is too long'})
    }).refine(data => data.Password === data.ConfirmPassword ,{
      message:'password do not match',
      path:['ConfirmPassword']
    })
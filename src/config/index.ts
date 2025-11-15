import {z} from 'zod'

const envSchema = z.object({
    CLIENT_ID: z.string(),
    CLIENT_SECRET: z.string(),
    REDIRECT_URL: z.string(),
})

export const env = envSchema.parse(process.env)

console.log('env:\n', env)
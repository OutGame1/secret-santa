import { z } from 'zod'

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url(),
  MONGODB_HOST: z.url(),
  JWT_SECRET: z.string().min(32)
})

export default envSchema
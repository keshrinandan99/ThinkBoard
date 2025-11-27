import { Ratelimit} from '@upstash/ratelimit'
import {Redis} from '@upstash/redis'
import dotenv from 'dotenv'
dotenv.config()
 const rateLimitConfig=new Ratelimit({
    redis: Redis.fromEnv(),
    limiter:Ratelimit.slidingWindow(20,"5 s"),
    analytics:true

})
export default rateLimitConfig
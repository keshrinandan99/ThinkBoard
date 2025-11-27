import  rateLimitConfig  from "../config/upstashConfig.js"
//rateLimitConfig();
 const rateLimit=async (req,res,next)=>{
    try {
        const identifier="new_rate_limit";
        const {success}= await rateLimitConfig.limit(identifier)
        if(!success){
            return res.status(429).json({error:"Rate limit exceeded , try again later"})
        }
            next();
        
    } catch (error) {
        //res.status(429).json({"Rate limit crossed  try again after some time "})
        next(error)
    }
}
export default rateLimit
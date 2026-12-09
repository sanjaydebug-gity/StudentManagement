import {rateLimit} from "express-rate-limit"

const aiRateLimiter= rateLimit({windowMs:1*60*1000,limit:5,
    standardHeaders:true,legacyHeaders:false,
    message:{success:false,message:"too many AI request.Please try again later."}
});

export default aiRateLimiter
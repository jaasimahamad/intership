import ratelist from "express-rate-limit";

const aiLimiter = ratelist({
  windowMs: 60 * 1000, 
  max: 5, 

   n
    message:{ "Too many requests from this IP, please try again after a minute",
    },

standardHeaders: true,

legacyHeaders: false,

});


export default aiLimiter;
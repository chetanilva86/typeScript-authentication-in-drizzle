import  express from "express";
import  type {Express} from "express"


export function createExpressApplication():Express {

const app = express ()

// middlewares





// routes
app.get("/",(req,res)=>{
    return res.json({message:'Wellcome to ChaiCode Auth Service'})
})



return app


}
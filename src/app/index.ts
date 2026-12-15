import  express from "express";
import  type {Express} from "express"
import { authRouter } from "../auth/routes.js";




export function createExpressApplication():Express {

const app = express ()

// middlewares
app.use(express.json())




// routes
app.get("/",(req,res)=>{
    return res.json({message:'Wellcome to ChaiCode Auth Service'})
})
app.use('/auth',authRouter)



return app


}
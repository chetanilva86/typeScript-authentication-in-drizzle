
import type { Request, Response, NextFunction } from "express";
import { verifyUserToken } from "../../auth/utils/token.js";

export function authenticationMiddleware() {
  return function (req: Request, res: Response, next: NextFunction) {

    // 1. Get authorization header
    const header = req.headers["authorization"];

    // 2. Check if header is missing
    if (!header) {
      return res.status(401).json({
        error: "Authorization header is missing",
      });
    }

    // 3. Convert header into a string if needed
    const authHeader = Array.isArray(header) ? header[0] : header;

    // 4. Check Bearer token
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "Authorization header must start with Bearer",
      });
    }

    // 5. Extract token
    const token = authHeader.split(" ")[1];

    // 6. Check token
    if (!token) {
      return res.status(401).json({
        error: "Authorization token is missing",
      });
    }

    // Token verification will be added here
    const user = verifyUserToken(token)
   // @ts-ignore
    req.user = user

    next();
  };
}


export function restrictToAuthenticatedUser(){
    return  function (req:Request,res:Response,next:NextFunction){
           // @ts-ignore
        if(!req.user) return res.status(401).json({errror:"authentication Required"})
            return next()
    }
}

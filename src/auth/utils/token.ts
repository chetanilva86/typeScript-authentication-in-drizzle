import  Jwt  from "jsonwebtoken";



export interface userTokenplayload { 
    id:string
}
const  JWT_SECRET = "karinayadav"


export function createUserToken(payload:userTokenplayload){
const token = Jwt.sign(payload,JWT_SECRET)
return token
}
export function verifyUserToken(token:string){
try {
    const payload = Jwt.verify(token,JWT_SECRET) as userTokenplayload
return payload
} catch (error) {
    return null
}
}
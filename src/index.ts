import {createServer} from "node:http"
import { createExpressApplication } from "./app/index.js";


async function main (){
    try {
        const server = createServer(createExpressApplication())
        const PORT: number =8080

        server.listen(PORT,()=>{
            console.log(`Your Server is Started in PORT NO ${PORT}`);
            
        })
    } catch (error) {
        console.log(`Error  starting http server`);
        throw error
    }
}
main()
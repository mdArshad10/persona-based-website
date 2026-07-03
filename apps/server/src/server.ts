
import app from './index';
import {createServer} from 'http'

async function main(){
    try {
        const server = createServer(app);
        const port = process.env.PORT;
        server.listen(port,()=>{
            console.log(`server connected successfully at port ${port}`)
        })
    } catch (error) {
        console.log("get error on running server");
        process.exit(1)
    }
}

void main();

import Fastify from "fastify";
import { uptime } from "node:process";
const app = Fastify({
    logger:true,
});

app.get("/health", async()=>{
    return{
        status: "ok",
        TimeBreathing:process.uptime(), 


    }
})

app.get("/health/db",async(req,reply)=>{
    const dbReachable= true;
    if(!dbReachable){
        return reply.code(503).send({
            status:"degraded", db: "unreachable"
        });
    }
    return {
            status:"ok",
            db:"reachable"
        }

})

app.get("/equipment/*",async(req)=>{
    return{
        matched:req.url,
    }

})


const start = async()=>{
    try {
        await app.listen({
        port: 7000, 
        host:'0.0.0.0'
    });
    } catch (e) {
        app.log.error(e);
        process.exit(1);
        
    }

}

start();


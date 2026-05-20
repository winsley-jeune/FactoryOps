import Fastify from "fastify";
const app = Fastify({
    logger:true,
});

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
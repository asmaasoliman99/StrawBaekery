import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL || process.env.MONGODB_URI || 'mongodb://localhost:27017/strawbaekery';

if (!MONGODB_URL){
    throw new Error ('please define the MONGODB_URL environment variable');
}

let cached = global.mongoose;
    if (!cached){
        cached = global.mongoose = {conn:null, promise: null};
}


async function dbConnect (){
    if (cached.conn){
        return cached.conn;
    }
if (!cached.promise){
    const opts= {
        bufferCommands: false,
    };
    cached.promise = mongoose.connect(MONGODB_URL, opts).then((mongoose)=>{
        return mongoose;
    });
}
try {
    cached.conn = await cached.promise;
} catch(e){
    cached.promise = null;
    throw e;
}

return cached.conn;
}


export default dbConnect;

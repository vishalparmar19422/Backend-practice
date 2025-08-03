import mongoose from "mongoose"


const url = process.env.DB_URL;
const ConnectDb = async ()=>{
    try{
    const db = await mongoose.connect(url)
    console.log("db connected" , db.connection.host )

    }
    catch(error){
        console.log("error while connecting to database " , error.message);
        process.exit(1)
    }


}

export default ConnectDb;
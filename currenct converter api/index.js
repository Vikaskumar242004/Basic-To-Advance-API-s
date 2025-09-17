import express from "express"
import fetch from "node-fetch"
import dotenv from "dotenv"

dotenv.config();
const app = express();
const PORT = 3000;

const API_KEY = process.env.API_KEY;
const BASE_URL = "https://api.fastforex.io";

app.get("/currency",async function(req,res){
   
     try{
      const { from, to, amount } = req.query;

      if(!from || !to || !amount){
        return res.status(400).json( { error : "provide from,to,and amount"})
      }

      // call api
      const response = await fetch(
      `${BASE_URL}/convert?from=${from}&to=${to}&amount=${amount}&api_key=${API_KEY}`
      );

      const data = await response.json();

      if(data.error){
        return res.status(400).json( { error : data.error });
      }    
      
      
      // send the API response
      res.json(data);
     }catch(err){
      console.error(err);
      res.status(500).json({error : "something went wrong"})
     }
    });

app.listen(PORT,() =>{
    console.log(`server is running`);
})
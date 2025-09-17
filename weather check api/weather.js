import express from "express"
import fetch from "node-fetch"
import dotenv from "dotenv"

dotenv.config();
const app = express();
const PORT = 3000;

const API_KEY = process.env.API_KEY;  
const BASE_URL = "http://api.weatherapi.com/v1/current.json";

app.get("/weather",async(req,res) => {
      try{
        const city = req.query.city;  ///weather?city=Delhi
        if(!city){
            return res.status(400).json({ error : "city is required"});
        }

        // now call weatherAPI
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${city}&aqi=no`);
        const data = await response.json();

        if(data.error){
            return res.status(400).json({error : data.error.message});
        }
        // format the response

      const result = {
      city: data.location.name,
      country: data.location.country,
      temperature_c: data.current.temp_c,
      temperature_f: data.current.temp_f,
      condition: data.current.condition.text,
      humidity: data.current.humidity,
      wind_kph: data.current.wind_kph,
    };

    res.json(result);
      } catch(error){
        res.status(500).json({error : "something went wrong"});
      }
})


app.listen(PORT ,() => {
    console.log(`server is running`);
});
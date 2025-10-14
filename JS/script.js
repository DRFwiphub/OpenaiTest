import { configDotenv } from "dotenv";
config();

import { Configuration , OpenAIApi } from "openai";

console.log(process.env.API_KEY);

const openai = new OpenAIApi(new Configuration({apiKey: process.env.API_KEY}))

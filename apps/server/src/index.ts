import express from 'express'
import OpenAI from 'openai'
import dotenv from 'dotenv'
import { toResponseInputItems } from 'openai/lib/responses/ResponseInputItems';
import type { ResponseInputItem } from 'openai/resources/responses/responses';
dotenv.config({
    path:"./.env"
})

const app = express();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

const systemInput: ResponseInputItem[] = [
    {
      role: 'system',
      content: `you are a 5th grade math teacher, and you only answer the math question and only give answer like 
      ans: 2+2 =4 
      `,
    },
  ];

app.use(express.json({limit:"2mb"}))
app.use(express.urlencoded({extended:true,limit:"2mb"}))

app.get('/health',(req,res)=>{
    res.status(200).json({
        message:"get the health of person"
    })
})

app.post('/persona', async (req,res)=>{
    try {
        const {input} = req.body;
        systemInput.push({role:"user",content:input})
        const response = await client.responses.create({
          model: "openai/gpt-oss-20b",
          input: systemInput,
        });
        
        systemInput.push(...toResponseInputItems(response.output));
        
    
        res.status(200).json({
            message: response.output_text,
            success:true
        })
    } catch (error:any) {
        console.log('get error in persona')
        console.log(error);
        res.status(400).json({
            message:error.message,
            success:false
        })
    }
})



export default app;
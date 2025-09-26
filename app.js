import express from 'express';
import  cors from 'cors';
import cookieparser from 'cookie-parser';
import dotenv from 'dotenv';

const app = express();
app.use((req, res,next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', "get,post,put,delete,patch,options");
  res.setHeader('Access-Control-Allow-Methods', 'Content-Type,Authorization');
  next();
})
app.use(cors({
    origin: process.env.CORS_ORIGIN ,
    credentials: true

}))

app.use(express.json({limit: '16kb'}));
app.use(express.urlencoded({ extended: true  , limit: '16kb'}));
app.use(express.static('public'));
app.use(cookieparser());

export {app}
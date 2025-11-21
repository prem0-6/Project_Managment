import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());
app.use(express.json({limit:"100kb"})); // This will allow the body to be parsed as json
app.use(cors({
    origin:process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",// this means its says only this origin can access the api
    credentials:true,// even if your allowed show me the cookies
    methods:["GET","POST","PUT","PATCH","DELETE","OPTIONS"],// allowed methods
    allowedHeaders:["Content-Type","Authorization"]// allowed headers
})); 
/*
cors : When you use app.use(cors()), 
you are effectively putting up a sign that says
 "We accept requests from ANYWHERE."
(Good for development, but in production, you usually want to be specific about which websites can talk to your API)
*/
app.use(express.urlencoded({
    extended:true,
    limit:"100kb"
}));
/*
 The express.json() handles data comming from the midern apps
 The express.urlencoded() handles data comming from the old apps
*/
app.use(express.static("public"));

import userRouter from "./routes/userRoutes.js";

app.use("/api/v1/users", userRouter);

export default app;
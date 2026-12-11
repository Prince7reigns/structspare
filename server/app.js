import express, { json } from 'express'
import  cors  from "cors"
import routes from './src/routes/index.routes.js'
import {noFoundHandler,errorHandler} from "./src/middlewares/error.middleware.js"

const app = express();



app.use(cors({
  origin: [process.env.CORS_ORIGIN].filter(Boolean),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true // Required if sending cookies or Authorization headers
}));

app.use(json());
app.use("/api/v1",routes)

app.use(noFoundHandler)
app.use(errorHandler)


export default app;
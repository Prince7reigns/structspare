import express, { json } from 'express'
import routes from './src/routes/index.routes.js'
import {noFoundHandler,errorHandler} from "./src/middlewares/error.middleware.js"

const app = express();


app.use(json());
app.use("/api/v1",routes)

app.use(noFoundHandler)
app.use(errorHandler)


export default app;
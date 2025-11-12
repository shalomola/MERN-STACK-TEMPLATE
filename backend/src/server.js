import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import ratelimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();



//middleware to parse JSON bodies
if (process.env.NODE_ENV === 'development') {
  app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
}

app.use(express.json()); // This middleware will pass the JSON bodies: req.body
app.use(ratelimiter);


app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === 'production') {
  
  app.use(express.static(path.join(__dirname, "../frontend/mernote/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "mernote", "dist", "index.html"));
  });

}

connectDB().then(() => {
  console.log("Connected to the database successfully");

  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });

});


// mongodb+srv://yomiolashalom_db_user:yxJK3I3Vsx81NQEa@cluster0.0uezgjt.mongodb.net/?appName=Cluster0



// Our simple logging middleware
// app.use((req, res, next) => {
//   console.log(`Request method is ${req.method}, request url ${req.url}`);
//   next();
// })

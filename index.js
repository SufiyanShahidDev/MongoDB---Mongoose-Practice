
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./model/user.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json())

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("database connected successfully");
  } catch (error) {
    console.log(error);
  }
};

app.get("/", (req, res) => {
  res.status(200).json({
    status: "true",
    message: "Hello from the server",
  });
});


app.get("/health", (req, res) => {
  res.status(200).json({
    status: "true",
    message: "health is wealth",
  });
});

app.post("/user", async (req, res) => {

  try {

    const {userData} = req.body;


    const user = new User(userData);

    if(user){
      await user.save()
    }

    res.status(200).json({
      status: "true",
      message: "user created successfully",
    });


  } catch (error) {
    res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
  connectDB();
});

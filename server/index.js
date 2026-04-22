import dotenv from "dotenv"
dotenv.config();
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const io = new Server(server,{cors:"*"});

let currentOdds = 2.0;

io.on("connection", (socket) => {  // connection event 
  console.log("Client connected");

  socket.emit("oddsUpdate", currentOdds); // push default event 

  const interval = setInterval(() => {   // run  interval loop to genrate random number; 
    
    const change = (Math.random() * 0.4 - 0.2).toFixed(2);
    currentOdds = Math.max(1, +(currentOdds + Number(change)).toFixed(2));

    socket.emit("oddsUpdate", currentOdds);
  }, 3000);

  socket.on("disconnect", () => {
    clearInterval(interval);
    console.log("Client disconnected");
  });
});

server.listen(process.env.PORT, () => {
  console.log("Server running on port 5001");
});
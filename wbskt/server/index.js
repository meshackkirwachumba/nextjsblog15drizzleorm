import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors"
const httpServer = createServer();
const socket = new Server(httpServer, {
  cors:{
    origin:"http://127.0.0.1:5500"
  }
});

socket.on("connection", (socket) => {

  //send to client
  socket.emit("message", "Hallo Mesh from Server")

  //receive from client
  socket.on("message", (data)=>{
    console.log("message from client:", data)
  })
});

httpServer.listen(3000, ()=>{
    console.log("Server is connected!!");
    
});
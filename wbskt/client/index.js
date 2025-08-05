const socket = io("http://localhost:3000")

socket.on('connect', (response)=>{
})

socket.on("message", (data)=>{
    console.log("Message from Server:", data)

    //send message to server
    socket.emit("message", "hallo from client websockets hello")
})
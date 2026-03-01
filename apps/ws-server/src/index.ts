import { WebSocketServer } from "ws";
import { client } from "@repo/db/client";

const server = new WebSocketServer({
    port: 3001
});

server.on("connection", async (socket) => {
    client.user.create({
        data: {
            name: Math.random().toString(),
            email: Math.random().toString()
        }
    })
    socket.send("Hi there you are connected to the server");
})

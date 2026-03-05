import { Server } from 'socket.io';
import express from 'express';
import { createServer } from 'http';
import { join } from 'path';


const app = express()

const server = createServer(app)
const io = new Server(server)


app.get('/', (req, res) => {
    res.sendFile(join(process.cwd(), '/public/index.html'))
})


io.on('connection', (socket) => {
  console.log('a user connected', socket.id);
  socket.on("message",(msg)=>{
    console.log('message: ' + msg);
    io.emit('message', {message: msg, id: socket.id})
  })
  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
})
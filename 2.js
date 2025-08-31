const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PASSWORD = "SexyBitch";

app.use(express.static("public"));

io.use((socket, next) => {
  const password = socket.handshake.auth.password;
  if (password === PASSWORD) {
    next();
  } else {
    next(new Error("Contraseña incorrecta"));
  }
});

io.on("connection", (socket) => {
  console.log("Usuario conectado");
  
  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

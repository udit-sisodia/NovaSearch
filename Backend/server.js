import app from "./src/app.js";
import connectToDB from "./src/config/database.js";
import http from "http"
import { initSocket } from "./src/sockets/server.socket.js";
const port=3000

const httpServer=http.createServer(app)

initSocket(httpServer)


connectToDB();

httpServer.listen(port, () => {
  console.log(`Server running on ${port}`);
});

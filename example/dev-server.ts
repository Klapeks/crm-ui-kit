import { Server } from "socket.io";
import express from 'express';
import path from 'path';
import http from 'http';
import fs from 'fs';

const PORT = 3003;

const app = express();

const webPath = path.join(__dirname, '');
// logs.debug('web path:', webPath)
app.use(express.static(webPath));
app.get('*', (req, res, next) => {
    if (req.url.startsWith('/api')) return next();
    res.sendFile(webPath+'/index.html');
});
app.use(express.json());


const websocket = new Server(undefined as any);

const server = http.createServer(app);
        
server.listen(PORT, () => {
    const openedPort = (server.address() as any).port;
    console.log("Server starter at port:", openedPort);
    console.log("Localhost link:", 'http://localhost:'+openedPort);
});
websocket.attach(server);


fs.watch(path.join(webPath, 'assets', '_compiled-styles.css'), () => {
    console.log("Styles changed.. reloading front");
    websocket.emit("web:reload");
})
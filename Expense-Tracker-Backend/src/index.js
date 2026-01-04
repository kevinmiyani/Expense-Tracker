const express = require("express");
const http = require("http");
const path = require('path');
const cors = require("cors");
const dbConnect = require('./database/db');
const initializeSocket = require("./socket/socket");
const routes = require("./routes/index");
const shareRoutes = require("./routes/share");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = initializeSocket(server);

dbConnect();

app.use(express.json());

app.use((req, res, next) => {
    req.io = io;
    next();
});

app.use("/api", routes);

app.use("/share", shareRoutes);

// Serve .well-known/assetlinks.json
app.use('/.well-known', express.static(path.join(__dirname, '.well-known')));

app.get("/", (req, res) => {
    res.send("Welcome to the server");
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

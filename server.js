const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://mipuxen:paroljudaoddiy123@shuhratbek.2qtpajc.mongodb.net/Reja?authSource=admin&replicaSet=atlas-95syu5-shard-0&readPreference=primary&ssl=true";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB");
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);

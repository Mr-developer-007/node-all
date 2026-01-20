const net = require("net");
const fs = require("fs/promises");

const server = net.createServer();

server.on("connection", (socket) => {
  let writefile, writableStreemfile;

  socket.on("data", async (data) => {
    if (!writefile) {
      console.log("Loading....");

      socket.pause();
      const fileIndex = data.indexOf("-----");

      const filepath = data.subarray(10, fileIndex).toString("utf-8");
      console.log(filepath);
      writefile = await fs.open(`storage/${filepath}`, "w");
      writableStreemfile = writefile.createWriteStream();
      writableStreemfile.write(data.subarray(fileIndex + 5));
      socket.resume();
      writableStreemfile.on("drain", () => {
        socket.resume();
      });
    } else {
      if (!writableStreemfile.write(data)) {
        socket.pause();
      }
    }
  });
  socket.on("end", () => {
    writefile.close();
    writefile = undefined;
    writableStreemfile = undefined;

    socket.end();
  });
});

server.listen("8000", "::1");

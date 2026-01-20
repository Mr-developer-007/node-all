// const { stdin } = require("node:process")

// for (let index = 0; index < 10; index++) {
    

//     console.log(index)
    
// }
// process.stdout.clearLine(0)
// console.log("okk")
// // process.stdout.moveCursor()

process.stdout.write("Loading...");
setTimeout(() => {
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
  console.log("Done ✅");
}, 2000);
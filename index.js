const creatApp = require("./src/app");
const config = require("./src/config");

const { server } = creatApp();

server.listen(config.port, () => {
  console.log(`Server listening on : ${config.port}`);
});

const server = require(`/app`);
const port = 8080;

server.listen(port, () => console.log(`Express server is listening on port ${port}.`))
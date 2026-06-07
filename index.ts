import createApp from './src/app';
import config from './src/config';

const { server } = createApp();

server.listen(config.port, () => {
  console.log(`Server listening on: ${config.port}`);
});

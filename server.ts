import {createServer} from 'http';
import next from 'next';
import {requestStore} from './src/requestStore.ts';

const port = parseInt(process.env.PORT || '3000', 10);
const dev = process.env.NODE_ENV !== 'production';
const app = next({dev});
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    const requestState = {
      requestId: req.headers['x-request-id'] as string,
      serviceAuthorization: req.headers['x-service-authorization'] as string
    };

    requestStore.run(requestState, () => {
      handle(req, res);
    });
  }).listen(port);

  console.log(
    `Server listening at http://localhost:${port} (${
      dev ? 'development' : process.env.NODE_ENV
    })`
  );
});

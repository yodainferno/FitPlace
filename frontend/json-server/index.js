// eslint-disable-next-line @typescript-eslint/no-require-imports
const jsonServer = require('json-server');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path');

const server = jsonServer.create();

const router = jsonServer.router(path.resolve(__dirname, 'db.json'));

server.use(jsonServer.defaults({ logger: false }));

let requestCount = 0;
server.use((req, res, next) => {
  const requestId = ++requestCount;
  const startedAt = Date.now();
  const request = `${req.method} ${req.originalUrl}`;

  console.log(`[API #${requestId}] START ${request}`);
  res.on('finish', () => {
    console.log(
      `[API #${requestId}] END ${request} → ${res.statusCode} (${Date.now() - startedAt}ms)`,
    );
  });
  next();
});

server.use(jsonServer.bodyParser);

// Нужно для небольшой задержки, чтобы запрос проходил не мгновенно, имитация реального апи
server.use(async (req, res, next) => {
  await new Promise((res) => {
    setTimeout(res, 800);
  });
  next();
});

server.use(router);

// запуск сервера
server.listen(8000, () => {
  console.log('server is running on 8000 port');
});

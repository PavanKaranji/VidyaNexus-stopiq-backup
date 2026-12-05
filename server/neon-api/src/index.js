const {loadLocalEnv} = require('./env');
const {createApp} = require('./app');

loadLocalEnv();
const {listenConfig, validateProductionConfig} = require('./deployment_config');
validateProductionConfig();
const {port, host} = listenConfig();
const app = createApp();
const stopNotifications = require('./notification_worker').startNotificationWorker();

const stopTransport = require('./stopiq/worker').startStopiqWorker();

const server = app.listen(port, host, () => {
  console.log(`Vidya Nexus Neon API listening on http://${host}:${port}`);
});

function shutdown() {
  stopNotifications();
  stopTransport();
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

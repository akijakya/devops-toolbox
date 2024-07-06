const express = require('express');
const path = require('path');
const client = require('prom-client');

const app = express();

client.collectDefaultMetrics();

const httpRequests = new client.Counter({
    name: 'http_requests_total',
    help: 'Number of HTTP requests',
    labelNames: ['method', 'route', 'status'],
});

const httpDuration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'HTTP request duration in seconds',
    labelNames: ['method', 'route'],
    buckets: [0.005, 0.01, 0.05, 0.1, 0.5, 1],
});

app.use((req, res, next) => {
    const end = httpDuration.startTimer({ method: req.method, route: req.path });
    res.on('finish', () => {
        end();
        httpRequests.inc({ method: req.method, route: req.path, status: res.statusCode });
    });
    next();
});

app.get('/', function (req, res) {
    res.status(200);
    res.sendFile(path.join(__dirname, '/index.html'));
});

app.get('/metrics', async function (req, res) {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

module.exports = app;

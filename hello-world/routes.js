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
    const start = process.hrtime.bigint();
    res.on('finish', () => {
        const seconds = Number(process.hrtime.bigint() - start) / 1e9;
        // req.path would blow up the label cardinality on random 404s
        const route = req.route ? req.route.path : 'unmatched';
        httpDuration.observe({ method: req.method, route }, seconds);
        httpRequests.inc({ method: req.method, route, status: res.statusCode });
        if (process.env.REQUEST_LOGS !== 'off') {
            console.log(JSON.stringify({
                time: new Date().toISOString(),
                method: req.method,
                path: req.path,
                status: res.statusCode,
                duration_ms: Math.round(seconds * 1000),
            }));
        }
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

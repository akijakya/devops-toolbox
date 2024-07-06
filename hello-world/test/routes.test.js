const test = require('node:test');
const assert = require('node:assert');
const app = require('../routes');

test('GET / returns the greeter page', async (t) => {
    const server = app.listen(0);
    t.after(() => server.close());

    const res = await fetch(`http://localhost:${server.address().port}/`);
    assert.strictEqual(res.status, 200);
    assert.match(await res.text(), /Hello World!/);
});

test('GET /metrics exposes prometheus metrics', async (t) => {
    const server = app.listen(0);
    t.after(() => server.close());

    const base = `http://localhost:${server.address().port}`;
    await fetch(`${base}/`);
    const res = await fetch(`${base}/metrics`);
    assert.strictEqual(res.status, 200);
    assert.match(await res.text(), /http_requests_total\{method="GET",route="\/",status="200"\} \d+/);
});

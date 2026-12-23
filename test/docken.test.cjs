const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { test } = require('node:test');
const { useDockerClient } = require('../dist/index.cjs');

test('CommonJS entry point loads the ESM Docker client once', async () => {
    const [first, second] = await Promise.all([useDockerClient(), useDockerClient()]);
    assert.equal(first, second);
    assert.equal(await useDockerClient(), first);
    assert.equal(typeof first.buildImage, 'function');
});

test('CommonJS CLI scans images with the ESM dependency', () => {
    const output = execFileSync(process.execPath, [path.join(__dirname, '../dist/cli.js'), 'list'], {
        encoding: 'utf8',
    });
    assert.match(output, /python\/base/);
});

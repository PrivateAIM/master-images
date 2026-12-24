const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { Readable } = require('node:stream');
const { test } = require('node:test');
const {
    buildConfig,
    buildImage,
    buildImages,
    pushImages,
    readConfig,
    useDockerClient,
    withoutTrailingSlash,
} = require('../dist/index.cjs');

test('image builds adapt tar packs to Node streams and preserve failures', async () => {
    const docker = useDockerClient();
    const originalBuildImage = docker.buildImage;
    const originalFollowProgress = docker.modem.followProgress;
    const tags = [];
    const config = buildConfig({});
    const image = { path: 'python/base', virtualPath: 'python/base' };

    docker.buildImage = async (pack, options) => {
        assert.ok(pack instanceof Readable);
        assert.equal(pack.readableObjectMode, false);
        const chunks = [];
        for await (const chunk of pack) {
            chunks.push(chunk);
        }
        assert.ok(Buffer.concat(chunks).includes(Buffer.from('Dockerfile')));
        tags.push(options.t);
        return Readable.from([]);
    };
    docker.modem.followProgress = (_stream, done) => done(null, []);

    try {
        await buildImage({ config, image });
        await buildImages({ config, images: [image, image] });
        assert.deepEqual(tags, Array(3).fill('python/base:latest'));
        await buildImages({ config, images: [] });
        await pushImages({ config, images: [] });
        await assert.rejects(buildImage({
            config,
            image: { path: 'nonexistent-test-context', virtualPath: 'missing' },
        }), { code: 'ENOENT' });

        docker.modem.followProgress = (_stream, done) => done(new Error('build failed'));
        await assert.rejects(buildImage({ config, image }), /build failed/);
    } finally {
        docker.buildImage = originalBuildImage;
        docker.modem.followProgress = originalFollowProgress;
    }
});

test('slash handling preserves query strings and root paths', () => {
    for (const [input, queryParams, expected] of [
        ['', false, '/'],
        ['', true, '/'],
        ['/', true, '/'],
        ['/image/', false, '/image'],
        ['/image/?tag=one?two', true, '/image?tag=one?two'],
        ['/?tag=one', true, '/?tag=one'],
        ['/image?tag=one', true, '/image?tag=one'],
    ]) {
        assert.equal(withoutTrailingSlash(input, queryParams), expected);
    }
});

test('config lookup with no matching files returns an empty config', async () => {
    assert.deepEqual(await readConfig(__dirname), {});
});

test('build and push reject unknown images before contacting Docker', () => {
    for (const command of ['build', 'push']) {
        const result = spawnSync(process.execPath, [
            'dist/cli.js', command, 'nonexistent-test-image',
            '--registryHost', 'localhost',
        ], { cwd: `${__dirname}/..`, encoding: 'utf8' });
        assert.equal(result.status, 1);
        assert.match(result.stdout + result.stderr, /Image nonexistent-test-image could not be found/);
    }
});

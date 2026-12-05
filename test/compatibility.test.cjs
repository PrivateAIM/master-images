const assert = require('node:assert/strict');
const { mkdtemp, rm, writeFile } = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { Readable } = require('node:stream');
const { test } = require('node:test');
const {
    buildConfig,
    buildImage,
    buildImages,
    readConfig,
    useDockerClient,
    withoutTrailingSlash,
} = require('../dist/index.cjs');

test('builds images with a Node readable and propagates tar errors', async () => {
    const docker = useDockerClient();
    const originalBuildImage = docker.buildImage;
    const originalFollowProgress = docker.modem.followProgress;
    const archives = [];
    docker.buildImage = async (archive) => {
        assert.ok(archive instanceof Readable);
        const chunks = [];
        for await (const chunk of archive) {
            chunks.push(chunk);
        }
        archives.push(Buffer.concat(chunks));
        return Readable.from([]);
    };
    docker.modem.followProgress = (stream, callback) => callback(null, []);

    try {
        const config = buildConfig({});
        const image = { path: 'python/base', virtualPath: 'python/base' };
        await buildImages({ config, images: [image, image] });
        assert.equal(archives.length, 2);
        archives.forEach((archive) => {
            assert.ok(archive.includes(Buffer.from('Dockerfile')));
        });
        await assert.rejects(buildImage({
            config,
            image: { path: '__missing_image__', virtualPath: '__missing_image__' },
        }), { code: 'ENOENT' });
    } finally {
        docker.buildImage = originalBuildImage;
        docker.modem.followProgress = originalFollowProgress;
    }
});

test('reads located config files and handles a directory without config', async () => {
    const directory = await mkdtemp(path.join(os.tmpdir(), 'master-images-'));
    try {
        assert.deepEqual(await readConfig(directory), {});
        await writeFile(path.join(directory, 'master-images.config.json'), JSON.stringify({ tag: 'test' }));
        assert.equal((await readConfig(directory)).tag, 'test');
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
});

test('removes trailing slashes while preserving query parameters', () => {
    assert.equal(withoutTrailingSlash('', true), '/');
    assert.equal(withoutTrailingSlash('/', true), '/');
    assert.equal(withoutTrailingSlash('/image/?tag=one?two', true), '/image?tag=one?two');
    assert.equal(withoutTrailingSlash('/image?tag=one', true), '/image?tag=one');
});

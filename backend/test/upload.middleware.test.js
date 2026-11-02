import assert from "node:assert/strict";
import { once } from "node:events";
import { Readable } from "node:stream";
import { after, before, test } from "node:test";
import express from "express";
import { uploadDocuments } from "../src/middleware/upload.middleware.js";
import { AppError } from "../src/utils/AppError.js";

const MB = 1024 * 1024;
let server;
let url;

before(async () => {
  const app = express();
  app.post("/ingest", uploadDocuments, (req, res) => {
    res.json(req.files.map(({ fieldname, size, buffer }) => ({
      fieldname,
      size,
      bufferSize: buffer.length,
    })));
  });
  app.use((error, req, res, next) => {
    assert.ok(error instanceof AppError);
    res.status(error.statusCode).json({ message: error.message });
  });
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  url = `http://127.0.0.1:${server.address().port}/ingest`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
    server.closeIdleConnections();
  });
});

async function upload(sizes, field = "documents") {
  const boundary = "document-upload-test-boundary";
  async function* multipart() {
    const chunk = Buffer.alloc(64 * 1024, "a");
    for (const [index, size] of sizes.entries()) {
      yield Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="${field}"; filename="document-${index}.txt"\r\nContent-Type: text/plain\r\n\r\n`,
      );
      for (let remaining = size; remaining > 0; remaining -= chunk.length) {
        yield chunk.subarray(0, Math.min(remaining, chunk.length));
      }
      yield Buffer.from("\r\n");
    }
    yield Buffer.from(`--${boundary}--\r\n`);
  }
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": `multipart/form-data; boundary=${boundary}` },
    body: Readable.from(multipart()),
    duplex: "half",
  });
  return { status: response.status, body: await response.json() };
}

test("accepts one document in memory", async () => {
  const response = await upload([10]);
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, [
    { fieldname: "documents", size: 10, bufferSize: 10 },
  ]);
});

test("accepts two documents of exactly 50 MB each (100 MB total)", async () => {
  const response = await upload([50 * MB, 50 * MB]);
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, [
    { fieldname: "documents", size: 50 * MB, bufferSize: 50 * MB },
    { fieldname: "documents", size: 50 * MB, bufferSize: 50 * MB },
  ]);
});

test("rejects a third document", async () => {
  const response = await upload([1, 1, 1]);
  assert.equal(response.status, 400);
  assert.match(response.body.message, /Only 2 documents/);
});

test("rejects a document one byte above 50 MB", async () => {
  const response = await upload([50 * MB + 1]);
  assert.equal(response.status, 413);
  assert.match(response.body.message, /50 MB/);
});

test("rejects an oversized second document", async () => {
  const response = await upload([1, 50 * MB + 2]);
  assert.equal(response.status, 413);
});

test("rejects files using an unexpected field", async () => {
  const response = await upload([1], "file");
  assert.equal(response.status, 400);
  assert.match(response.body.message, /"documents"/);
});

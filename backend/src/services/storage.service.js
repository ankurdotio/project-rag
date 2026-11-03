import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { v7 as uuid } from "uuid"
import { config } from "../config/env.js";


const s3Client = new S3Client({
    credentials: {
        accessKeyId: config.AWS_ACCESS_KEY_ID,
        secretAccessKey: config.AWS_SECRET_ACCESS_KEY,
    },
    region: config.AWS_REGION
})


/**
 * @name uploadToS3
 * @param {Buffer} fileBuffer - The file content as a buffer.
 * @param {string} contentType - The MIME type of the file.s
 * @returns {Promise<string>} - The URL of the uploaded file.
 * @description Uploads a file to the configured S3 bucket and returns its URL.
 */
export async function uploadToS3(fileBuffer, contentType) {

    const key = `${uuid()}`;

    const command = new PutObjectCommand({
        Bucket: config.AWS_S3_BUCKET,
        Key: `${key}`,
        Body: fileBuffer,
        ContentType: contentType,
    });
    await s3Client.send(command);

    return key
}
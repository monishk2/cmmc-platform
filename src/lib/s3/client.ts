import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import path from "path";
import fs from "fs/promises";

const isConfigured =
  process.env.AWS_ACCESS_KEY_ID &&
  process.env.AWS_SECRET_ACCESS_KEY &&
  process.env.AWS_S3_BUCKET;

const s3Client = isConfigured
  ? new S3Client({
      region: process.env.AWS_REGION ?? "us-east-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    })
  : null;

const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "uploads");

async function ensureLocalDir(): Promise<void> {
  await fs.mkdir(LOCAL_UPLOADS_DIR, { recursive: true });
}

export async function uploadFile(
  key: string,
  body: Buffer,
  contentType: string
): Promise<string> {
  if (!s3Client || !process.env.AWS_S3_BUCKET) {
    console.warn("[S3] Missing AWS config — falling back to local file storage.");
    await ensureLocalDir();
    const filePath = path.join(LOCAL_UPLOADS_DIR, key.replace(/\//g, "_"));
    await fs.writeFile(filePath, body);
    return filePath;
  }

  await s3Client.send(
    new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
      ServerSideEncryption: "AES256",
    })
  );

  return `s3://${process.env.AWS_S3_BUCKET}/${key}`;
}

export async function getPresignedUrl(
  key: string,
  expiresInSeconds = 3600
): Promise<string> {
  if (!s3Client || !process.env.AWS_S3_BUCKET) {
    console.warn("[S3] Missing AWS config — returning local file path.");
    const filePath = path.join(LOCAL_UPLOADS_DIR, key.replace(/\//g, "_"));
    return `file://${filePath}`;
  }

  const command = new GetObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET,
    Key: key,
  });

  return getSignedUrl(s3Client, command, { expiresIn: expiresInSeconds });
}

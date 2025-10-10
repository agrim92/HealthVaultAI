import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";
const KEY_LENGTH = 32;
const IV_LENGTH = 16;
const AUTH_TAG_LENGTH = 16;

export interface EncryptedData {
  encryptedContent: string;
  iv: string;
  authTag: string;
  key: string;
}

export function generateEncryptionKey(): string {
  return crypto.randomBytes(KEY_LENGTH).toString("base64");
}

export function encryptData(data: Buffer, key: string): EncryptedData {
  const keyBuffer = Buffer.from(key, "base64");
  const iv = crypto.randomBytes(IV_LENGTH);
  
  const cipher = crypto.createCipheriv(ALGORITHM, keyBuffer, iv);
  const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    encryptedContent: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    authTag: authTag.toString("base64"),
    key: key,
  };
}

export function decryptData(
  encryptedContent: string,
  key: string,
  iv: string,
  authTag: string
): Buffer {
  const keyBuffer = Buffer.from(key, "base64");
  const ivBuffer = Buffer.from(iv, "base64");
  const authTagBuffer = Buffer.from(authTag, "base64");
  const encryptedBuffer = Buffer.from(encryptedContent, "base64");

  const decipher = crypto.createDecipheriv(ALGORITHM, keyBuffer, ivBuffer);
  decipher.setAuthTag(authTagBuffer);

  return Buffer.concat([decipher.update(encryptedBuffer), decipher.final()]);
}

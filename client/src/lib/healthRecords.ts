import { apiRequest } from "./queryClient";
import type { HealthRecord } from "@shared/schema";

export interface UploadResponse {
  uploadURL: string;
}

export interface RecordMetadata {
  walletAddress: string;
  fileName: string;
  fileType: string;
  encryptedFileUrl: string;
  encryptionKey: string;
  encryptionIV: string;
  category?: string;
  tags?: string[];
}

export interface ShareRequest {
  sharedWith: string;
  expiresAt?: string;
}

export async function getUploadURL(walletAddress: string): Promise<string> {
  const response = await apiRequest(
    "POST",
    "/api/health-records/upload",
    undefined,
    {
      "x-wallet-address": walletAddress,
    }
  );
  const data = await response.json();
  return data.uploadURL;
}

export async function uploadFileToStorage(file: File, uploadURL: string): Promise<void> {
  const response = await fetch(uploadURL, {
    method: "PUT",
    body: file,
    headers: {
      "Content-Type": file.type,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to upload file");
  }
}

export async function saveRecordMetadata(
  metadata: RecordMetadata,
  walletAddress: string
): Promise<HealthRecord> {
  const response = await apiRequest(
    "POST",
    "/api/health-records",
    metadata,
    {
      "x-wallet-address": walletAddress,
    }
  );
  return await response.json();
}

export async function getHealthRecords(walletAddress: string): Promise<HealthRecord[]> {
  const response = await fetch("/api/health-records", {
    headers: {
      "x-wallet-address": walletAddress,
    },
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch health records");
  }

  return await response.json();
}

export async function deleteHealthRecord(id: string, walletAddress: string): Promise<void> {
  await apiRequest("DELETE", `/api/health-records/${id}`, undefined, {
    "x-wallet-address": walletAddress,
  });
}

export async function shareHealthRecord(
  id: string,
  shareData: ShareRequest,
  walletAddress: string
): Promise<void> {
  await apiRequest("POST", `/api/health-records/${id}/share`, shareData, {
    "x-wallet-address": walletAddress,
  });
}

// Client-side encryption helpers
export async function generateEncryptionKey(): Promise<CryptoKey> {
  return await crypto.subtle.generateKey(
    {
      name: "AES-GCM",
      length: 256,
    },
    true,
    ["encrypt", "decrypt"]
  );
}

export async function encryptFile(file: File, key: CryptoKey): Promise<{
  encryptedData: ArrayBuffer;
  iv: Uint8Array;
  keyString: string;
  ivString: string;
}> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const fileData = await file.arrayBuffer();
  
  const encryptedData = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv,
    },
    key,
    fileData
  );

  const exportedKey = await crypto.subtle.exportKey("raw", key);
  const keyArray = Array.from(new Uint8Array(exportedKey));
  const keyString = btoa(String.fromCharCode.apply(null, keyArray as any));
  
  const ivArray = Array.from(iv);
  const ivString = btoa(String.fromCharCode.apply(null, ivArray as any));

  return {
    encryptedData,
    iv,
    keyString,
    ivString,
  };
}

export async function decryptFile(
  encryptedData: ArrayBuffer,
  keyString: string,
  ivString: string
): Promise<ArrayBuffer> {
  const keyData = Uint8Array.from(atob(keyString), c => c.charCodeAt(0));
  const ivData = Uint8Array.from(atob(ivString), c => c.charCodeAt(0));
  
  const key = await crypto.subtle.importKey(
    "raw",
    keyData,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["decrypt"]
  );

  return await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: ivData,
    },
    key,
    encryptedData
  );
}

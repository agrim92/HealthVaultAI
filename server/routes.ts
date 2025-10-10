import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { ObjectAccessGroupType, ObjectPermission } from "./objectAcl";
import { insertHealthRecordSchema, insertSharedAccessSchema } from "@shared/schema";
import { z } from "zod";

const objectStorageService = new ObjectStorageService();

function getWalletAddress(req: Request): string | undefined {
  return req.headers["x-wallet-address"] as string | undefined;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/health-records/upload - Get presigned URL for upload
  app.post("/api/health-records/upload", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      if (!walletAddress) {
        return res.status(401).json({ error: "Wallet address required" });
      }

      const uploadUrl = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadUrl });
    } catch (error) {
      console.error("Error generating upload URL:", error);
      res.status(500).json({ error: "Failed to generate upload URL" });
    }
  });

  // POST /api/health-records - Save health record metadata after upload
  app.post("/api/health-records", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      if (!walletAddress) {
        return res.status(401).json({ error: "Wallet address required" });
      }

      const validatedData = insertHealthRecordSchema.parse(req.body);
      
      // Normalize the object path and set ACL policy
      const normalizedUrl = await objectStorageService.trySetObjectEntityAclPolicy(
        validatedData.encryptedFileUrl,
        {
          owner: walletAddress,
          visibility: "private",
          aclRules: []
        }
      );

      const record = await storage.createHealthRecord({
        ...validatedData,
        encryptedFileUrl: normalizedUrl
      });

      res.json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      console.error("Error creating health record:", error);
      res.status(500).json({ error: "Failed to create health record" });
    }
  });

  // GET /api/health-records - List all records for a wallet
  app.get("/api/health-records", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      if (!walletAddress) {
        return res.status(401).json({ error: "Wallet address required" });
      }

      const records = await storage.getHealthRecordsByWallet(walletAddress);
      res.json(records);
    } catch (error) {
      console.error("Error fetching health records:", error);
      res.status(500).json({ error: "Failed to fetch health records" });
    }
  });

  // GET /api/health-records/:id - Get specific record
  app.get("/api/health-records/:id", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      if (!walletAddress) {
        return res.status(401).json({ error: "Wallet address required" });
      }

      const record = await storage.getHealthRecordById(req.params.id);
      if (!record) {
        return res.status(404).json({ error: "Record not found" });
      }

      // Check if user has access to this record
      if (record.walletAddress !== walletAddress) {
        const sharedAccess = await storage.getSharedAccessByRecord(record.id);
        const hasAccess = sharedAccess.some(access => access.sharedWith === walletAddress);
        
        if (!hasAccess) {
          return res.status(403).json({ error: "Access denied" });
        }
      }

      res.json(record);
    } catch (error) {
      console.error("Error fetching health record:", error);
      res.status(500).json({ error: "Failed to fetch health record" });
    }
  });

  // DELETE /api/health-records/:id - Delete record
  app.delete("/api/health-records/:id", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      if (!walletAddress) {
        return res.status(401).json({ error: "Wallet address required" });
      }

      const record = await storage.getHealthRecordById(req.params.id);
      if (!record) {
        return res.status(404).json({ error: "Record not found" });
      }

      if (record.walletAddress !== walletAddress) {
        return res.status(403).json({ error: "Access denied" });
      }

      await storage.deleteHealthRecord(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting health record:", error);
      res.status(500).json({ error: "Failed to delete health record" });
    }
  });

  // POST /api/health-records/:id/share - Share record with another wallet
  app.post("/api/health-records/:id/share", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      if (!walletAddress) {
        return res.status(401).json({ error: "Wallet address required" });
      }

      const record = await storage.getHealthRecordById(req.params.id);
      if (!record) {
        return res.status(404).json({ error: "Record not found" });
      }

      if (record.walletAddress !== walletAddress) {
        return res.status(403).json({ error: "Access denied" });
      }

      const validatedData = insertSharedAccessSchema.parse({
        ...req.body,
        recordId: req.params.id,
        sharedBy: walletAddress
      });

      const sharedAccess = await storage.createSharedAccess(validatedData);

      // Update ACL policy to include the shared wallet
      const objectFile = await objectStorageService.getObjectEntityFile(record.encryptedFileUrl);
      const currentAclPolicy = await objectStorageService.canAccessObjectEntity({
        userId: walletAddress,
        objectFile,
        requestedPermission: ObjectPermission.WRITE
      });

      await objectStorageService.trySetObjectEntityAclPolicy(
        record.encryptedFileUrl,
        {
          owner: walletAddress,
          visibility: "private",
          aclRules: [
            {
              group: {
                type: ObjectAccessGroupType.WALLET_ADDRESS,
                id: validatedData.sharedWith
              },
              permission: ObjectPermission.READ
            }
          ]
        }
      );

      res.json(sharedAccess);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      console.error("Error sharing health record:", error);
      res.status(500).json({ error: "Failed to share health record" });
    }
  });

  // GET /objects/:objectPath(*) - Serve encrypted files
  app.get("/objects/:objectPath(*)", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      const objectPath = `/objects/${req.params.objectPath}`;

      const objectFile = await objectStorageService.getObjectEntityFile(objectPath);

      // Check if user has access
      const hasAccess = await objectStorageService.canAccessObjectEntity({
        userId: walletAddress,
        objectFile,
        requestedPermission: ObjectPermission.READ
      });

      if (!hasAccess) {
        return res.status(403).json({ error: "Access denied" });
      }

      await objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      if (error instanceof ObjectNotFoundError) {
        return res.status(404).json({ error: "Object not found" });
      }
      console.error("Error serving object:", error);
      res.status(500).json({ error: "Failed to serve object" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

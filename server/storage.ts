import { 
  type User, 
  type InsertUser, 
  type HealthRecord, 
  type InsertHealthRecord,
  type SharedAccess,
  type InsertSharedAccess 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createHealthRecord(record: InsertHealthRecord): Promise<HealthRecord>;
  getHealthRecordsByWallet(walletAddress: string): Promise<HealthRecord[]>;
  getHealthRecordById(id: string): Promise<HealthRecord | undefined>;
  deleteHealthRecord(id: string): Promise<void>;
  
  createSharedAccess(access: InsertSharedAccess): Promise<SharedAccess>;
  getSharedAccessByRecord(recordId: string): Promise<SharedAccess[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private healthRecords: Map<string, HealthRecord>;
  private sharedAccess: Map<string, SharedAccess>;

  constructor() {
    this.users = new Map();
    this.healthRecords = new Map();
    this.sharedAccess = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createHealthRecord(insertRecord: InsertHealthRecord): Promise<HealthRecord> {
    const id = randomUUID();
    const record: HealthRecord = { 
      ...insertRecord,
      category: insertRecord.category ?? null,
      tags: insertRecord.tags ?? null,
      id,
      uploadedAt: new Date()
    };
    this.healthRecords.set(id, record);
    return record;
  }

  async getHealthRecordsByWallet(walletAddress: string): Promise<HealthRecord[]> {
    return Array.from(this.healthRecords.values()).filter(
      (record) => record.walletAddress === walletAddress
    );
  }

  async getHealthRecordById(id: string): Promise<HealthRecord | undefined> {
    return this.healthRecords.get(id);
  }

  async deleteHealthRecord(id: string): Promise<void> {
    this.healthRecords.delete(id);
    Array.from(this.sharedAccess.values())
      .filter(access => access.recordId === id)
      .forEach(access => this.sharedAccess.delete(access.id));
  }

  async createSharedAccess(insertAccess: InsertSharedAccess): Promise<SharedAccess> {
    const id = randomUUID();
    const access: SharedAccess = { 
      ...insertAccess,
      expiresAt: insertAccess.expiresAt ?? null,
      id,
      sharedAt: new Date()
    };
    this.sharedAccess.set(id, access);
    return access;
  }

  async getSharedAccessByRecord(recordId: string): Promise<SharedAccess[]> {
    return Array.from(this.sharedAccess.values()).filter(
      (access) => access.recordId === recordId
    );
  }
}

export const storage = new MemStorage();

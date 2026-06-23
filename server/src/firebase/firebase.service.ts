import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseService {
  private readonly logger = new Logger(FirebaseService.name);
  private app: admin.app.App | null = null;

  constructor(private readonly configService: ConfigService) {
    this.app = this.ensureInitialized();
  }

  private ensureInitialized() {
    if (admin.apps.length) {
      return admin.app();
    }

    const projectId = this.configService.get<string>('FIREBASE_PROJECT_ID');
    const clientEmail = this.configService.get<string>('FIREBASE_CLIENT_EMAIL');
    const privateKey = this.configService
      .get<string>('FIREBASE_PRIVATE_KEY')
      ?.replace(/\\n/g, '\n');

    try {
      if (projectId && clientEmail && privateKey) {
        this.logger.log(`Initializing Firebase Admin for project ${projectId}`);
        return admin.initializeApp({
          credential: admin.credential.cert({
            projectId,
            clientEmail,
            privateKey,
          }),
        });
      }

      this.logger.warn(
        'Firebase service account env vars are missing. Falling back to application default credentials.',
      );

      return admin.initializeApp({
        credential: admin.credential.applicationDefault(),
      });
    } catch (error) {
      this.logger.error('Failed to initialize Firebase Admin', error);
      return null;
    }
  }

  isReady() {
    return Boolean(this.app);
  }

  async verifyIdToken(idToken: string) {
    if (!this.app) {
      throw new Error('Firebase Admin is not configured');
    }

    return admin.auth().verifyIdToken(idToken, true);
  }

  messaging() {
    if (!this.app) {
      throw new Error('Firebase Admin is not configured');
    }

    return admin.messaging();
  }
}

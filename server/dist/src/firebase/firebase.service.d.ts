import { ConfigService } from '@nestjs/config';
export declare class FirebaseService {
    private readonly configService;
    private readonly logger;
    private app;
    constructor(configService: ConfigService);
    private ensureInitialized;
    isReady(): boolean;
    verifyIdToken(idToken: string): Promise<import("node_modules/firebase-admin/lib/auth/token-verifier").DecodedIdToken>;
    messaging(): import("node_modules/firebase-admin/lib/messaging/messaging").Messaging;
}

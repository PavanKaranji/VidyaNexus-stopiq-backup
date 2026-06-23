import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getDataConnect, type DataConnect } from 'firebase/data-connect';
import {
  connectFunctionsEmulator,
  getFunctions,
  httpsCallable,
  type Functions,
} from 'firebase/functions';

// Firebase configuration — replace with your project values or use env vars
const firebaseConfig = {
  apiKey: "AIzaSyCgjBAc64fLudN3J7FYoHWcX6CpNZkpJjQ",
  authDomain: "vidya-nexus-dev.firebaseapp.com",
  projectId: "vidya-nexus-dev",
  storageBucket: "vidya-nexus-dev.firebasestorage.app",
  messagingSenderId: "377806308853",
  appId: "1:377806308853:web:af41e34187900f741d0cbc",
  measurementId: "G-J1BHQSD7BE"
};

// Singleton instances
let app: FirebaseApp;
let auth: Auth;
let dataConnect: DataConnect;
let functions: Functions;
let functionsTargetLabel = 'Firebase Cloud Functions for project "vidya-nexus-dev"';

export function getFirebaseApp(): FirebaseApp {
  if (!app) {
    app = initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirebaseAuth(): Auth {
  if (!auth) {
    auth = getAuth(getFirebaseApp());
  }
  return auth;
}

export function getFirebaseDataConnect(): DataConnect {
  if (!dataConnect) {
    dataConnect = getDataConnect(getFirebaseApp(), {
      connector: 'schoolerp',
      location: 'us-east4',
      service: 'vidya-nexus-dev-2-service',
    });
  }
  return dataConnect;
}

export function getFirebaseFunctions(): Functions {
  if (!functions) {
    functions = getFunctions(getFirebaseApp(), 'us-east4');
    const emulatorHost = import.meta.env.VITE_FIREBASE_FUNCTIONS_EMULATOR_HOST?.trim();
    const emulatorPort = Number(import.meta.env.VITE_FIREBASE_FUNCTIONS_EMULATOR_PORT ?? 5001);
    if (emulatorHost) {
      connectFunctionsEmulator(functions, emulatorHost, Number.isFinite(emulatorPort) ? emulatorPort : 5001);
      functionsTargetLabel = `the Firebase Functions emulator at ${emulatorHost}:${Number.isFinite(emulatorPort) ? emulatorPort : 5001}`;
    }
  }
  return functions;
}

export async function callFirebaseFunction<TRequest, TResponse>(name: string, payload: TRequest): Promise<TResponse> {
  try {
    const callable = httpsCallable(getFirebaseFunctions(), name);
    const result = await callable(payload);
    return result.data as TResponse;
  } catch (error) {
    const code = typeof error === 'object' && error && 'code' in error ? String((error as { code?: unknown }).code ?? '') : '';
    const message =
      typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message ?? '')
        : '';

    const likelyTransportFailure =
      code === 'functions/internal' ||
      code === 'functions/unavailable' ||
      code === 'internal' ||
      /cors/i.test(message) ||
      /failed to fetch/i.test(message) ||
      /networkerror/i.test(message) ||
      /preflight/i.test(message);

    if (likelyTransportFailure) {
      throw new Error(
        `Unable to reach ${functionsTargetLabel} while calling "${name}". This usually means the function is not deployed, the emulator is not running, or the request was blocked before the callable handler responded.`,
      );
    }

    throw error instanceof Error ? error : new Error(`Unable to call Firebase function "${name}".`);
  }
}

export function getFirebaseApiKey() {
  return firebaseConfig.apiKey;
}

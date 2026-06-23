const admin = require('firebase-admin');
const { onCall, HttpsError } = require('firebase-functions/v2/https');

const REGION = 'us-east4';
if (!admin.apps.length) {
  admin.initializeApp();
}

exports.fcmUpsertDeviceToken = onCall(
    {region: REGION},
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to register a device token.',
        );
      }
      throw new HttpsError(
          'failed-precondition',
          'Deprecated endpoint. Register device tokens via Data Connect RegisterDeviceToken.',
      );
    },
);

exports.fcmDispatchNotificationPush = onCall(
    {region: REGION},
    async (request) => {
      if (!request.auth?.uid) {
        throw new HttpsError(
            'unauthenticated',
            'You must be signed in to dispatch notifications.',
        );
      }
      throw new HttpsError(
          'failed-precondition',
          'Deprecated endpoint. Use the secured dispatchNotificationPush callable.',
      );
    },
);

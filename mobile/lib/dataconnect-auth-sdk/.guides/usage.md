# Basic Usage

```dart
MobileauthConnector.instance.GetCurrentUserContext().execute();
MobileauthConnector.instance.GetCurrentUserByVerifiedPhone().execute();
MobileauthConnector.instance.GetCurrentUserByPhone(getCurrentUserByPhoneVariables).execute();
MobileauthConnector.instance.GetUserById(getUserByIdVariables).execute();
MobileauthConnector.instance.GetCurrentUserByVerifiedEmail().execute();
MobileauthConnector.instance.GetStudentsByVerifiedParentPhone().execute();
MobileauthConnector.instance.GetStudentsByParentPhone(getStudentsByParentPhoneVariables).execute();
MobileauthConnector.instance.GetStudentsByParentContactToken(getStudentsByParentContactTokenVariables).execute();
MobileauthConnector.instance.GetStudentsByVerifiedParentEmail().execute();
MobileauthConnector.instance.LinkCurrentParentAccount(linkCurrentParentAccountVariables).execute();

```

## Optional Fields

Some operations may have optional fields. In these cases, the Flutter SDK exposes a builder method, and will have to be set separately.

Optional fields can be discovered based on classes that have `Optional` object types.

This is an example of a mutation with an optional field:

```dart
await MobileauthConnector.instance.CreateParentUserForCurrentAuth({ ... })
.phone(...)
.execute();
```

Note: the above example is a mutation, but the same logic applies to query operations as well. Additionally, `createMovie` is an example, and may not be available to the user.


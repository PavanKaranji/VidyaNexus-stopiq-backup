# vidyanexus_mobileauth SDK

## Installation
```sh
flutter pub get firebase_data_connect
flutterfire configure
```
For more information, see [Flutter for Firebase installation documentation](https://firebase.google.com/docs/data-connect/flutter-sdk#use-core).

## Data Connect instance
Each connector creates a static class, with an instance of the `DataConnect` class that can be used to connect to your Data Connect backend and call operations.

### Connecting to the emulator

```dart
String host = 'localhost'; // or your host name
int port = 9399; // or your port number
MobileauthConnector.instance.dataConnect.useDataConnectEmulator(host, port);
```

You can also call queries and mutations by using the connector class.
## Queries

### GetCurrentUserContext
#### Required Arguments
```dart
// No required arguments
MobileauthConnector.instance.getCurrentUserContext().execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetCurrentUserContextData, void>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getCurrentUserContext();
GetCurrentUserContextData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = MobileauthConnector.instance.getCurrentUserContext().ref();
ref.execute();

ref.subscribe(...);
```


### GetCurrentUserByVerifiedPhone
#### Required Arguments
```dart
// No required arguments
MobileauthConnector.instance.getCurrentUserByVerifiedPhone().execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetCurrentUserByVerifiedPhoneData, void>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getCurrentUserByVerifiedPhone();
GetCurrentUserByVerifiedPhoneData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = MobileauthConnector.instance.getCurrentUserByVerifiedPhone().ref();
ref.execute();

ref.subscribe(...);
```


### GetCurrentUserByPhone
#### Required Arguments
```dart
String phone = ...;
MobileauthConnector.instance.getCurrentUserByPhone(
  phone: phone,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetCurrentUserByPhoneData, GetCurrentUserByPhoneVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getCurrentUserByPhone(
  phone: phone,
);
GetCurrentUserByPhoneData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String phone = ...;

final ref = MobileauthConnector.instance.getCurrentUserByPhone(
  phone: phone,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetUserById
#### Required Arguments
```dart
String userId = ...;
MobileauthConnector.instance.getUserById(
  userId: userId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetUserByIdData, GetUserByIdVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getUserById(
  userId: userId,
);
GetUserByIdData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String userId = ...;

final ref = MobileauthConnector.instance.getUserById(
  userId: userId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetCurrentUserByVerifiedEmail
#### Required Arguments
```dart
// No required arguments
MobileauthConnector.instance.getCurrentUserByVerifiedEmail().execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetCurrentUserByVerifiedEmailData, void>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getCurrentUserByVerifiedEmail();
GetCurrentUserByVerifiedEmailData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = MobileauthConnector.instance.getCurrentUserByVerifiedEmail().ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentsByVerifiedParentPhone
#### Required Arguments
```dart
// No required arguments
MobileauthConnector.instance.getStudentsByVerifiedParentPhone().execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetStudentsByVerifiedParentPhoneData, void>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getStudentsByVerifiedParentPhone();
GetStudentsByVerifiedParentPhoneData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = MobileauthConnector.instance.getStudentsByVerifiedParentPhone().ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentsByParentPhone
#### Required Arguments
```dart
String phone = ...;
MobileauthConnector.instance.getStudentsByParentPhone(
  phone: phone,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetStudentsByParentPhoneData, GetStudentsByParentPhoneVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getStudentsByParentPhone(
  phone: phone,
);
GetStudentsByParentPhoneData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String phone = ...;

final ref = MobileauthConnector.instance.getStudentsByParentPhone(
  phone: phone,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentsByParentContactToken
#### Required Arguments
```dart
String token = ...;
MobileauthConnector.instance.getStudentsByParentContactToken(
  token: token,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetStudentsByParentContactTokenData, GetStudentsByParentContactTokenVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getStudentsByParentContactToken(
  token: token,
);
GetStudentsByParentContactTokenData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String token = ...;

final ref = MobileauthConnector.instance.getStudentsByParentContactToken(
  token: token,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentsByVerifiedParentEmail
#### Required Arguments
```dart
// No required arguments
MobileauthConnector.instance.getStudentsByVerifiedParentEmail().execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetStudentsByVerifiedParentEmailData, void>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

/// Result of a query request. Created to hold extra variables in the future.
class QueryResult<Data, Variables> extends OperationResult<Data, Variables> {
  QueryResult(super.dataConnect, super.data, super.ref);
}

final result = await MobileauthConnector.instance.getStudentsByVerifiedParentEmail();
GetStudentsByVerifiedParentEmailData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = MobileauthConnector.instance.getStudentsByVerifiedParentEmail().ref();
ref.execute();

ref.subscribe(...);
```

## Mutations

### LinkCurrentParentAccount
#### Required Arguments
```dart
String userId = ...;
MobileauthConnector.instance.linkCurrentParentAccount(
  userId: userId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await MobileauthConnector.instance.linkCurrentParentAccount(
  userId: userId,
);
LinkCurrentParentAccountData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String userId = ...;

final ref = MobileauthConnector.instance.linkCurrentParentAccount(
  userId: userId,
).ref();
ref.execute();
```


### CreateParentUserForCurrentAuth
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
String email = ...;
MobileauthConnector.instance.createParentUserForCurrentAuth(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  email: email,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateParentUserForCurrentAuth, we created `CreateParentUserForCurrentAuthBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateParentUserForCurrentAuthVariablesBuilder {
  ...
   CreateParentUserForCurrentAuthVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }

  ...
}
MobileauthConnector.instance.createParentUserForCurrentAuth(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  email: email,
)
.phone(phone)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await MobileauthConnector.instance.createParentUserForCurrentAuth(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  email: email,
);
CreateParentUserForCurrentAuthData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
String email = ...;

final ref = MobileauthConnector.instance.createParentUserForCurrentAuth(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  email: email,
).ref();
ref.execute();
```


### LinkStudentParent
#### Required Arguments
```dart
String studentId = ...;
String parentId = ...;
MobileauthConnector.instance.linkStudentParent(
  studentId: studentId,
  parentId: parentId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<LinkStudentParentData, LinkStudentParentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await MobileauthConnector.instance.linkStudentParent(
  studentId: studentId,
  parentId: parentId,
);
LinkStudentParentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String parentId = ...;

final ref = MobileauthConnector.instance.linkStudentParent(
  studentId: studentId,
  parentId: parentId,
).ref();
ref.execute();
```


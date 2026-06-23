# vidyanexus_dataconnect SDK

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
SchoolerpConnector.instance.dataConnect.useDataConnectEmulator(host, port);
```

You can also call queries and mutations by using the connector class.
## Queries

### GetCurrentUserContext
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getCurrentUserContext().execute();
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

final result = await SchoolerpConnector.instance.getCurrentUserContext();
GetCurrentUserContextData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getCurrentUserContext().ref();
ref.execute();

ref.subscribe(...);
```


### GetCurrentUserByVerifiedPhone
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getCurrentUserByVerifiedPhone().execute();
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

final result = await SchoolerpConnector.instance.getCurrentUserByVerifiedPhone();
GetCurrentUserByVerifiedPhoneData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getCurrentUserByVerifiedPhone().ref();
ref.execute();

ref.subscribe(...);
```


### GetCurrentUserByVerifiedEmail
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getCurrentUserByVerifiedEmail().execute();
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

final result = await SchoolerpConnector.instance.getCurrentUserByVerifiedEmail();
GetCurrentUserByVerifiedEmailData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getCurrentUserByVerifiedEmail().ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentsByVerifiedParentPhone
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getStudentsByVerifiedParentPhone().execute();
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

final result = await SchoolerpConnector.instance.getStudentsByVerifiedParentPhone();
GetStudentsByVerifiedParentPhoneData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getStudentsByVerifiedParentPhone().ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentsByVerifiedParentEmail
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getStudentsByVerifiedParentEmail().execute();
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

final result = await SchoolerpConnector.instance.getStudentsByVerifiedParentEmail();
GetStudentsByVerifiedParentEmailData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getStudentsByVerifiedParentEmail().ref();
ref.execute();

ref.subscribe(...);
```


### GetAcademicYearAttendanceStatus
#### Required Arguments
```dart
String academicYearId = ...;
SchoolerpConnector.instance.getAcademicYearAttendanceStatus(
  academicYearId: academicYearId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>`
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

final result = await SchoolerpConnector.instance.getAcademicYearAttendanceStatus(
  academicYearId: academicYearId,
);
GetAcademicYearAttendanceStatusData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String academicYearId = ...;

final ref = SchoolerpConnector.instance.getAcademicYearAttendanceStatus(
  academicYearId: academicYearId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetPlatformAdminOrganizations
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getPlatformAdminOrganizations().execute();
```

#### Optional Arguments
We return a builder for each query. For GetPlatformAdminOrganizations, we created `GetPlatformAdminOrganizationsBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetPlatformAdminOrganizationsVariablesBuilder {
  ...
 
  GetPlatformAdminOrganizationsVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetPlatformAdminOrganizationsVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getPlatformAdminOrganizations()
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>`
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

final result = await SchoolerpConnector.instance.getPlatformAdminOrganizations();
GetPlatformAdminOrganizationsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getPlatformAdminOrganizations().ref();
ref.execute();

ref.subscribe(...);
```


### GetOrganizationBranches
#### Required Arguments
```dart
String organizationId = ...;
SchoolerpConnector.instance.getOrganizationBranches(
  organizationId: organizationId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetOrganizationBranchesData, GetOrganizationBranchesVariables>`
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

final result = await SchoolerpConnector.instance.getOrganizationBranches(
  organizationId: organizationId,
);
GetOrganizationBranchesData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;

final ref = SchoolerpConnector.instance.getOrganizationBranches(
  organizationId: organizationId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchStaff
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getBranchStaff(
  branchId: branchId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetBranchStaffData, GetBranchStaffVariables>`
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

final result = await SchoolerpConnector.instance.getBranchStaff(
  branchId: branchId,
);
GetBranchStaffData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getBranchStaff(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchSubjects
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getBranchSubjects(
  branchId: branchId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetBranchSubjectsData, GetBranchSubjectsVariables>`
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

final result = await SchoolerpConnector.instance.getBranchSubjects(
  branchId: branchId,
);
GetBranchSubjectsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getBranchSubjects(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchErpContent
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getBranchErpContent(
  branchId: branchId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetBranchErpContent, we created `GetBranchErpContentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetBranchErpContentVariablesBuilder {
  ...
   GetBranchErpContentVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetBranchErpContentVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getBranchErpContent(
  branchId: branchId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetBranchErpContentData, GetBranchErpContentVariables>`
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

final result = await SchoolerpConnector.instance.getBranchErpContent(
  branchId: branchId,
);
GetBranchErpContentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getBranchErpContent(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetSyllabusBoards
#### Required Arguments
```dart
// No required arguments
SchoolerpConnector.instance.getSyllabusBoards().execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetSyllabusBoardsData, void>`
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

final result = await SchoolerpConnector.instance.getSyllabusBoards();
GetSyllabusBoardsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
final ref = SchoolerpConnector.instance.getSyllabusBoards().ref();
ref.execute();

ref.subscribe(...);
```


### GetSyllabusSubjects
#### Required Arguments
```dart
String syllabusId = ...;
SchoolerpConnector.instance.getSyllabusSubjects(
  syllabusId: syllabusId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>`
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

final result = await SchoolerpConnector.instance.getSyllabusSubjects(
  syllabusId: syllabusId,
);
GetSyllabusSubjectsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String syllabusId = ...;

final ref = SchoolerpConnector.instance.getSyllabusSubjects(
  syllabusId: syllabusId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetSyllabusConfiguration
#### Required Arguments
```dart
String branchId = ...;
String academicYearId = ...;
SchoolerpConnector.instance.getSyllabusConfiguration(
  branchId: branchId,
  academicYearId: academicYearId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>`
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

final result = await SchoolerpConnector.instance.getSyllabusConfiguration(
  branchId: branchId,
  academicYearId: academicYearId,
);
GetSyllabusConfigurationData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;
String academicYearId = ...;

final ref = SchoolerpConnector.instance.getSyllabusConfiguration(
  branchId: branchId,
  academicYearId: academicYearId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetSchoolSetupProgress
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getSchoolSetupProgress(
  branchId: branchId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>`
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

final result = await SchoolerpConnector.instance.getSchoolSetupProgress(
  branchId: branchId,
);
GetSchoolSetupProgressData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getSchoolSetupProgress(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchStudents
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getBranchStudents(
  branchId: branchId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetBranchStudents, we created `GetBranchStudentsBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetBranchStudentsVariablesBuilder {
  ...
   GetBranchStudentsVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetBranchStudentsVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getBranchStudents(
  branchId: branchId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetBranchStudentsData, GetBranchStudentsVariables>`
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

final result = await SchoolerpConnector.instance.getBranchStudents(
  branchId: branchId,
);
GetBranchStudentsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getBranchStudents(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentPromotionWorkspace
#### Required Arguments
```dart
String branchId = ...;
String sourceAcademicYearId = ...;
SchoolerpConnector.instance.getStudentPromotionWorkspace(
  branchId: branchId,
  sourceAcademicYearId: sourceAcademicYearId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetStudentPromotionWorkspace, we created `GetStudentPromotionWorkspaceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetStudentPromotionWorkspaceVariablesBuilder {
  ...
   GetStudentPromotionWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetStudentPromotionWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getStudentPromotionWorkspace(
  branchId: branchId,
  sourceAcademicYearId: sourceAcademicYearId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>`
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

final result = await SchoolerpConnector.instance.getStudentPromotionWorkspace(
  branchId: branchId,
  sourceAcademicYearId: sourceAcademicYearId,
);
GetStudentPromotionWorkspaceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;
String sourceAcademicYearId = ...;

final ref = SchoolerpConnector.instance.getStudentPromotionWorkspace(
  branchId: branchId,
  sourceAcademicYearId: sourceAcademicYearId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetStudentExitRecords
#### Required Arguments
```dart
String branchId = ...;
String academicYearId = ...;
String status = ...;
SchoolerpConnector.instance.getStudentExitRecords(
  branchId: branchId,
  academicYearId: academicYearId,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetStudentExitRecords, we created `GetStudentExitRecordsBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetStudentExitRecordsVariablesBuilder {
  ...
   GetStudentExitRecordsVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetStudentExitRecordsVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getStudentExitRecords(
  branchId: branchId,
  academicYearId: academicYearId,
  status: status,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetStudentExitRecordsData, GetStudentExitRecordsVariables>`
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

final result = await SchoolerpConnector.instance.getStudentExitRecords(
  branchId: branchId,
  academicYearId: academicYearId,
  status: status,
);
GetStudentExitRecordsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;
String academicYearId = ...;
String status = ...;

final ref = SchoolerpConnector.instance.getStudentExitRecords(
  branchId: branchId,
  academicYearId: academicYearId,
  status: status,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetClassStudents
#### Required Arguments
```dart
String classId = ...;
SchoolerpConnector.instance.getClassStudents(
  classId: classId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetClassStudentsData, GetClassStudentsVariables>`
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

final result = await SchoolerpConnector.instance.getClassStudents(
  classId: classId,
);
GetClassStudentsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;

final ref = SchoolerpConnector.instance.getClassStudents(
  classId: classId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetPrincipalSetup
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getPrincipalSetup(
  branchId: branchId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetPrincipalSetup, we created `GetPrincipalSetupBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetPrincipalSetupVariablesBuilder {
  ...
   GetPrincipalSetupVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetPrincipalSetupVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getPrincipalSetup(
  branchId: branchId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetPrincipalSetupData, GetPrincipalSetupVariables>`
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

final result = await SchoolerpConnector.instance.getPrincipalSetup(
  branchId: branchId,
);
GetPrincipalSetupData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getPrincipalSetup(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetFeeManagementWorkspace
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getFeeManagementWorkspace(
  branchId: branchId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetFeeManagementWorkspace, we created `GetFeeManagementWorkspaceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetFeeManagementWorkspaceVariablesBuilder {
  ...
   GetFeeManagementWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetFeeManagementWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getFeeManagementWorkspace(
  branchId: branchId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>`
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

final result = await SchoolerpConnector.instance.getFeeManagementWorkspace(
  branchId: branchId,
);
GetFeeManagementWorkspaceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getFeeManagementWorkspace(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchTimetable
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getBranchTimetable(
  branchId: branchId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetBranchTimetableData, GetBranchTimetableVariables>`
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

final result = await SchoolerpConnector.instance.getBranchTimetable(
  branchId: branchId,
);
GetBranchTimetableData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getBranchTimetable(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetClassDailyFeed
#### Required Arguments
```dart
String classId = ...;
DateTime date = ...;
int dayOfWeek = ...;
SchoolerpConnector.instance.getClassDailyFeed(
  classId: classId,
  date: date,
  dayOfWeek: dayOfWeek,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetClassDailyFeed, we created `GetClassDailyFeedBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetClassDailyFeedVariablesBuilder {
  ...
   GetClassDailyFeedVariablesBuilder studentLimit(int t) {
   _studentLimit.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getClassDailyFeed(
  classId: classId,
  date: date,
  dayOfWeek: dayOfWeek,
)
.studentLimit(studentLimit)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetClassDailyFeedData, GetClassDailyFeedVariables>`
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

final result = await SchoolerpConnector.instance.getClassDailyFeed(
  classId: classId,
  date: date,
  dayOfWeek: dayOfWeek,
);
GetClassDailyFeedData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;
DateTime date = ...;
int dayOfWeek = ...;

final ref = SchoolerpConnector.instance.getClassDailyFeed(
  classId: classId,
  date: date,
  dayOfWeek: dayOfWeek,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetTeacherWorkspace
#### Required Arguments
```dart
DateTime date = ...;
SchoolerpConnector.instance.getTeacherWorkspace(
  date: date,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetTeacherWorkspace, we created `GetTeacherWorkspaceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetTeacherWorkspaceVariablesBuilder {
  ...
   GetTeacherWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetTeacherWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getTeacherWorkspace(
  date: date,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>`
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

final result = await SchoolerpConnector.instance.getTeacherWorkspace(
  date: date,
);
GetTeacherWorkspaceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
DateTime date = ...;

final ref = SchoolerpConnector.instance.getTeacherWorkspace(
  date: date,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetParentWorkspace
#### Required Arguments
```dart
DateTime date = ...;
SchoolerpConnector.instance.getParentWorkspace(
  date: date,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetParentWorkspace, we created `GetParentWorkspaceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetParentWorkspaceVariablesBuilder {
  ...
   GetParentWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetParentWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getParentWorkspace(
  date: date,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetParentWorkspaceData, GetParentWorkspaceVariables>`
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

final result = await SchoolerpConnector.instance.getParentWorkspace(
  date: date,
);
GetParentWorkspaceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
DateTime date = ...;

final ref = SchoolerpConnector.instance.getParentWorkspace(
  date: date,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetLeaveWorkspace
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getLeaveWorkspace(
  branchId: branchId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetLeaveWorkspace, we created `GetLeaveWorkspaceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetLeaveWorkspaceVariablesBuilder {
  ...
   GetLeaveWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetLeaveWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getLeaveWorkspace(
  branchId: branchId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>`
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

final result = await SchoolerpConnector.instance.getLeaveWorkspace(
  branchId: branchId,
);
GetLeaveWorkspaceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getLeaveWorkspace(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetClassAttendanceByDate
#### Required Arguments
```dart
String classId = ...;
DateTime date = ...;
SchoolerpConnector.instance.getClassAttendanceByDate(
  classId: classId,
  date: date,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>`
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

final result = await SchoolerpConnector.instance.getClassAttendanceByDate(
  classId: classId,
  date: date,
);
GetClassAttendanceByDateData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;
DateTime date = ...;

final ref = SchoolerpConnector.instance.getClassAttendanceByDate(
  classId: classId,
  date: date,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetClassExamSchedules
#### Required Arguments
```dart
String classId = ...;
SchoolerpConnector.instance.getClassExamSchedules(
  classId: classId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetClassExamSchedulesData, GetClassExamSchedulesVariables>`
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

final result = await SchoolerpConnector.instance.getClassExamSchedules(
  classId: classId,
);
GetClassExamSchedulesData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;

final ref = SchoolerpConnector.instance.getClassExamSchedules(
  classId: classId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchExamSchedules
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getBranchExamSchedules(
  branchId: branchId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>`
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

final result = await SchoolerpConnector.instance.getBranchExamSchedules(
  branchId: branchId,
);
GetBranchExamSchedulesData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getBranchExamSchedules(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetParentEvents
#### Required Arguments
```dart
String branchId = ...;
DateTime date = ...;
SchoolerpConnector.instance.getParentEvents(
  branchId: branchId,
  date: date,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetParentEventsData, GetParentEventsVariables>`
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

final result = await SchoolerpConnector.instance.getParentEvents(
  branchId: branchId,
  date: date,
);
GetParentEventsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;
DateTime date = ...;

final ref = SchoolerpConnector.instance.getParentEvents(
  branchId: branchId,
  date: date,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetBranchHolidays
#### Required Arguments
```dart
String branchId = ...;
DateTime date = ...;
SchoolerpConnector.instance.getBranchHolidays(
  branchId: branchId,
  date: date,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetBranchHolidaysData, GetBranchHolidaysVariables>`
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

final result = await SchoolerpConnector.instance.getBranchHolidays(
  branchId: branchId,
  date: date,
);
GetBranchHolidaysData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;
DateTime date = ...;

final ref = SchoolerpConnector.instance.getBranchHolidays(
  branchId: branchId,
  date: date,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetPeriodAttendanceByDate
#### Required Arguments
```dart
String classId = ...;
DateTime date = ...;
SchoolerpConnector.instance.getPeriodAttendanceByDate(
  classId: classId,
  date: date,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>`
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

final result = await SchoolerpConnector.instance.getPeriodAttendanceByDate(
  classId: classId,
  date: date,
);
GetPeriodAttendanceByDateData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;
DateTime date = ...;

final ref = SchoolerpConnector.instance.getPeriodAttendanceByDate(
  classId: classId,
  date: date,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetAcademicFeeEntries
#### Required Arguments
```dart
String branchId = ...;
String academicYearId = ...;
SchoolerpConnector.instance.getAcademicFeeEntries(
  branchId: branchId,
  academicYearId: academicYearId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For GetAcademicFeeEntries, we created `GetAcademicFeeEntriesBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class GetAcademicFeeEntriesVariablesBuilder {
  ...
   GetAcademicFeeEntriesVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetAcademicFeeEntriesVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.getAcademicFeeEntries(
  branchId: branchId,
  academicYearId: academicYearId,
)
.limit(limit)
.offset(offset)
.execute();
```

#### Return Type
`execute()` returns a `QueryResult<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>`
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

final result = await SchoolerpConnector.instance.getAcademicFeeEntries(
  branchId: branchId,
  academicYearId: academicYearId,
);
GetAcademicFeeEntriesData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;
String academicYearId = ...;

final ref = SchoolerpConnector.instance.getAcademicFeeEntries(
  branchId: branchId,
  academicYearId: academicYearId,
).ref();
ref.execute();

ref.subscribe(...);
```


### GetAllBranchClassSubjects
#### Required Arguments
```dart
String branchId = ...;
SchoolerpConnector.instance.getAllBranchClassSubjects(
  branchId: branchId,
).execute();
```



#### Return Type
`execute()` returns a `QueryResult<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>`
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

final result = await SchoolerpConnector.instance.getAllBranchClassSubjects(
  branchId: branchId,
);
GetAllBranchClassSubjectsData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchId = ...;

final ref = SchoolerpConnector.instance.getAllBranchClassSubjects(
  branchId: branchId,
).ref();
ref.execute();

ref.subscribe(...);
```

## Mutations

### CreateOrganization
#### Required Arguments
```dart
String name = ...;
SchoolerpConnector.instance.createOrganization(
  name: name,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateOrganizationData, CreateOrganizationVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createOrganization(
  name: name,
);
CreateOrganizationData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String name = ...;

final ref = SchoolerpConnector.instance.createOrganization(
  name: name,
).ref();
ref.execute();
```


### CreateBranch
#### Required Arguments
```dart
String organizationId = ...;
String name = ...;
SchoolerpConnector.instance.createBranch(
  organizationId: organizationId,
  name: name,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateBranch, we created `CreateBranchBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateBranchVariablesBuilder {
  ...
   CreateBranchVariablesBuilder address(String? t) {
   _address.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createBranch(
  organizationId: organizationId,
  name: name,
)
.address(address)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateBranchData, CreateBranchVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createBranch(
  organizationId: organizationId,
  name: name,
);
CreateBranchData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.createBranch(
  organizationId: organizationId,
  name: name,
).ref();
ref.execute();
```


### CreateUser
#### Required Arguments
```dart
String firebaseUid = ...;
String name = ...;
String email = ...;
String role = ...;
SchoolerpConnector.instance.createUser(
  firebaseUid: firebaseUid,
  name: name,
  email: email,
  role: role,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateUser, we created `CreateUserBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateUserVariablesBuilder {
  ...
   CreateUserVariablesBuilder organizationId(String? t) {
   _organizationId.value = t;
   return this;
  }
  CreateUserVariablesBuilder branchId(String? t) {
   _branchId.value = t;
   return this;
  }
  CreateUserVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createUser(
  firebaseUid: firebaseUid,
  name: name,
  email: email,
  role: role,
)
.organizationId(organizationId)
.branchId(branchId)
.phone(phone)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateUserData, CreateUserVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createUser(
  firebaseUid: firebaseUid,
  name: name,
  email: email,
  role: role,
);
CreateUserData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String firebaseUid = ...;
String name = ...;
String email = ...;
String role = ...;

final ref = SchoolerpConnector.instance.createUser(
  firebaseUid: firebaseUid,
  name: name,
  email: email,
  role: role,
).ref();
ref.execute();
```


### LinkCurrentParentAccount
#### Required Arguments
```dart
String userId = ...;
SchoolerpConnector.instance.linkCurrentParentAccount(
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

final result = await SchoolerpConnector.instance.linkCurrentParentAccount(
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

final ref = SchoolerpConnector.instance.linkCurrentParentAccount(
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
SchoolerpConnector.instance.createParentUserForCurrentAuth(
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
SchoolerpConnector.instance.createParentUserForCurrentAuth(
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

final result = await SchoolerpConnector.instance.createParentUserForCurrentAuth(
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

final ref = SchoolerpConnector.instance.createParentUserForCurrentAuth(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  email: email,
).ref();
ref.execute();
```


### CreateParentProfile
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String name = ...;
String createdBy = ...;
SchoolerpConnector.instance.createParentProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateParentProfile, we created `CreateParentProfileBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateParentProfileVariablesBuilder {
  ...
   CreateParentProfileVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }
  CreateParentProfileVariablesBuilder email(String? t) {
   _email.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createParentProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
)
.phone(phone)
.email(email)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateParentProfileData, CreateParentProfileVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createParentProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
);
CreateParentProfileData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String name = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createParentProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
).ref();
ref.execute();
```


### CreateTeacherProfile
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String name = ...;
String createdBy = ...;
SchoolerpConnector.instance.createTeacherProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateTeacherProfile, we created `CreateTeacherProfileBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateTeacherProfileVariablesBuilder {
  ...
   CreateTeacherProfileVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }
  CreateTeacherProfileVariablesBuilder email(String? t) {
   _email.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createTeacherProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
)
.phone(phone)
.email(email)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateTeacherProfileData, CreateTeacherProfileVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createTeacherProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
);
CreateTeacherProfileData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String name = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createTeacherProfile(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  name: name,
  createdBy: createdBy,
).ref();
ref.execute();
```


### LinkStudentParent
#### Required Arguments
```dart
String studentId = ...;
String parentId = ...;
SchoolerpConnector.instance.linkStudentParent(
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

final result = await SchoolerpConnector.instance.linkStudentParent(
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

final ref = SchoolerpConnector.instance.linkStudentParent(
  studentId: studentId,
  parentId: parentId,
).ref();
ref.execute();
```


### CreateAcademicYear
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
DateTime startDate = ...;
DateTime endDate = ...;
bool isActive = ...;
SchoolerpConnector.instance.createAcademicYear(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  startDate: startDate,
  endDate: endDate,
  isActive: isActive,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateAcademicYearData, CreateAcademicYearVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createAcademicYear(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  startDate: startDate,
  endDate: endDate,
  isActive: isActive,
);
CreateAcademicYearData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
DateTime startDate = ...;
DateTime endDate = ...;
bool isActive = ...;

final ref = SchoolerpConnector.instance.createAcademicYear(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  startDate: startDate,
  endDate: endDate,
  isActive: isActive,
).ref();
ref.execute();
```


### CreateClass
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
int grade = ...;
String section = ...;
SchoolerpConnector.instance.createClass(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  grade: grade,
  section: section,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateClass, we created `CreateClassBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateClassVariablesBuilder {
  ...
   CreateClassVariablesBuilder classTeacherId(String? t) {
   _classTeacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createClass(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  grade: grade,
  section: section,
)
.classTeacherId(classTeacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateClassData, CreateClassVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createClass(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  grade: grade,
  section: section,
);
CreateClassData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
int grade = ...;
String section = ...;

final ref = SchoolerpConnector.instance.createClass(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  grade: grade,
  section: section,
).ref();
ref.execute();
```


### AssignClassTeacher
#### Required Arguments
```dart
String classId = ...;
SchoolerpConnector.instance.assignClassTeacher(
  classId: classId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For AssignClassTeacher, we created `AssignClassTeacherBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class AssignClassTeacherVariablesBuilder {
  ...
   AssignClassTeacherVariablesBuilder classTeacherId(String? t) {
   _classTeacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.assignClassTeacher(
  classId: classId,
)
.classTeacherId(classTeacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<AssignClassTeacherData, AssignClassTeacherVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.assignClassTeacher(
  classId: classId,
);
AssignClassTeacherData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;

final ref = SchoolerpConnector.instance.assignClassTeacher(
  classId: classId,
).ref();
ref.execute();
```


### DeleteClass
#### Required Arguments
```dart
String classId = ...;
SchoolerpConnector.instance.deleteClass(
  classId: classId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteClassData, DeleteClassVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteClass(
  classId: classId,
);
DeleteClassData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classId = ...;

final ref = SchoolerpConnector.instance.deleteClass(
  classId: classId,
).ref();
ref.execute();
```


### CreateSubject
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
SchoolerpConnector.instance.createSubject(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateSubjectData, CreateSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createSubject(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
);
CreateSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.createSubject(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
).ref();
ref.execute();
```


### CreateClassSubject
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String subjectName = ...;
SchoolerpConnector.instance.createClassSubject(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  subjectName: subjectName,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateClassSubject, we created `CreateClassSubjectBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateClassSubjectVariablesBuilder {
  ...
   CreateClassSubjectVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createClassSubject(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  subjectName: subjectName,
)
.teacherId(teacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateClassSubjectData, CreateClassSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createClassSubject(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  subjectName: subjectName,
);
CreateClassSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String subjectName = ...;

final ref = SchoolerpConnector.instance.createClassSubject(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  subjectName: subjectName,
).ref();
ref.execute();
```


### RenameClassSubject
#### Required Arguments
```dart
String classSubjectId = ...;
String subjectName = ...;
SchoolerpConnector.instance.renameClassSubject(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<RenameClassSubjectData, RenameClassSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.renameClassSubject(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
);
RenameClassSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classSubjectId = ...;
String subjectName = ...;

final ref = SchoolerpConnector.instance.renameClassSubject(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
).ref();
ref.execute();
```


### AssignClassSubjectTeacher
#### Required Arguments
```dart
String classSubjectId = ...;
SchoolerpConnector.instance.assignClassSubjectTeacher(
  classSubjectId: classSubjectId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For AssignClassSubjectTeacher, we created `AssignClassSubjectTeacherBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class AssignClassSubjectTeacherVariablesBuilder {
  ...
   AssignClassSubjectTeacherVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.assignClassSubjectTeacher(
  classSubjectId: classSubjectId,
)
.teacherId(teacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.assignClassSubjectTeacher(
  classSubjectId: classSubjectId,
);
AssignClassSubjectTeacherData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classSubjectId = ...;

final ref = SchoolerpConnector.instance.assignClassSubjectTeacher(
  classSubjectId: classSubjectId,
).ref();
ref.execute();
```


### RemoveClassSubject
#### Required Arguments
```dart
String classSubjectId = ...;
SchoolerpConnector.instance.removeClassSubject(
  classSubjectId: classSubjectId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<RemoveClassSubjectData, RemoveClassSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.removeClassSubject(
  classSubjectId: classSubjectId,
);
RemoveClassSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classSubjectId = ...;

final ref = SchoolerpConnector.instance.removeClassSubject(
  classSubjectId: classSubjectId,
).ref();
ref.execute();
```


### UpdateClassSubjectState
#### Required Arguments
```dart
String classSubjectId = ...;
String subjectName = ...;
bool isActive = ...;
SchoolerpConnector.instance.updateClassSubjectState(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
  isActive: isActive,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateClassSubjectState, we created `UpdateClassSubjectStateBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateClassSubjectStateVariablesBuilder {
  ...
   UpdateClassSubjectStateVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateClassSubjectState(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
  isActive: isActive,
)
.teacherId(teacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateClassSubjectState(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
  isActive: isActive,
);
UpdateClassSubjectStateData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classSubjectId = ...;
String subjectName = ...;
bool isActive = ...;

final ref = SchoolerpConnector.instance.updateClassSubjectState(
  classSubjectId: classSubjectId,
  subjectName: subjectName,
  isActive: isActive,
).ref();
ref.execute();
```


### CreateLanguageOption
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
SchoolerpConnector.instance.createLanguageOption(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateLanguageOption, we created `CreateLanguageOptionBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateLanguageOptionVariablesBuilder {
  ...
   CreateLanguageOptionVariablesBuilder code(String? t) {
   _code.value = t;
   return this;
  }
  CreateLanguageOptionVariablesBuilder displayOrder(int t) {
   _displayOrder.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createLanguageOption(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
)
.code(code)
.displayOrder(displayOrder)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateLanguageOptionData, CreateLanguageOptionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createLanguageOption(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
);
CreateLanguageOptionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.createLanguageOption(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
).ref();
ref.execute();
```


### UpdateLanguageOption
#### Required Arguments
```dart
String languageOptionId = ...;
String name = ...;
SchoolerpConnector.instance.updateLanguageOption(
  languageOptionId: languageOptionId,
  name: name,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateLanguageOption, we created `UpdateLanguageOptionBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateLanguageOptionVariablesBuilder {
  ...
   UpdateLanguageOptionVariablesBuilder code(String? t) {
   _code.value = t;
   return this;
  }
  UpdateLanguageOptionVariablesBuilder displayOrder(int t) {
   _displayOrder.value = t;
   return this;
  }
  UpdateLanguageOptionVariablesBuilder isActive(bool t) {
   _isActive.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateLanguageOption(
  languageOptionId: languageOptionId,
  name: name,
)
.code(code)
.displayOrder(displayOrder)
.isActive(isActive)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateLanguageOptionData, UpdateLanguageOptionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateLanguageOption(
  languageOptionId: languageOptionId,
  name: name,
);
UpdateLanguageOptionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String languageOptionId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.updateLanguageOption(
  languageOptionId: languageOptionId,
  name: name,
).ref();
ref.execute();
```


### CreateGradeLanguageRule
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
int grade = ...;
SchoolerpConnector.instance.createGradeLanguageRule(
  organizationId: organizationId,
  branchId: branchId,
  grade: grade,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateGradeLanguageRule, we created `CreateGradeLanguageRuleBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateGradeLanguageRuleVariablesBuilder {
  ...
   CreateGradeLanguageRuleVariablesBuilder studentChoiceEnabled(bool t) {
   _studentChoiceEnabled.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder firstLanguageRequired(bool t) {
   _firstLanguageRequired.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder secondLanguageRequired(bool t) {
   _secondLanguageRequired.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder thirdLanguageEnabled(bool t) {
   _thirdLanguageEnabled.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder thirdLanguageRequired(bool t) {
   _thirdLanguageRequired.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createGradeLanguageRule(
  organizationId: organizationId,
  branchId: branchId,
  grade: grade,
)
.studentChoiceEnabled(studentChoiceEnabled)
.firstLanguageRequired(firstLanguageRequired)
.secondLanguageRequired(secondLanguageRequired)
.thirdLanguageEnabled(thirdLanguageEnabled)
.thirdLanguageRequired(thirdLanguageRequired)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createGradeLanguageRule(
  organizationId: organizationId,
  branchId: branchId,
  grade: grade,
);
CreateGradeLanguageRuleData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
int grade = ...;

final ref = SchoolerpConnector.instance.createGradeLanguageRule(
  organizationId: organizationId,
  branchId: branchId,
  grade: grade,
).ref();
ref.execute();
```


### UpdateGradeLanguageRule
#### Required Arguments
```dart
String gradeLanguageRuleId = ...;
SchoolerpConnector.instance.updateGradeLanguageRule(
  gradeLanguageRuleId: gradeLanguageRuleId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateGradeLanguageRule, we created `UpdateGradeLanguageRuleBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateGradeLanguageRuleVariablesBuilder {
  ...
   UpdateGradeLanguageRuleVariablesBuilder studentChoiceEnabled(bool t) {
   _studentChoiceEnabled.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder firstLanguageRequired(bool t) {
   _firstLanguageRequired.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder secondLanguageRequired(bool t) {
   _secondLanguageRequired.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder thirdLanguageEnabled(bool t) {
   _thirdLanguageEnabled.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder thirdLanguageRequired(bool t) {
   _thirdLanguageRequired.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateGradeLanguageRule(
  gradeLanguageRuleId: gradeLanguageRuleId,
)
.studentChoiceEnabled(studentChoiceEnabled)
.firstLanguageRequired(firstLanguageRequired)
.secondLanguageRequired(secondLanguageRequired)
.thirdLanguageEnabled(thirdLanguageEnabled)
.thirdLanguageRequired(thirdLanguageRequired)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateGradeLanguageRule(
  gradeLanguageRuleId: gradeLanguageRuleId,
);
UpdateGradeLanguageRuleData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String gradeLanguageRuleId = ...;

final ref = SchoolerpConnector.instance.updateGradeLanguageRule(
  gradeLanguageRuleId: gradeLanguageRuleId,
).ref();
ref.execute();
```


### CreateGradeLanguageRuleOption
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String gradeLanguageRuleId = ...;
String languageOptionId = ...;
String languageSlot = ...;
SchoolerpConnector.instance.createGradeLanguageRuleOption(
  organizationId: organizationId,
  branchId: branchId,
  gradeLanguageRuleId: gradeLanguageRuleId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateGradeLanguageRuleOption, we created `CreateGradeLanguageRuleOptionBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateGradeLanguageRuleOptionVariablesBuilder {
  ...
   CreateGradeLanguageRuleOptionVariablesBuilder isDefault(bool t) {
   _isDefault.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createGradeLanguageRuleOption(
  organizationId: organizationId,
  branchId: branchId,
  gradeLanguageRuleId: gradeLanguageRuleId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
)
.isDefault(isDefault)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createGradeLanguageRuleOption(
  organizationId: organizationId,
  branchId: branchId,
  gradeLanguageRuleId: gradeLanguageRuleId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
);
CreateGradeLanguageRuleOptionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String gradeLanguageRuleId = ...;
String languageOptionId = ...;
String languageSlot = ...;

final ref = SchoolerpConnector.instance.createGradeLanguageRuleOption(
  organizationId: organizationId,
  branchId: branchId,
  gradeLanguageRuleId: gradeLanguageRuleId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
).ref();
ref.execute();
```


### DeleteGradeLanguageRuleOption
#### Required Arguments
```dart
String gradeLanguageRuleOptionId = ...;
SchoolerpConnector.instance.deleteGradeLanguageRuleOption(
  gradeLanguageRuleOptionId: gradeLanguageRuleOptionId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteGradeLanguageRuleOption(
  gradeLanguageRuleOptionId: gradeLanguageRuleOptionId,
);
DeleteGradeLanguageRuleOptionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String gradeLanguageRuleOptionId = ...;

final ref = SchoolerpConnector.instance.deleteGradeLanguageRuleOption(
  gradeLanguageRuleOptionId: gradeLanguageRuleOptionId,
).ref();
ref.execute();
```


### CreateTeacherSubject
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String teacherId = ...;
String classId = ...;
String classSubjectId = ...;
String subjectName = ...;
SchoolerpConnector.instance.createTeacherSubject(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  classId: classId,
  classSubjectId: classSubjectId,
  subjectName: subjectName,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateTeacherSubjectData, CreateTeacherSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createTeacherSubject(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  classId: classId,
  classSubjectId: classSubjectId,
  subjectName: subjectName,
);
CreateTeacherSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String teacherId = ...;
String classId = ...;
String classSubjectId = ...;
String subjectName = ...;

final ref = SchoolerpConnector.instance.createTeacherSubject(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  classId: classId,
  classSubjectId: classSubjectId,
  subjectName: subjectName,
).ref();
ref.execute();
```


### AssignTeacherSubject
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String teacherId = ...;
String subjectId = ...;
SchoolerpConnector.instance.assignTeacherSubject(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  subjectId: subjectId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<AssignTeacherSubjectData, AssignTeacherSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.assignTeacherSubject(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  subjectId: subjectId,
);
AssignTeacherSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String teacherId = ...;
String subjectId = ...;

final ref = SchoolerpConnector.instance.assignTeacherSubject(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  subjectId: subjectId,
).ref();
ref.execute();
```


### RemoveTeacherSubject
#### Required Arguments
```dart
String id = ...;
SchoolerpConnector.instance.removeTeacherSubject(
  id: id,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.removeTeacherSubject(
  id: id,
);
RemoveTeacherSubjectData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String id = ...;

final ref = SchoolerpConnector.instance.removeTeacherSubject(
  id: id,
).ref();
ref.execute();
```


### AssignTeacherClass
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String teacherId = ...;
String classId = ...;
SchoolerpConnector.instance.assignTeacherClass(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  classId: classId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<AssignTeacherClassData, AssignTeacherClassVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.assignTeacherClass(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  classId: classId,
);
AssignTeacherClassData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String teacherId = ...;
String classId = ...;

final ref = SchoolerpConnector.instance.assignTeacherClass(
  organizationId: organizationId,
  branchId: branchId,
  teacherId: teacherId,
  classId: classId,
).ref();
ref.execute();
```


### CreateFeeConfig
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
double amount = ...;
String frequency = ...;
SchoolerpConnector.instance.createFeeConfig(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  amount: amount,
  frequency: frequency,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateFeeConfigData, CreateFeeConfigVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeConfig(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  amount: amount,
  frequency: frequency,
);
CreateFeeConfigData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
double amount = ...;
String frequency = ...;

final ref = SchoolerpConnector.instance.createFeeConfig(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
  amount: amount,
  frequency: frequency,
).ref();
ref.execute();
```


### CreateFeeStructure
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;
SchoolerpConnector.instance.createFeeStructure(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateFeeStructure, we created `CreateFeeStructureBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateFeeStructureVariablesBuilder {
  ...
   CreateFeeStructureVariablesBuilder academicYearId(String? t) {
   _academicYearId.value = t;
   return this;
  }
  CreateFeeStructureVariablesBuilder isActive(bool t) {
   _isActive.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createFeeStructure(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
)
.academicYearId(academicYearId)
.isActive(isActive)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateFeeStructureData, CreateFeeStructureVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeStructure(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
);
CreateFeeStructureData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.createFeeStructure(
  organizationId: organizationId,
  branchId: branchId,
  name: name,
).ref();
ref.execute();
```


### CreateFeeComponent
#### Required Arguments
```dart
String feeStructureId = ...;
String name = ...;
String type = ...;
String frequency = ...;
SchoolerpConnector.instance.createFeeComponent(
  feeStructureId: feeStructureId,
  name: name,
  type: type,
  frequency: frequency,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateFeeComponentData, CreateFeeComponentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeComponent(
  feeStructureId: feeStructureId,
  name: name,
  type: type,
  frequency: frequency,
);
CreateFeeComponentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String feeStructureId = ...;
String name = ...;
String type = ...;
String frequency = ...;

final ref = SchoolerpConnector.instance.createFeeComponent(
  feeStructureId: feeStructureId,
  name: name,
  type: type,
  frequency: frequency,
).ref();
ref.execute();
```


### CreateFeeGradeMapping
#### Required Arguments
```dart
String feeStructureId = ...;
int gradeFrom = ...;
int gradeTo = ...;
double totalAmount = ...;
SchoolerpConnector.instance.createFeeGradeMapping(
  feeStructureId: feeStructureId,
  gradeFrom: gradeFrom,
  gradeTo: gradeTo,
  totalAmount: totalAmount,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeGradeMapping(
  feeStructureId: feeStructureId,
  gradeFrom: gradeFrom,
  gradeTo: gradeTo,
  totalAmount: totalAmount,
);
CreateFeeGradeMappingData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String feeStructureId = ...;
int gradeFrom = ...;
int gradeTo = ...;
double totalAmount = ...;

final ref = SchoolerpConnector.instance.createFeeGradeMapping(
  feeStructureId: feeStructureId,
  gradeFrom: gradeFrom,
  gradeTo: gradeTo,
  totalAmount: totalAmount,
).ref();
ref.execute();
```


### CreateFeeInstallment
#### Required Arguments
```dart
String feeStructureId = ...;
String name = ...;
double amount = ...;
DateTime dueDate = ...;
SchoolerpConnector.instance.createFeeInstallment(
  feeStructureId: feeStructureId,
  name: name,
  amount: amount,
  dueDate: dueDate,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateFeeInstallmentData, CreateFeeInstallmentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeInstallment(
  feeStructureId: feeStructureId,
  name: name,
  amount: amount,
  dueDate: dueDate,
);
CreateFeeInstallmentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String feeStructureId = ...;
String name = ...;
double amount = ...;
DateTime dueDate = ...;

final ref = SchoolerpConnector.instance.createFeeInstallment(
  feeStructureId: feeStructureId,
  name: name,
  amount: amount,
  dueDate: dueDate,
).ref();
ref.execute();
```


### CreateFeeDiscount
#### Required Arguments
```dart
String studentId = ...;
String feeStructureId = ...;
String discountType = ...;
double value = ...;
String reason = ...;
String appliesTo = ...;
SchoolerpConnector.instance.createFeeDiscount(
  studentId: studentId,
  feeStructureId: feeStructureId,
  discountType: discountType,
  value: value,
  reason: reason,
  appliesTo: appliesTo,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateFeeDiscount, we created `CreateFeeDiscountBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateFeeDiscountVariablesBuilder {
  ...
   CreateFeeDiscountVariablesBuilder feeComponentId(String? t) {
   _feeComponentId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createFeeDiscount(
  studentId: studentId,
  feeStructureId: feeStructureId,
  discountType: discountType,
  value: value,
  reason: reason,
  appliesTo: appliesTo,
)
.feeComponentId(feeComponentId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateFeeDiscountData, CreateFeeDiscountVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeDiscount(
  studentId: studentId,
  feeStructureId: feeStructureId,
  discountType: discountType,
  value: value,
  reason: reason,
  appliesTo: appliesTo,
);
CreateFeeDiscountData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String feeStructureId = ...;
String discountType = ...;
double value = ...;
String reason = ...;
String appliesTo = ...;

final ref = SchoolerpConnector.instance.createFeeDiscount(
  studentId: studentId,
  feeStructureId: feeStructureId,
  discountType: discountType,
  value: value,
  reason: reason,
  appliesTo: appliesTo,
).ref();
ref.execute();
```


### CreateStudentFeeAssignment
#### Required Arguments
```dart
String studentId = ...;
String feeStructureId = ...;
double totalAmount = ...;
DateTime assignedDate = ...;
SchoolerpConnector.instance.createStudentFeeAssignment(
  studentId: studentId,
  feeStructureId: feeStructureId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createStudentFeeAssignment(
  studentId: studentId,
  feeStructureId: feeStructureId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
);
CreateStudentFeeAssignmentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String feeStructureId = ...;
double totalAmount = ...;
DateTime assignedDate = ...;

final ref = SchoolerpConnector.instance.createStudentFeeAssignment(
  studentId: studentId,
  feeStructureId: feeStructureId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
).ref();
ref.execute();
```


### CreateBranchFeeSetting
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
SchoolerpConnector.instance.createBranchFeeSetting(
  organizationId: organizationId,
  branchId: branchId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateBranchFeeSetting, we created `CreateBranchFeeSettingBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateBranchFeeSettingVariablesBuilder {
  ...
   CreateBranchFeeSettingVariablesBuilder reminderOnlyMode(bool t) {
   _reminderOnlyMode.value = t;
   return this;
  }
  CreateBranchFeeSettingVariablesBuilder closeRequiresPaid(bool t) {
   _closeRequiresPaid.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createBranchFeeSetting(
  organizationId: organizationId,
  branchId: branchId,
)
.reminderOnlyMode(reminderOnlyMode)
.closeRequiresPaid(closeRequiresPaid)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createBranchFeeSetting(
  organizationId: organizationId,
  branchId: branchId,
);
CreateBranchFeeSettingData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;

final ref = SchoolerpConnector.instance.createBranchFeeSetting(
  organizationId: organizationId,
  branchId: branchId,
).ref();
ref.execute();
```


### UpdateBranchFeeSetting
#### Required Arguments
```dart
String branchFeeSettingId = ...;
SchoolerpConnector.instance.updateBranchFeeSetting(
  branchFeeSettingId: branchFeeSettingId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateBranchFeeSetting, we created `UpdateBranchFeeSettingBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateBranchFeeSettingVariablesBuilder {
  ...
   UpdateBranchFeeSettingVariablesBuilder reminderOnlyMode(bool t) {
   _reminderOnlyMode.value = t;
   return this;
  }
  UpdateBranchFeeSettingVariablesBuilder closeRequiresPaid(bool t) {
   _closeRequiresPaid.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateBranchFeeSetting(
  branchFeeSettingId: branchFeeSettingId,
)
.reminderOnlyMode(reminderOnlyMode)
.closeRequiresPaid(closeRequiresPaid)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateBranchFeeSetting(
  branchFeeSettingId: branchFeeSettingId,
);
UpdateBranchFeeSettingData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String branchFeeSettingId = ...;

final ref = SchoolerpConnector.instance.updateBranchFeeSetting(
  branchFeeSettingId: branchFeeSettingId,
).ref();
ref.execute();
```


### CreateNonAcademicFeeItem
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
double amount = ...;
DateTime dueDate = ...;
String category = ...;
SchoolerpConnector.instance.createNonAcademicFeeItem(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  amount: amount,
  dueDate: dueDate,
  category: category,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateNonAcademicFeeItem, we created `CreateNonAcademicFeeItemBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateNonAcademicFeeItemVariablesBuilder {
  ...
   CreateNonAcademicFeeItemVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createNonAcademicFeeItem(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  amount: amount,
  dueDate: dueDate,
  category: category,
)
.description(description)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createNonAcademicFeeItem(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  amount: amount,
  dueDate: dueDate,
  category: category,
);
CreateNonAcademicFeeItemData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
double amount = ...;
DateTime dueDate = ...;
String category = ...;

final ref = SchoolerpConnector.instance.createNonAcademicFeeItem(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  amount: amount,
  dueDate: dueDate,
  category: category,
).ref();
ref.execute();
```


### CreateNonAcademicFeeAssignment
#### Required Arguments
```dart
String studentId = ...;
String nonAcademicFeeItemId = ...;
double totalAmount = ...;
DateTime assignedDate = ...;
SchoolerpConnector.instance.createNonAcademicFeeAssignment(
  studentId: studentId,
  nonAcademicFeeItemId: nonAcademicFeeItemId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateNonAcademicFeeAssignment, we created `CreateNonAcademicFeeAssignmentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateNonAcademicFeeAssignmentVariablesBuilder {
  ...
   CreateNonAcademicFeeAssignmentVariablesBuilder status(String t) {
   _status.value = t;
   return this;
  }
  CreateNonAcademicFeeAssignmentVariablesBuilder statusNote(String? t) {
   _statusNote.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createNonAcademicFeeAssignment(
  studentId: studentId,
  nonAcademicFeeItemId: nonAcademicFeeItemId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
)
.status(status)
.statusNote(statusNote)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createNonAcademicFeeAssignment(
  studentId: studentId,
  nonAcademicFeeItemId: nonAcademicFeeItemId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
);
CreateNonAcademicFeeAssignmentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String nonAcademicFeeItemId = ...;
double totalAmount = ...;
DateTime assignedDate = ...;

final ref = SchoolerpConnector.instance.createNonAcademicFeeAssignment(
  studentId: studentId,
  nonAcademicFeeItemId: nonAcademicFeeItemId,
  totalAmount: totalAmount,
  assignedDate: assignedDate,
).ref();
ref.execute();
```


### UpdateNonAcademicFeeAssignmentStatus
#### Required Arguments
```dart
String nonAcademicFeeAssignmentId = ...;
String status = ...;
SchoolerpConnector.instance.updateNonAcademicFeeAssignmentStatus(
  nonAcademicFeeAssignmentId: nonAcademicFeeAssignmentId,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateNonAcademicFeeAssignmentStatus, we created `UpdateNonAcademicFeeAssignmentStatusBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateNonAcademicFeeAssignmentStatusVariablesBuilder {
  ...
   UpdateNonAcademicFeeAssignmentStatusVariablesBuilder paidDate(DateTime? t) {
   _paidDate.value = t;
   return this;
  }
  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder statusNote(String? t) {
   _statusNote.value = t;
   return this;
  }
  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder closedAt(Timestamp? t) {
   _closedAt.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateNonAcademicFeeAssignmentStatus(
  nonAcademicFeeAssignmentId: nonAcademicFeeAssignmentId,
  status: status,
)
.paidDate(paidDate)
.statusNote(statusNote)
.closedAt(closedAt)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateNonAcademicFeeAssignmentStatus(
  nonAcademicFeeAssignmentId: nonAcademicFeeAssignmentId,
  status: status,
);
UpdateNonAcademicFeeAssignmentStatusData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String nonAcademicFeeAssignmentId = ...;
String status = ...;

final ref = SchoolerpConnector.instance.updateNonAcademicFeeAssignmentStatus(
  nonAcademicFeeAssignmentId: nonAcademicFeeAssignmentId,
  status: status,
).ref();
ref.execute();
```


### RecordFeePayment
#### Required Arguments
```dart
String studentId = ...;
double amountPaid = ...;
DateTime paymentDate = ...;
String paymentMode = ...;
SchoolerpConnector.instance.recordFeePayment(
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
).execute();
```

#### Optional Arguments
We return a builder for each query. For RecordFeePayment, we created `RecordFeePaymentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class RecordFeePaymentVariablesBuilder {
  ...
   RecordFeePaymentVariablesBuilder reference(String? t) {
   _reference.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.recordFeePayment(
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
)
.reference(reference)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<RecordFeePaymentData, RecordFeePaymentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.recordFeePayment(
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
);
RecordFeePaymentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
double amountPaid = ...;
DateTime paymentDate = ...;
String paymentMode = ...;

final ref = SchoolerpConnector.instance.recordFeePayment(
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
).ref();
ref.execute();
```


### RecordFeePaymentWithReceipt
#### Required Arguments
```dart
String paymentId = ...;
String receiptId = ...;
String organizationId = ...;
String branchId = ...;
String studentId = ...;
double amountPaid = ...;
DateTime paymentDate = ...;
String paymentMode = ...;
String receiptNumber = ...;
String feeTitle = ...;
String feeCategory = ...;
double subtotalAmount = ...;
String issuedBy = ...;
double gatewayExpectedAmount = ...;
SchoolerpConnector.instance.recordFeePaymentWithReceipt(
  paymentId: paymentId,
  receiptId: receiptId,
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
  receiptNumber: receiptNumber,
  feeTitle: feeTitle,
  feeCategory: feeCategory,
  subtotalAmount: subtotalAmount,
  issuedBy: issuedBy,
  gatewayExpectedAmount: gatewayExpectedAmount,
).execute();
```

#### Optional Arguments
We return a builder for each query. For RecordFeePaymentWithReceipt, we created `RecordFeePaymentWithReceiptBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class RecordFeePaymentWithReceiptVariablesBuilder {
  ...
   RecordFeePaymentWithReceiptVariablesBuilder reference(String? t) {
   _reference.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder discountAmount(double t) {
   _discountAmount.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder balanceAfterPayment(double t) {
   _balanceAfterPayment.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder paymentReference(String? t) {
   _paymentReference.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder receiptMetadata(String? t) {
   _receiptMetadata.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayProvider(String t) {
   _gatewayProvider.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayOrderId(String? t) {
   _gatewayOrderId.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayPaymentId(String? t) {
   _gatewayPaymentId.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewaySignature(String? t) {
   _gatewaySignature.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayExternalReference(String? t) {
   _gatewayExternalReference.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayReceivedAmount(double? t) {
   _gatewayReceivedAmount.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayCurrency(String t) {
   _gatewayCurrency.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayStatus(String t) {
   _gatewayStatus.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayRawPayload(String? t) {
   _gatewayRawPayload.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.recordFeePaymentWithReceipt(
  paymentId: paymentId,
  receiptId: receiptId,
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
  receiptNumber: receiptNumber,
  feeTitle: feeTitle,
  feeCategory: feeCategory,
  subtotalAmount: subtotalAmount,
  issuedBy: issuedBy,
  gatewayExpectedAmount: gatewayExpectedAmount,
)
.reference(reference)
.discountAmount(discountAmount)
.balanceAfterPayment(balanceAfterPayment)
.paymentReference(paymentReference)
.receiptMetadata(receiptMetadata)
.gatewayProvider(gatewayProvider)
.gatewayOrderId(gatewayOrderId)
.gatewayPaymentId(gatewayPaymentId)
.gatewaySignature(gatewaySignature)
.gatewayExternalReference(gatewayExternalReference)
.gatewayReceivedAmount(gatewayReceivedAmount)
.gatewayCurrency(gatewayCurrency)
.gatewayStatus(gatewayStatus)
.gatewayRawPayload(gatewayRawPayload)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.recordFeePaymentWithReceipt(
  paymentId: paymentId,
  receiptId: receiptId,
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
  receiptNumber: receiptNumber,
  feeTitle: feeTitle,
  feeCategory: feeCategory,
  subtotalAmount: subtotalAmount,
  issuedBy: issuedBy,
  gatewayExpectedAmount: gatewayExpectedAmount,
);
RecordFeePaymentWithReceiptData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String paymentId = ...;
String receiptId = ...;
String organizationId = ...;
String branchId = ...;
String studentId = ...;
double amountPaid = ...;
DateTime paymentDate = ...;
String paymentMode = ...;
String receiptNumber = ...;
String feeTitle = ...;
String feeCategory = ...;
double subtotalAmount = ...;
String issuedBy = ...;
double gatewayExpectedAmount = ...;

final ref = SchoolerpConnector.instance.recordFeePaymentWithReceipt(
  paymentId: paymentId,
  receiptId: receiptId,
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  amountPaid: amountPaid,
  paymentDate: paymentDate,
  paymentMode: paymentMode,
  receiptNumber: receiptNumber,
  feeTitle: feeTitle,
  feeCategory: feeCategory,
  subtotalAmount: subtotalAmount,
  issuedBy: issuedBy,
  gatewayExpectedAmount: gatewayExpectedAmount,
).ref();
ref.execute();
```


### MarkFeeReceiptDownloaded
#### Required Arguments
```dart
String feeReceiptId = ...;
SchoolerpConnector.instance.markFeeReceiptDownloaded(
  feeReceiptId: feeReceiptId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.markFeeReceiptDownloaded(
  feeReceiptId: feeReceiptId,
);
MarkFeeReceiptDownloadedData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String feeReceiptId = ...;

final ref = SchoolerpConnector.instance.markFeeReceiptDownloaded(
  feeReceiptId: feeReceiptId,
).ref();
ref.execute();
```


### UpdatePaymentGatewayReconciliation
#### Required Arguments
```dart
String paymentGatewayReconciliationId = ...;
String status = ...;
SchoolerpConnector.instance.updatePaymentGatewayReconciliation(
  paymentGatewayReconciliationId: paymentGatewayReconciliationId,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdatePaymentGatewayReconciliation, we created `UpdatePaymentGatewayReconciliationBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdatePaymentGatewayReconciliationVariablesBuilder {
  ...
   UpdatePaymentGatewayReconciliationVariablesBuilder providerOrderId(String? t) {
   _providerOrderId.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder providerPaymentId(String? t) {
   _providerPaymentId.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder providerSignature(String? t) {
   _providerSignature.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder externalReference(String? t) {
   _externalReference.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder receivedAmount(double? t) {
   _receivedAmount.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder rawPayload(String? t) {
   _rawPayload.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder reconciledBy(String? t) {
   _reconciledBy.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder reconciledAt(Timestamp? t) {
   _reconciledAt.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updatePaymentGatewayReconciliation(
  paymentGatewayReconciliationId: paymentGatewayReconciliationId,
  status: status,
)
.providerOrderId(providerOrderId)
.providerPaymentId(providerPaymentId)
.providerSignature(providerSignature)
.externalReference(externalReference)
.receivedAmount(receivedAmount)
.rawPayload(rawPayload)
.reconciledBy(reconciledBy)
.reconciledAt(reconciledAt)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updatePaymentGatewayReconciliation(
  paymentGatewayReconciliationId: paymentGatewayReconciliationId,
  status: status,
);
UpdatePaymentGatewayReconciliationData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String paymentGatewayReconciliationId = ...;
String status = ...;

final ref = SchoolerpConnector.instance.updatePaymentGatewayReconciliation(
  paymentGatewayReconciliationId: paymentGatewayReconciliationId,
  status: status,
).ref();
ref.execute();
```


### CreateFeeReminder
#### Required Arguments
```dart
String studentId = ...;
String message = ...;
String status = ...;
SchoolerpConnector.instance.createFeeReminder(
  studentId: studentId,
  message: message,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateFeeReminder, we created `CreateFeeReminderBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateFeeReminderVariablesBuilder {
  ...
   CreateFeeReminderVariablesBuilder category(String t) {
   _category.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createFeeReminder(
  studentId: studentId,
  message: message,
  status: status,
)
.category(category)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateFeeReminderData, CreateFeeReminderVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeeReminder(
  studentId: studentId,
  message: message,
  status: status,
);
CreateFeeReminderData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String message = ...;
String status = ...;

final ref = SchoolerpConnector.instance.createFeeReminder(
  studentId: studentId,
  message: message,
  status: status,
).ref();
ref.execute();
```


### CreateEvent
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
DateTime eventDate = ...;
SchoolerpConnector.instance.createEvent(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateEvent, we created `CreateEventBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateEventVariablesBuilder {
  ...
   CreateEventVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createEvent(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
)
.description(description)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateEventData, CreateEventVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createEvent(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
);
CreateEventData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
DateTime eventDate = ...;

final ref = SchoolerpConnector.instance.createEvent(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
).ref();
ref.execute();
```


### UpdateEvent
#### Required Arguments
```dart
String eventId = ...;
String organizationId = ...;
String branchId = ...;
String title = ...;
DateTime eventDate = ...;
SchoolerpConnector.instance.updateEvent(
  eventId: eventId,
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateEvent, we created `UpdateEventBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateEventVariablesBuilder {
  ...
   UpdateEventVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateEvent(
  eventId: eventId,
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
)
.description(description)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateEventData, UpdateEventVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateEvent(
  eventId: eventId,
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
);
UpdateEventData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String eventId = ...;
String organizationId = ...;
String branchId = ...;
String title = ...;
DateTime eventDate = ...;

final ref = SchoolerpConnector.instance.updateEvent(
  eventId: eventId,
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  eventDate: eventDate,
).ref();
ref.execute();
```


### CreateStudent
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String name = ...;
SchoolerpConnector.instance.createStudent(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  name: name,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateStudent, we created `CreateStudentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateStudentVariablesBuilder {
  ...
   CreateStudentVariablesBuilder parentId(String? t) {
   _parentId.value = t;
   return this;
  }
  CreateStudentVariablesBuilder dob(DateTime? t) {
   _dob.value = t;
   return this;
  }
  CreateStudentVariablesBuilder gender(String t) {
   _gender.value = t;
   return this;
  }
  CreateStudentVariablesBuilder category(String? t) {
   _category.value = t;
   return this;
  }
  CreateStudentVariablesBuilder admissionNumber(String t) {
   _admissionNumber.value = t;
   return this;
  }
  CreateStudentVariablesBuilder fatherName(String t) {
   _fatherName.value = t;
   return this;
  }
  CreateStudentVariablesBuilder motherName(String t) {
   _motherName.value = t;
   return this;
  }
  CreateStudentVariablesBuilder parentPhone(String t) {
   _parentPhone.value = t;
   return this;
  }
  CreateStudentVariablesBuilder parentEmail(String? t) {
   _parentEmail.value = t;
   return this;
  }
  CreateStudentVariablesBuilder aadhaarNumber(String? t) {
   _aadhaarNumber.value = t;
   return this;
  }
  CreateStudentVariablesBuilder religion(String? t) {
   _religion.value = t;
   return this;
  }
  CreateStudentVariablesBuilder transferCertificateId(String? t) {
   _transferCertificateId.value = t;
   return this;
  }
  CreateStudentVariablesBuilder previousSchool(String? t) {
   _previousSchool.value = t;
   return this;
  }
  CreateStudentVariablesBuilder parentHighestQualification(String t) {
   _parentHighestQualification.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createStudent(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  name: name,
)
.parentId(parentId)
.dob(dob)
.gender(gender)
.category(category)
.admissionNumber(admissionNumber)
.fatherName(fatherName)
.motherName(motherName)
.parentPhone(parentPhone)
.parentEmail(parentEmail)
.aadhaarNumber(aadhaarNumber)
.religion(religion)
.transferCertificateId(transferCertificateId)
.previousSchool(previousSchool)
.parentHighestQualification(parentHighestQualification)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateStudentData, CreateStudentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createStudent(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  name: name,
);
CreateStudentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.createStudent(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  name: name,
).ref();
ref.execute();
```


### UpdateStudent
#### Required Arguments
```dart
String studentId = ...;
String classId = ...;
String name = ...;
SchoolerpConnector.instance.updateStudent(
  studentId: studentId,
  classId: classId,
  name: name,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateStudent, we created `UpdateStudentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateStudentVariablesBuilder {
  ...
   UpdateStudentVariablesBuilder parentId(String? t) {
   _parentId.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder dob(DateTime? t) {
   _dob.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder gender(String t) {
   _gender.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder category(String? t) {
   _category.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder admissionNumber(String t) {
   _admissionNumber.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder fatherName(String t) {
   _fatherName.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder motherName(String t) {
   _motherName.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder parentPhone(String t) {
   _parentPhone.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder parentEmail(String? t) {
   _parentEmail.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder aadhaarNumber(String? t) {
   _aadhaarNumber.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder religion(String? t) {
   _religion.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder transferCertificateId(String? t) {
   _transferCertificateId.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder previousSchool(String? t) {
   _previousSchool.value = t;
   return this;
  }
  UpdateStudentVariablesBuilder parentHighestQualification(String t) {
   _parentHighestQualification.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateStudent(
  studentId: studentId,
  classId: classId,
  name: name,
)
.parentId(parentId)
.dob(dob)
.gender(gender)
.category(category)
.admissionNumber(admissionNumber)
.fatherName(fatherName)
.motherName(motherName)
.parentPhone(parentPhone)
.parentEmail(parentEmail)
.aadhaarNumber(aadhaarNumber)
.religion(religion)
.transferCertificateId(transferCertificateId)
.previousSchool(previousSchool)
.parentHighestQualification(parentHighestQualification)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateStudentData, UpdateStudentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateStudent(
  studentId: studentId,
  classId: classId,
  name: name,
);
UpdateStudentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String classId = ...;
String name = ...;

final ref = SchoolerpConnector.instance.updateStudent(
  studentId: studentId,
  classId: classId,
  name: name,
).ref();
ref.execute();
```


### CreateStudentLanguageSelection
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String languageOptionId = ...;
String languageSlot = ...;
SchoolerpConnector.instance.createStudentLanguageSelection(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateStudentLanguageSelection, we created `CreateStudentLanguageSelectionBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateStudentLanguageSelectionVariablesBuilder {
  ...
   CreateStudentLanguageSelectionVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createStudentLanguageSelection(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
)
.classSubjectId(classSubjectId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createStudentLanguageSelection(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
);
CreateStudentLanguageSelectionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String languageOptionId = ...;
String languageSlot = ...;

final ref = SchoolerpConnector.instance.createStudentLanguageSelection(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  languageOptionId: languageOptionId,
  languageSlot: languageSlot,
).ref();
ref.execute();
```


### UpdateStudentLanguageSelection
#### Required Arguments
```dart
String studentLanguageSelectionId = ...;
String languageOptionId = ...;
SchoolerpConnector.instance.updateStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
  languageOptionId: languageOptionId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateStudentLanguageSelection, we created `UpdateStudentLanguageSelectionBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateStudentLanguageSelectionVariablesBuilder {
  ...
   UpdateStudentLanguageSelectionVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
  languageOptionId: languageOptionId,
)
.classSubjectId(classSubjectId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
  languageOptionId: languageOptionId,
);
UpdateStudentLanguageSelectionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentLanguageSelectionId = ...;
String languageOptionId = ...;

final ref = SchoolerpConnector.instance.updateStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
  languageOptionId: languageOptionId,
).ref();
ref.execute();
```


### DeleteStudentLanguageSelection
#### Required Arguments
```dart
String studentLanguageSelectionId = ...;
SchoolerpConnector.instance.deleteStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
);
DeleteStudentLanguageSelectionData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentLanguageSelectionId = ...;

final ref = SchoolerpConnector.instance.deleteStudentLanguageSelection(
  studentLanguageSelectionId: studentLanguageSelectionId,
).ref();
ref.execute();
```


### PromoteStudent
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String sourceClassId = ...;
String targetClassId = ...;
String targetAcademicYearId = ...;
DateTime actionDate = ...;
String createdBy = ...;
SchoolerpConnector.instance.promoteStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  targetClassId: targetClassId,
  targetAcademicYearId: targetAcademicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For PromoteStudent, we created `PromoteStudentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class PromoteStudentVariablesBuilder {
  ...
   PromoteStudentVariablesBuilder notes(String? t) {
   _notes.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.promoteStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  targetClassId: targetClassId,
  targetAcademicYearId: targetAcademicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
)
.notes(notes)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<PromoteStudentData, PromoteStudentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.promoteStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  targetClassId: targetClassId,
  targetAcademicYearId: targetAcademicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
);
PromoteStudentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String sourceClassId = ...;
String targetClassId = ...;
String targetAcademicYearId = ...;
DateTime actionDate = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.promoteStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  targetClassId: targetClassId,
  targetAcademicYearId: targetAcademicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
).ref();
ref.execute();
```


### TransferStudent
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String sourceClassId = ...;
String academicYearId = ...;
DateTime actionDate = ...;
String createdBy = ...;
SchoolerpConnector.instance.transferStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For TransferStudent, we created `TransferStudentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class TransferStudentVariablesBuilder {
  ...
   TransferStudentVariablesBuilder notes(String? t) {
   _notes.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.transferStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
)
.notes(notes)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<TransferStudentData, TransferStudentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.transferStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
);
TransferStudentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String sourceClassId = ...;
String academicYearId = ...;
DateTime actionDate = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.transferStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
).ref();
ref.execute();
```


### PassoutStudent
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String sourceClassId = ...;
String academicYearId = ...;
DateTime actionDate = ...;
String createdBy = ...;
SchoolerpConnector.instance.passoutStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For PassoutStudent, we created `PassoutStudentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class PassoutStudentVariablesBuilder {
  ...
   PassoutStudentVariablesBuilder notes(String? t) {
   _notes.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.passoutStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
)
.notes(notes)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<PassoutStudentData, PassoutStudentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.passoutStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
);
PassoutStudentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String sourceClassId = ...;
String academicYearId = ...;
DateTime actionDate = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.passoutStudent(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  sourceClassId: sourceClassId,
  academicYearId: academicYearId,
  actionDate: actionDate,
  createdBy: createdBy,
).ref();
ref.execute();
```


### AddHoliday
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
DateTime date = ...;
SchoolerpConnector.instance.addHoliday(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  date: date,
).execute();
```

#### Optional Arguments
We return a builder for each query. For AddHoliday, we created `AddHolidayBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class AddHolidayVariablesBuilder {
  ...
   AddHolidayVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.addHoliday(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  date: date,
)
.description(description)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<AddHolidayData, AddHolidayVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.addHoliday(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  date: date,
);
AddHolidayData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
DateTime date = ...;

final ref = SchoolerpConnector.instance.addHoliday(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  date: date,
).ref();
ref.execute();
```


### DeleteTimetableEntry
#### Required Arguments
```dart
String timetableEntryId = ...;
SchoolerpConnector.instance.deleteTimetableEntry(
  timetableEntryId: timetableEntryId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteTimetableEntryData, DeleteTimetableEntryVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteTimetableEntry(
  timetableEntryId: timetableEntryId,
);
DeleteTimetableEntryData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String timetableEntryId = ...;

final ref = SchoolerpConnector.instance.deleteTimetableEntry(
  timetableEntryId: timetableEntryId,
).ref();
ref.execute();
```


### CreateTimetableEntry
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
int dayOfWeek = ...;
int periodNumber = ...;
String subject = ...;
String teacherId = ...;
SchoolerpConnector.instance.createTimetableEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateTimetableEntry, we created `CreateTimetableEntryBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateTimetableEntryVariablesBuilder {
  ...
   CreateTimetableEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateTimetableEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateTimetableEntryVariablesBuilder topic(String? t) {
   _topic.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createTimetableEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.topic(topic)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateTimetableEntryData, CreateTimetableEntryVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createTimetableEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
);
CreateTimetableEntryData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
int dayOfWeek = ...;
int periodNumber = ...;
String subject = ...;
String teacherId = ...;

final ref = SchoolerpConnector.instance.createTimetableEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
).ref();
ref.execute();
```


### UpdateTimetableEntry
#### Required Arguments
```dart
String timetableEntryId = ...;
String classId = ...;
int dayOfWeek = ...;
int periodNumber = ...;
String subject = ...;
String teacherId = ...;
SchoolerpConnector.instance.updateTimetableEntry(
  timetableEntryId: timetableEntryId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateTimetableEntry, we created `UpdateTimetableEntryBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateTimetableEntryVariablesBuilder {
  ...
   UpdateTimetableEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateTimetableEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateTimetableEntryVariablesBuilder topic(String? t) {
   _topic.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateTimetableEntry(
  timetableEntryId: timetableEntryId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.topic(topic)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateTimetableEntryData, UpdateTimetableEntryVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateTimetableEntry(
  timetableEntryId: timetableEntryId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
);
UpdateTimetableEntryData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String timetableEntryId = ...;
String classId = ...;
int dayOfWeek = ...;
int periodNumber = ...;
String subject = ...;
String teacherId = ...;

final ref = SchoolerpConnector.instance.updateTimetableEntry(
  timetableEntryId: timetableEntryId,
  classId: classId,
  dayOfWeek: dayOfWeek,
  periodNumber: periodNumber,
  subject: subject,
  teacherId: teacherId,
).ref();
ref.execute();
```


### CreateStaffRecord
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String designation = ...;
bool isClassTeacher = ...;
SchoolerpConnector.instance.createStaffRecord(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  designation: designation,
  isClassTeacher: isClassTeacher,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateStaffRecordData, CreateStaffRecordVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createStaffRecord(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  designation: designation,
  isClassTeacher: isClassTeacher,
);
CreateStaffRecordData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String designation = ...;
bool isClassTeacher = ...;

final ref = SchoolerpConnector.instance.createStaffRecord(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  designation: designation,
  isClassTeacher: isClassTeacher,
).ref();
ref.execute();
```


### UpdateUser
#### Required Arguments
```dart
String userId = ...;
String name = ...;
String role = ...;
SchoolerpConnector.instance.updateUser(
  userId: userId,
  name: name,
  role: role,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateUser, we created `UpdateUserBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateUserVariablesBuilder {
  ...
   UpdateUserVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateUser(
  userId: userId,
  name: name,
  role: role,
)
.phone(phone)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateUserData, UpdateUserVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateUser(
  userId: userId,
  name: name,
  role: role,
);
UpdateUserData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String userId = ...;
String name = ...;
String role = ...;

final ref = SchoolerpConnector.instance.updateUser(
  userId: userId,
  name: name,
  role: role,
).ref();
ref.execute();
```


### UpdateUserPasswordSetupState
#### Required Arguments
```dart
String userId = ...;
bool requiresPasswordSetup = ...;
SchoolerpConnector.instance.updateUserPasswordSetupState(
  userId: userId,
  requiresPasswordSetup: requiresPasswordSetup,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateUserPasswordSetupState(
  userId: userId,
  requiresPasswordSetup: requiresPasswordSetup,
);
UpdateUserPasswordSetupStateData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String userId = ...;
bool requiresPasswordSetup = ...;

final ref = SchoolerpConnector.instance.updateUserPasswordSetupState(
  userId: userId,
  requiresPasswordSetup: requiresPasswordSetup,
).ref();
ref.execute();
```


### UpdateStaffRecord
#### Required Arguments
```dart
String staffId = ...;
String designation = ...;
bool isClassTeacher = ...;
SchoolerpConnector.instance.updateStaffRecord(
  staffId: staffId,
  designation: designation,
  isClassTeacher: isClassTeacher,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<UpdateStaffRecordData, UpdateStaffRecordVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateStaffRecord(
  staffId: staffId,
  designation: designation,
  isClassTeacher: isClassTeacher,
);
UpdateStaffRecordData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String staffId = ...;
String designation = ...;
bool isClassTeacher = ...;

final ref = SchoolerpConnector.instance.updateStaffRecord(
  staffId: staffId,
  designation: designation,
  isClassTeacher: isClassTeacher,
).ref();
ref.execute();
```


### DeactivateUser
#### Required Arguments
```dart
String userId = ...;
SchoolerpConnector.instance.deactivateUser(
  userId: userId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeactivateUserData, DeactivateUserVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deactivateUser(
  userId: userId,
);
DeactivateUserData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String userId = ...;

final ref = SchoolerpConnector.instance.deactivateUser(
  userId: userId,
).ref();
ref.execute();
```


### RecordAttendance
#### Required Arguments
```dart
String studentId = ...;
String classId = ...;
DateTime date = ...;
String status = ...;
SchoolerpConnector.instance.recordAttendance(
  studentId: studentId,
  classId: classId,
  date: date,
  status: status,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<RecordAttendanceData, RecordAttendanceVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.recordAttendance(
  studentId: studentId,
  classId: classId,
  date: date,
  status: status,
);
RecordAttendanceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String classId = ...;
DateTime date = ...;
String status = ...;

final ref = SchoolerpConnector.instance.recordAttendance(
  studentId: studentId,
  classId: classId,
  date: date,
  status: status,
).ref();
ref.execute();
```


### UpdateAttendance
#### Required Arguments
```dart
String id = ...;
String status = ...;
SchoolerpConnector.instance.updateAttendance(
  id: id,
  status: status,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<UpdateAttendanceData, UpdateAttendanceVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateAttendance(
  id: id,
  status: status,
);
UpdateAttendanceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String id = ...;
String status = ...;

final ref = SchoolerpConnector.instance.updateAttendance(
  id: id,
  status: status,
).ref();
ref.execute();
```


### CreateAssignment
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String title = ...;
String createdBy = ...;
SchoolerpConnector.instance.createAssignment(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateAssignment, we created `CreateAssignmentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateAssignmentVariablesBuilder {
  ...
   CreateAssignmentVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder fileUrl(String? t) {
   _fileUrl.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder dueDate(DateTime? t) {
   _dueDate.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createAssignment(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  createdBy: createdBy,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.description(description)
.fileUrl(fileUrl)
.dueDate(dueDate)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateAssignmentData, CreateAssignmentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createAssignment(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  createdBy: createdBy,
);
CreateAssignmentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String title = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createAssignment(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateAssignment
#### Required Arguments
```dart
String assignmentId = ...;
String title = ...;
SchoolerpConnector.instance.updateAssignment(
  assignmentId: assignmentId,
  title: title,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateAssignment, we created `UpdateAssignmentBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateAssignmentVariablesBuilder {
  ...
   UpdateAssignmentVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder fileUrl(String? t) {
   _fileUrl.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder dueDate(DateTime? t) {
   _dueDate.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateAssignment(
  assignmentId: assignmentId,
  title: title,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.description(description)
.fileUrl(fileUrl)
.dueDate(dueDate)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateAssignmentData, UpdateAssignmentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateAssignment(
  assignmentId: assignmentId,
  title: title,
);
UpdateAssignmentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String assignmentId = ...;
String title = ...;

final ref = SchoolerpConnector.instance.updateAssignment(
  assignmentId: assignmentId,
  title: title,
).ref();
ref.execute();
```


### DeleteAssignment
#### Required Arguments
```dart
String assignmentId = ...;
SchoolerpConnector.instance.deleteAssignment(
  assignmentId: assignmentId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteAssignmentData, DeleteAssignmentVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteAssignment(
  assignmentId: assignmentId,
);
DeleteAssignmentData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String assignmentId = ...;

final ref = SchoolerpConnector.instance.deleteAssignment(
  assignmentId: assignmentId,
).ref();
ref.execute();
```


### CreateMaterial
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String title = ...;
String fileUrl = ...;
String createdBy = ...;
SchoolerpConnector.instance.createMaterial(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  fileUrl: fileUrl,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateMaterial, we created `CreateMaterialBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateMaterialVariablesBuilder {
  ...
   CreateMaterialVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateMaterialVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateMaterialVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createMaterial(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  fileUrl: fileUrl,
  createdBy: createdBy,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.description(description)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateMaterialData, CreateMaterialVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createMaterial(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  fileUrl: fileUrl,
  createdBy: createdBy,
);
CreateMaterialData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String title = ...;
String fileUrl = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createMaterial(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  title: title,
  fileUrl: fileUrl,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateMaterial
#### Required Arguments
```dart
String materialId = ...;
String title = ...;
String fileUrl = ...;
SchoolerpConnector.instance.updateMaterial(
  materialId: materialId,
  title: title,
  fileUrl: fileUrl,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateMaterial, we created `UpdateMaterialBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateMaterialVariablesBuilder {
  ...
   UpdateMaterialVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateMaterialVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateMaterialVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateMaterial(
  materialId: materialId,
  title: title,
  fileUrl: fileUrl,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.description(description)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateMaterialData, UpdateMaterialVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateMaterial(
  materialId: materialId,
  title: title,
  fileUrl: fileUrl,
);
UpdateMaterialData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String materialId = ...;
String title = ...;
String fileUrl = ...;

final ref = SchoolerpConnector.instance.updateMaterial(
  materialId: materialId,
  title: title,
  fileUrl: fileUrl,
).ref();
ref.execute();
```


### DeleteMaterial
#### Required Arguments
```dart
String materialId = ...;
SchoolerpConnector.instance.deleteMaterial(
  materialId: materialId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteMaterialData, DeleteMaterialVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteMaterial(
  materialId: materialId,
);
DeleteMaterialData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String materialId = ...;

final ref = SchoolerpConnector.instance.deleteMaterial(
  materialId: materialId,
).ref();
ref.execute();
```


### EnterMark
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String studentId = ...;
String subject = ...;
String examType = ...;
double marks = ...;
String createdBy = ...;
SchoolerpConnector.instance.enterMark(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  studentId: studentId,
  subject: subject,
  examType: examType,
  marks: marks,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For EnterMark, we created `EnterMarkBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class EnterMarkVariablesBuilder {
  ...
   EnterMarkVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  EnterMarkVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  EnterMarkVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.enterMark(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  studentId: studentId,
  subject: subject,
  examType: examType,
  marks: marks,
  createdBy: createdBy,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.maxMarks(maxMarks)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<EnterMarkData, EnterMarkVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.enterMark(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  studentId: studentId,
  subject: subject,
  examType: examType,
  marks: marks,
  createdBy: createdBy,
);
EnterMarkData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
String studentId = ...;
String subject = ...;
String examType = ...;
double marks = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.enterMark(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  studentId: studentId,
  subject: subject,
  examType: examType,
  marks: marks,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateMark
#### Required Arguments
```dart
String markId = ...;
String subject = ...;
String examType = ...;
double marks = ...;
SchoolerpConnector.instance.updateMark(
  markId: markId,
  subject: subject,
  examType: examType,
  marks: marks,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateMark, we created `UpdateMarkBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateMarkVariablesBuilder {
  ...
   UpdateMarkVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateMarkVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateMarkVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateMark(
  markId: markId,
  subject: subject,
  examType: examType,
  marks: marks,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.maxMarks(maxMarks)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateMarkData, UpdateMarkVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateMark(
  markId: markId,
  subject: subject,
  examType: examType,
  marks: marks,
);
UpdateMarkData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String markId = ...;
String subject = ...;
String examType = ...;
double marks = ...;

final ref = SchoolerpConnector.instance.updateMark(
  markId: markId,
  subject: subject,
  examType: examType,
  marks: marks,
).ref();
ref.execute();
```


### DeleteMark
#### Required Arguments
```dart
String markId = ...;
SchoolerpConnector.instance.deleteMark(
  markId: markId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteMarkData, DeleteMarkVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteMark(
  markId: markId,
);
DeleteMarkData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String markId = ...;

final ref = SchoolerpConnector.instance.deleteMark(
  markId: markId,
).ref();
ref.execute();
```


### CreateExamSchedule
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
String classId = ...;
String subject = ...;
String examType = ...;
String examLabel = ...;
DateTime examDate = ...;
String startTime = ...;
String endTime = ...;
String createdBy = ...;
SchoolerpConnector.instance.createExamSchedule(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  classId: classId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateExamSchedule, we created `CreateExamScheduleBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateExamScheduleVariablesBuilder {
  ...
   CreateExamScheduleVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder syllabus(String? t) {
   _syllabus.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder instructions(String? t) {
   _instructions.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createExamSchedule(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  classId: classId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  createdBy: createdBy,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.maxMarks(maxMarks)
.syllabus(syllabus)
.instructions(instructions)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateExamScheduleData, CreateExamScheduleVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createExamSchedule(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  classId: classId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  createdBy: createdBy,
);
CreateExamScheduleData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
String classId = ...;
String subject = ...;
String examType = ...;
String examLabel = ...;
DateTime examDate = ...;
String startTime = ...;
String endTime = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createExamSchedule(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  classId: classId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateExamSchedule
#### Required Arguments
```dart
String examScheduleId = ...;
String subject = ...;
String examType = ...;
String examLabel = ...;
DateTime examDate = ...;
String startTime = ...;
String endTime = ...;
String updatedBy = ...;
SchoolerpConnector.instance.updateExamSchedule(
  examScheduleId: examScheduleId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  updatedBy: updatedBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateExamSchedule, we created `UpdateExamScheduleBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateExamScheduleVariablesBuilder {
  ...
   UpdateExamScheduleVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder syllabus(String? t) {
   _syllabus.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder instructions(String? t) {
   _instructions.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateExamSchedule(
  examScheduleId: examScheduleId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  updatedBy: updatedBy,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.maxMarks(maxMarks)
.syllabus(syllabus)
.instructions(instructions)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateExamScheduleData, UpdateExamScheduleVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateExamSchedule(
  examScheduleId: examScheduleId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  updatedBy: updatedBy,
);
UpdateExamScheduleData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String examScheduleId = ...;
String subject = ...;
String examType = ...;
String examLabel = ...;
DateTime examDate = ...;
String startTime = ...;
String endTime = ...;
String updatedBy = ...;

final ref = SchoolerpConnector.instance.updateExamSchedule(
  examScheduleId: examScheduleId,
  subject: subject,
  examType: examType,
  examLabel: examLabel,
  examDate: examDate,
  startTime: startTime,
  endTime: endTime,
  updatedBy: updatedBy,
).ref();
ref.execute();
```


### DeleteExamSchedule
#### Required Arguments
```dart
String examScheduleId = ...;
SchoolerpConnector.instance.deleteExamSchedule(
  examScheduleId: examScheduleId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteExamScheduleData, DeleteExamScheduleVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteExamSchedule(
  examScheduleId: examScheduleId,
);
DeleteExamScheduleData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String examScheduleId = ...;

final ref = SchoolerpConnector.instance.deleteExamSchedule(
  examScheduleId: examScheduleId,
).ref();
ref.execute();
```


### CreateClassWindowEntry
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
DateTime date = ...;
int periodNumber = ...;
String subject = ...;
String description = ...;
String createdBy = ...;
SchoolerpConnector.instance.createClassWindowEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  subject: subject,
  description: description,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateClassWindowEntry, we created `CreateClassWindowEntryBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateClassWindowEntryVariablesBuilder {
  ...
   CreateClassWindowEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateClassWindowEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createClassWindowEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  subject: subject,
  description: description,
  createdBy: createdBy,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateClassWindowEntryData, CreateClassWindowEntryVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createClassWindowEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  subject: subject,
  description: description,
  createdBy: createdBy,
);
CreateClassWindowEntryData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String classId = ...;
DateTime date = ...;
int periodNumber = ...;
String subject = ...;
String description = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createClassWindowEntry(
  organizationId: organizationId,
  branchId: branchId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  subject: subject,
  description: description,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateClassWindowEntry
#### Required Arguments
```dart
String classWindowEntryId = ...;
String subject = ...;
String description = ...;
SchoolerpConnector.instance.updateClassWindowEntry(
  classWindowEntryId: classWindowEntryId,
  subject: subject,
  description: description,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateClassWindowEntry, we created `UpdateClassWindowEntryBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateClassWindowEntryVariablesBuilder {
  ...
   UpdateClassWindowEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateClassWindowEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateClassWindowEntry(
  classWindowEntryId: classWindowEntryId,
  subject: subject,
  description: description,
)
.classSubjectId(classSubjectId)
.subjectId(subjectId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateClassWindowEntry(
  classWindowEntryId: classWindowEntryId,
  subject: subject,
  description: description,
);
UpdateClassWindowEntryData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String classWindowEntryId = ...;
String subject = ...;
String description = ...;

final ref = SchoolerpConnector.instance.updateClassWindowEntry(
  classWindowEntryId: classWindowEntryId,
  subject: subject,
  description: description,
).ref();
ref.execute();
```


### CreateMemo
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
String message = ...;
String createdBy = ...;
SchoolerpConnector.instance.createMemo(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateMemo, we created `CreateMemoBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateMemoVariablesBuilder {
  ...
   CreateMemoVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createMemo(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
)
.classId(classId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateMemoData, CreateMemoVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createMemo(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
);
CreateMemoData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
String message = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createMemo(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateMemo
#### Required Arguments
```dart
String memoId = ...;
String title = ...;
String message = ...;
SchoolerpConnector.instance.updateMemo(
  memoId: memoId,
  title: title,
  message: message,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateMemo, we created `UpdateMemoBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateMemoVariablesBuilder {
  ...
   UpdateMemoVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateMemo(
  memoId: memoId,
  title: title,
  message: message,
)
.classId(classId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateMemoData, UpdateMemoVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateMemo(
  memoId: memoId,
  title: title,
  message: message,
);
UpdateMemoData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String memoId = ...;
String title = ...;
String message = ...;

final ref = SchoolerpConnector.instance.updateMemo(
  memoId: memoId,
  title: title,
  message: message,
).ref();
ref.execute();
```


### DeleteMemo
#### Required Arguments
```dart
String memoId = ...;
SchoolerpConnector.instance.deleteMemo(
  memoId: memoId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteMemoData, DeleteMemoVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteMemo(
  memoId: memoId,
);
DeleteMemoData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String memoId = ...;

final ref = SchoolerpConnector.instance.deleteMemo(
  memoId: memoId,
).ref();
ref.execute();
```


### CreateActivity
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
String message = ...;
String createdBy = ...;
SchoolerpConnector.instance.createActivity(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateActivity, we created `CreateActivityBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateActivityVariablesBuilder {
  ...
   CreateActivityVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateActivityVariablesBuilder activityDate(DateTime? t) {
   _activityDate.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createActivity(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
)
.classId(classId)
.activityDate(activityDate)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateActivityData, CreateActivityVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createActivity(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
);
CreateActivityData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
String message = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createActivity(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateActivity
#### Required Arguments
```dart
String activityId = ...;
String title = ...;
String message = ...;
SchoolerpConnector.instance.updateActivity(
  activityId: activityId,
  title: title,
  message: message,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateActivity, we created `UpdateActivityBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateActivityVariablesBuilder {
  ...
   UpdateActivityVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  UpdateActivityVariablesBuilder activityDate(DateTime? t) {
   _activityDate.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateActivity(
  activityId: activityId,
  title: title,
  message: message,
)
.classId(classId)
.activityDate(activityDate)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateActivityData, UpdateActivityVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateActivity(
  activityId: activityId,
  title: title,
  message: message,
);
UpdateActivityData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String activityId = ...;
String title = ...;
String message = ...;

final ref = SchoolerpConnector.instance.updateActivity(
  activityId: activityId,
  title: title,
  message: message,
).ref();
ref.execute();
```


### DeleteActivity
#### Required Arguments
```dart
String activityId = ...;
SchoolerpConnector.instance.deleteActivity(
  activityId: activityId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteActivityData, DeleteActivityVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteActivity(
  activityId: activityId,
);
DeleteActivityData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String activityId = ...;

final ref = SchoolerpConnector.instance.deleteActivity(
  activityId: activityId,
).ref();
ref.execute();
```


### CreateFeed
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
String message = ...;
String createdBy = ...;
SchoolerpConnector.instance.createFeed(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateFeed, we created `CreateFeedBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateFeedVariablesBuilder {
  ...
   CreateFeedVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateFeedVariablesBuilder externalUrl(String? t) {
   _externalUrl.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createFeed(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
)
.classId(classId)
.externalUrl(externalUrl)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateFeedData, CreateFeedVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createFeed(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
);
CreateFeedData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String title = ...;
String message = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createFeed(
  organizationId: organizationId,
  branchId: branchId,
  title: title,
  message: message,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateFeed
#### Required Arguments
```dart
String feedId = ...;
String title = ...;
String message = ...;
SchoolerpConnector.instance.updateFeed(
  feedId: feedId,
  title: title,
  message: message,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateFeed, we created `UpdateFeedBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateFeedVariablesBuilder {
  ...
   UpdateFeedVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  UpdateFeedVariablesBuilder externalUrl(String? t) {
   _externalUrl.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateFeed(
  feedId: feedId,
  title: title,
  message: message,
)
.classId(classId)
.externalUrl(externalUrl)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateFeedData, UpdateFeedVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateFeed(
  feedId: feedId,
  title: title,
  message: message,
);
UpdateFeedData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String feedId = ...;
String title = ...;
String message = ...;

final ref = SchoolerpConnector.instance.updateFeed(
  feedId: feedId,
  title: title,
  message: message,
).ref();
ref.execute();
```


### DeleteFeed
#### Required Arguments
```dart
String feedId = ...;
SchoolerpConnector.instance.deleteFeed(
  feedId: feedId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<DeleteFeedData, DeleteFeedVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.deleteFeed(
  feedId: feedId,
);
DeleteFeedData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String feedId = ...;

final ref = SchoolerpConnector.instance.deleteFeed(
  feedId: feedId,
).ref();
ref.execute();
```


### RegisterDeviceToken
#### Required Arguments
```dart
String userId = ...;
String token = ...;
SchoolerpConnector.instance.registerDeviceToken(
  userId: userId,
  token: token,
).execute();
```

#### Optional Arguments
We return a builder for each query. For RegisterDeviceToken, we created `RegisterDeviceTokenBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class RegisterDeviceTokenVariablesBuilder {
  ...
   RegisterDeviceTokenVariablesBuilder platform(String t) {
   _platform.value = t;
   return this;
  }
  RegisterDeviceTokenVariablesBuilder deviceId(String? t) {
   _deviceId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.registerDeviceToken(
  userId: userId,
  token: token,
)
.platform(platform)
.deviceId(deviceId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<RegisterDeviceTokenData, RegisterDeviceTokenVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.registerDeviceToken(
  userId: userId,
  token: token,
);
RegisterDeviceTokenData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String userId = ...;
String token = ...;

final ref = SchoolerpConnector.instance.registerDeviceToken(
  userId: userId,
  token: token,
).ref();
ref.execute();
```


### UpdateDeviceToken
#### Required Arguments
```dart
String deviceTokenId = ...;
SchoolerpConnector.instance.updateDeviceToken(
  deviceTokenId: deviceTokenId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateDeviceToken, we created `UpdateDeviceTokenBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateDeviceTokenVariablesBuilder {
  ...
   UpdateDeviceTokenVariablesBuilder platform(String t) {
   _platform.value = t;
   return this;
  }
  UpdateDeviceTokenVariablesBuilder deviceId(String? t) {
   _deviceId.value = t;
   return this;
  }
  UpdateDeviceTokenVariablesBuilder isActive(bool t) {
   _isActive.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateDeviceToken(
  deviceTokenId: deviceTokenId,
)
.platform(platform)
.deviceId(deviceId)
.isActive(isActive)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateDeviceTokenData, UpdateDeviceTokenVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateDeviceToken(
  deviceTokenId: deviceTokenId,
);
UpdateDeviceTokenData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String deviceTokenId = ...;

final ref = SchoolerpConnector.instance.updateDeviceToken(
  deviceTokenId: deviceTokenId,
).ref();
ref.execute();
```


### CreateNotification
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String title = ...;
String message = ...;
String type = ...;
String createdBy = ...;
SchoolerpConnector.instance.createNotification(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  title: title,
  message: message,
  type: type,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateNotification, we created `CreateNotificationBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateNotificationVariablesBuilder {
  ...
   CreateNotificationVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateNotificationVariablesBuilder studentId(String? t) {
   _studentId.value = t;
   return this;
  }
  CreateNotificationVariablesBuilder clickAction(String? t) {
   _clickAction.value = t;
   return this;
  }
  CreateNotificationVariablesBuilder metadata(String? t) {
   _metadata.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createNotification(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  title: title,
  message: message,
  type: type,
  createdBy: createdBy,
)
.classId(classId)
.studentId(studentId)
.clickAction(clickAction)
.metadata(metadata)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateNotificationData, CreateNotificationVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createNotification(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  title: title,
  message: message,
  type: type,
  createdBy: createdBy,
);
CreateNotificationData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String userId = ...;
String title = ...;
String message = ...;
String type = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createNotification(
  organizationId: organizationId,
  branchId: branchId,
  userId: userId,
  title: title,
  message: message,
  type: type,
  createdBy: createdBy,
).ref();
ref.execute();
```


### MarkNotificationRead
#### Required Arguments
```dart
String notificationId = ...;
SchoolerpConnector.instance.markNotificationRead(
  notificationId: notificationId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<MarkNotificationReadData, MarkNotificationReadVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.markNotificationRead(
  notificationId: notificationId,
);
MarkNotificationReadData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String notificationId = ...;

final ref = SchoolerpConnector.instance.markNotificationRead(
  notificationId: notificationId,
).ref();
ref.execute();
```


### CreateLeaveRequest
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String requesterId = ...;
DateTime fromDate = ...;
DateTime toDate = ...;
String reason = ...;
SchoolerpConnector.instance.createLeaveRequest(
  organizationId: organizationId,
  branchId: branchId,
  requesterId: requesterId,
  fromDate: fromDate,
  toDate: toDate,
  reason: reason,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateLeaveRequest, we created `CreateLeaveRequestBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateLeaveRequestVariablesBuilder {
  ...
   CreateLeaveRequestVariablesBuilder studentId(String? t) {
   _studentId.value = t;
   return this;
  }
  CreateLeaveRequestVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateLeaveRequestVariablesBuilder leaveType(String t) {
   _leaveType.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createLeaveRequest(
  organizationId: organizationId,
  branchId: branchId,
  requesterId: requesterId,
  fromDate: fromDate,
  toDate: toDate,
  reason: reason,
)
.studentId(studentId)
.classId(classId)
.leaveType(leaveType)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateLeaveRequestData, CreateLeaveRequestVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createLeaveRequest(
  organizationId: organizationId,
  branchId: branchId,
  requesterId: requesterId,
  fromDate: fromDate,
  toDate: toDate,
  reason: reason,
);
CreateLeaveRequestData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String requesterId = ...;
DateTime fromDate = ...;
DateTime toDate = ...;
String reason = ...;

final ref = SchoolerpConnector.instance.createLeaveRequest(
  organizationId: organizationId,
  branchId: branchId,
  requesterId: requesterId,
  fromDate: fromDate,
  toDate: toDate,
  reason: reason,
).ref();
ref.execute();
```


### UpdateLeaveRequestStatus
#### Required Arguments
```dart
String leaveRequestId = ...;
String status = ...;
String approverId = ...;
SchoolerpConnector.instance.updateLeaveRequestStatus(
  leaveRequestId: leaveRequestId,
  status: status,
  approverId: approverId,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateLeaveRequestStatus, we created `UpdateLeaveRequestStatusBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateLeaveRequestStatusVariablesBuilder {
  ...
   UpdateLeaveRequestStatusVariablesBuilder approverComment(String? t) {
   _approverComment.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateLeaveRequestStatus(
  leaveRequestId: leaveRequestId,
  status: status,
  approverId: approverId,
)
.approverComment(approverComment)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateLeaveRequestStatus(
  leaveRequestId: leaveRequestId,
  status: status,
  approverId: approverId,
);
UpdateLeaveRequestStatusData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String leaveRequestId = ...;
String status = ...;
String approverId = ...;

final ref = SchoolerpConnector.instance.updateLeaveRequestStatus(
  leaveRequestId: leaveRequestId,
  status: status,
  approverId: approverId,
).ref();
ref.execute();
```


### RecordLeaveAttendance
#### Required Arguments
```dart
String studentId = ...;
String classId = ...;
DateTime date = ...;
SchoolerpConnector.instance.recordLeaveAttendance(
  studentId: studentId,
  classId: classId,
  date: date,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.recordLeaveAttendance(
  studentId: studentId,
  classId: classId,
  date: date,
);
RecordLeaveAttendanceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String studentId = ...;
String classId = ...;
DateTime date = ...;

final ref = SchoolerpConnector.instance.recordLeaveAttendance(
  studentId: studentId,
  classId: classId,
  date: date,
).ref();
ref.execute();
```


### UpdateLeaveAttendance
#### Required Arguments
```dart
String id = ...;
SchoolerpConnector.instance.updateLeaveAttendance(
  id: id,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateLeaveAttendance(
  id: id,
);
UpdateLeaveAttendanceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String id = ...;

final ref = SchoolerpConnector.instance.updateLeaveAttendance(
  id: id,
).ref();
ref.execute();
```


### SetAttendanceMode
#### Required Arguments
```dart
String academicYearId = ...;
String attendanceMode = ...;
SchoolerpConnector.instance.setAttendanceMode(
  academicYearId: academicYearId,
  attendanceMode: attendanceMode,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<SetAttendanceModeData, SetAttendanceModeVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.setAttendanceMode(
  academicYearId: academicYearId,
  attendanceMode: attendanceMode,
);
SetAttendanceModeData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String academicYearId = ...;
String attendanceMode = ...;

final ref = SchoolerpConnector.instance.setAttendanceMode(
  academicYearId: academicYearId,
  attendanceMode: attendanceMode,
).ref();
ref.execute();
```


### RecordPeriodAttendance
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String classId = ...;
DateTime date = ...;
int periodNumber = ...;
String status = ...;
SchoolerpConnector.instance.recordPeriodAttendance(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For RecordPeriodAttendance, we created `RecordPeriodAttendanceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class RecordPeriodAttendanceVariablesBuilder {
  ...
   RecordPeriodAttendanceVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.recordPeriodAttendance(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  status: status,
)
.teacherId(teacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.recordPeriodAttendance(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  status: status,
);
RecordPeriodAttendanceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String studentId = ...;
String classId = ...;
DateTime date = ...;
int periodNumber = ...;
String status = ...;

final ref = SchoolerpConnector.instance.recordPeriodAttendance(
  organizationId: organizationId,
  branchId: branchId,
  studentId: studentId,
  classId: classId,
  date: date,
  periodNumber: periodNumber,
  status: status,
).ref();
ref.execute();
```


### UpdatePeriodAttendance
#### Required Arguments
```dart
String id = ...;
String status = ...;
SchoolerpConnector.instance.updatePeriodAttendance(
  id: id,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdatePeriodAttendance, we created `UpdatePeriodAttendanceBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdatePeriodAttendanceVariablesBuilder {
  ...
   UpdatePeriodAttendanceVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updatePeriodAttendance(
  id: id,
  status: status,
)
.teacherId(teacherId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updatePeriodAttendance(
  id: id,
  status: status,
);
UpdatePeriodAttendanceData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String id = ...;
String status = ...;

final ref = SchoolerpConnector.instance.updatePeriodAttendance(
  id: id,
  status: status,
).ref();
ref.execute();
```


### CreateAcademicFeeEntry
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
String studentId = ...;
String name = ...;
double amount = ...;
DateTime dueDate = ...;
String createdBy = ...;
SchoolerpConnector.instance.createAcademicFeeEntry(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  studentId: studentId,
  name: name,
  amount: amount,
  dueDate: dueDate,
  createdBy: createdBy,
).execute();
```

#### Optional Arguments
We return a builder for each query. For CreateAcademicFeeEntry, we created `CreateAcademicFeeEntryBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class CreateAcademicFeeEntryVariablesBuilder {
  ...
   CreateAcademicFeeEntryVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.createAcademicFeeEntry(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  studentId: studentId,
  name: name,
  amount: amount,
  dueDate: dueDate,
  createdBy: createdBy,
)
.classId(classId)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createAcademicFeeEntry(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  studentId: studentId,
  name: name,
  amount: amount,
  dueDate: dueDate,
  createdBy: createdBy,
);
CreateAcademicFeeEntryData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
String studentId = ...;
String name = ...;
double amount = ...;
DateTime dueDate = ...;
String createdBy = ...;

final ref = SchoolerpConnector.instance.createAcademicFeeEntry(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  studentId: studentId,
  name: name,
  amount: amount,
  dueDate: dueDate,
  createdBy: createdBy,
).ref();
ref.execute();
```


### UpdateAcademicFeeEntryStatus
#### Required Arguments
```dart
String academicFeeEntryId = ...;
String status = ...;
SchoolerpConnector.instance.updateAcademicFeeEntryStatus(
  academicFeeEntryId: academicFeeEntryId,
  status: status,
).execute();
```

#### Optional Arguments
We return a builder for each query. For UpdateAcademicFeeEntryStatus, we created `UpdateAcademicFeeEntryStatusBuilder`. For queries and mutations with optional parameters, we return a builder class.
The builder pattern allows Data Connect to distinguish between fields that haven't been set and fields that have been set to null. A field can be set by calling its respective setter method like below:
```dart
class UpdateAcademicFeeEntryStatusVariablesBuilder {
  ...
   UpdateAcademicFeeEntryStatusVariablesBuilder paidDate(DateTime? t) {
   _paidDate.value = t;
   return this;
  }
  UpdateAcademicFeeEntryStatusVariablesBuilder statusNote(String? t) {
   _statusNote.value = t;
   return this;
  }
  UpdateAcademicFeeEntryStatusVariablesBuilder closedAt(Timestamp? t) {
   _closedAt.value = t;
   return this;
  }

  ...
}
SchoolerpConnector.instance.updateAcademicFeeEntryStatus(
  academicFeeEntryId: academicFeeEntryId,
  status: status,
)
.paidDate(paidDate)
.statusNote(statusNote)
.closedAt(closedAt)
.execute();
```

#### Return Type
`execute()` returns a `OperationResult<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateAcademicFeeEntryStatus(
  academicFeeEntryId: academicFeeEntryId,
  status: status,
);
UpdateAcademicFeeEntryStatusData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String academicFeeEntryId = ...;
String status = ...;

final ref = SchoolerpConnector.instance.updateAcademicFeeEntryStatus(
  academicFeeEntryId: academicFeeEntryId,
  status: status,
).ref();
ref.execute();
```


### CreateSchoolSyllabusConfig
#### Required Arguments
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
String syllabusId = ...;
SchoolerpConnector.instance.createSchoolSyllabusConfig(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  syllabusId: syllabusId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.createSchoolSyllabusConfig(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  syllabusId: syllabusId,
);
CreateSchoolSyllabusConfigData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String organizationId = ...;
String branchId = ...;
String academicYearId = ...;
String syllabusId = ...;

final ref = SchoolerpConnector.instance.createSchoolSyllabusConfig(
  organizationId: organizationId,
  branchId: branchId,
  academicYearId: academicYearId,
  syllabusId: syllabusId,
).ref();
ref.execute();
```


### UpdateSchoolSyllabusConfig
#### Required Arguments
```dart
String id = ...;
String syllabusId = ...;
SchoolerpConnector.instance.updateSchoolSyllabusConfig(
  id: id,
  syllabusId: syllabusId,
).execute();
```



#### Return Type
`execute()` returns a `OperationResult<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>`
```dart
/// Result of an Operation Request (query/mutation).
class OperationResult<Data, Variables> {
  OperationResult(this.dataConnect, this.data, this.ref);
  Data data;
  OperationRef<Data, Variables> ref;
  FirebaseDataConnect dataConnect;
}

final result = await SchoolerpConnector.instance.updateSchoolSyllabusConfig(
  id: id,
  syllabusId: syllabusId,
);
UpdateSchoolSyllabusConfigData data = result.data;
final ref = result.ref;
```

#### Getting the Ref
Each builder returns an `execute` function, which is a helper function that creates a `Ref` object, and executes the underlying operation.
An example of how to use the `Ref` object is shown below:
```dart
String id = ...;
String syllabusId = ...;

final ref = SchoolerpConnector.instance.updateSchoolSyllabusConfig(
  id: id,
  syllabusId: syllabusId,
).ref();
ref.execute();
```


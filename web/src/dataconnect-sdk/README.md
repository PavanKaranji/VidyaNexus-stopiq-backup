# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `schoolerp`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetCurrentUserContext*](#getcurrentusercontext)
  - [*GetCurrentUserByVerifiedPhone*](#getcurrentuserbyverifiedphone)
  - [*GetCurrentUserByVerifiedEmail*](#getcurrentuserbyverifiedemail)
  - [*GetStudentsByVerifiedParentPhone*](#getstudentsbyverifiedparentphone)
  - [*GetStudentsByVerifiedParentEmail*](#getstudentsbyverifiedparentemail)
  - [*GetAcademicYearAttendanceStatus*](#getacademicyearattendancestatus)
  - [*GetPlatformAdminOrganizations*](#getplatformadminorganizations)
  - [*GetOrganizationBranches*](#getorganizationbranches)
  - [*GetBranchStaff*](#getbranchstaff)
  - [*GetBranchSubjects*](#getbranchsubjects)
  - [*GetBranchErpContent*](#getbrancherpcontent)
  - [*GetSyllabusBoards*](#getsyllabusboards)
  - [*GetSyllabusSubjects*](#getsyllabussubjects)
  - [*GetSyllabusConfiguration*](#getsyllabusconfiguration)
  - [*GetSchoolSetupProgress*](#getschoolsetupprogress)
  - [*GetBranchStudents*](#getbranchstudents)
  - [*GetStudentPromotionWorkspace*](#getstudentpromotionworkspace)
  - [*GetStudentExitRecords*](#getstudentexitrecords)
  - [*GetClassStudents*](#getclassstudents)
  - [*GetPrincipalSetup*](#getprincipalsetup)
  - [*GetFeeManagementWorkspace*](#getfeemanagementworkspace)
  - [*GetBranchTimetable*](#getbranchtimetable)
  - [*GetClassDailyFeed*](#getclassdailyfeed)
  - [*GetTeacherWorkspace*](#getteacherworkspace)
  - [*GetParentWorkspace*](#getparentworkspace)
  - [*GetLeaveWorkspace*](#getleaveworkspace)
  - [*GetClassAttendanceByDate*](#getclassattendancebydate)
  - [*GetClassExamSchedules*](#getclassexamschedules)
  - [*GetBranchExamSchedules*](#getbranchexamschedules)
  - [*GetParentEvents*](#getparentevents)
  - [*GetBranchHolidays*](#getbranchholidays)
  - [*GetPeriodAttendanceByDate*](#getperiodattendancebydate)
  - [*GetAcademicFeeEntries*](#getacademicfeeentries)
  - [*GetAllBranchClassSubjects*](#getallbranchclasssubjects)
- [**Mutations**](#mutations)
  - [*CreateOrganization*](#createorganization)
  - [*CreateBranch*](#createbranch)
  - [*CreateUser*](#createuser)
  - [*LinkCurrentParentAccount*](#linkcurrentparentaccount)
  - [*CreateParentUserForCurrentAuth*](#createparentuserforcurrentauth)
  - [*CreateParentProfile*](#createparentprofile)
  - [*CreateTeacherProfile*](#createteacherprofile)
  - [*LinkStudentParent*](#linkstudentparent)
  - [*CreateAcademicYear*](#createacademicyear)
  - [*CreateClass*](#createclass)
  - [*AssignClassTeacher*](#assignclassteacher)
  - [*DeleteClass*](#deleteclass)
  - [*CreateSubject*](#createsubject)
  - [*CreateClassSubject*](#createclasssubject)
  - [*RenameClassSubject*](#renameclasssubject)
  - [*AssignClassSubjectTeacher*](#assignclasssubjectteacher)
  - [*RemoveClassSubject*](#removeclasssubject)
  - [*UpdateClassSubjectState*](#updateclasssubjectstate)
  - [*CreateLanguageOption*](#createlanguageoption)
  - [*UpdateLanguageOption*](#updatelanguageoption)
  - [*CreateGradeLanguageRule*](#creategradelanguagerule)
  - [*UpdateGradeLanguageRule*](#updategradelanguagerule)
  - [*CreateGradeLanguageRuleOption*](#creategradelanguageruleoption)
  - [*DeleteGradeLanguageRuleOption*](#deletegradelanguageruleoption)
  - [*CreateTeacherSubject*](#createteachersubject)
  - [*AssignTeacherSubject*](#assignteachersubject)
  - [*RemoveTeacherSubject*](#removeteachersubject)
  - [*AssignTeacherClass*](#assignteacherclass)
  - [*CreateFeeConfig*](#createfeeconfig)
  - [*CreateFeeStructure*](#createfeestructure)
  - [*CreateFeeComponent*](#createfeecomponent)
  - [*CreateFeeGradeMapping*](#createfeegrademapping)
  - [*CreateFeeInstallment*](#createfeeinstallment)
  - [*CreateFeeDiscount*](#createfeediscount)
  - [*CreateStudentFeeAssignment*](#createstudentfeeassignment)
  - [*CreateBranchFeeSetting*](#createbranchfeesetting)
  - [*UpdateBranchFeeSetting*](#updatebranchfeesetting)
  - [*CreateNonAcademicFeeItem*](#createnonacademicfeeitem)
  - [*CreateNonAcademicFeeAssignment*](#createnonacademicfeeassignment)
  - [*UpdateNonAcademicFeeAssignmentStatus*](#updatenonacademicfeeassignmentstatus)
  - [*RecordFeePayment*](#recordfeepayment)
  - [*RecordFeePaymentWithReceipt*](#recordfeepaymentwithreceipt)
  - [*MarkFeeReceiptDownloaded*](#markfeereceiptdownloaded)
  - [*UpdatePaymentGatewayReconciliation*](#updatepaymentgatewayreconciliation)
  - [*CreateFeeReminder*](#createfeereminder)
  - [*CreateEvent*](#createevent)
  - [*UpdateEvent*](#updateevent)
  - [*CreateStudent*](#createstudent)
  - [*UpdateStudent*](#updatestudent)
  - [*CreateStudentLanguageSelection*](#createstudentlanguageselection)
  - [*UpdateStudentLanguageSelection*](#updatestudentlanguageselection)
  - [*DeleteStudentLanguageSelection*](#deletestudentlanguageselection)
  - [*PromoteStudent*](#promotestudent)
  - [*TransferStudent*](#transferstudent)
  - [*PassoutStudent*](#passoutstudent)
  - [*AddHoliday*](#addholiday)
  - [*DeleteTimetableEntry*](#deletetimetableentry)
  - [*CreateTimetableEntry*](#createtimetableentry)
  - [*UpdateTimetableEntry*](#updatetimetableentry)
  - [*CreateStaffRecord*](#createstaffrecord)
  - [*UpdateUser*](#updateuser)
  - [*UpdateUserPasswordSetupState*](#updateuserpasswordsetupstate)
  - [*UpdateStaffRecord*](#updatestaffrecord)
  - [*DeactivateUser*](#deactivateuser)
  - [*RecordAttendance*](#recordattendance)
  - [*UpdateAttendance*](#updateattendance)
  - [*CreateAssignment*](#createassignment)
  - [*UpdateAssignment*](#updateassignment)
  - [*DeleteAssignment*](#deleteassignment)
  - [*CreateMaterial*](#creatematerial)
  - [*UpdateMaterial*](#updatematerial)
  - [*DeleteMaterial*](#deletematerial)
  - [*EnterMark*](#entermark)
  - [*UpdateMark*](#updatemark)
  - [*DeleteMark*](#deletemark)
  - [*CreateExamSchedule*](#createexamschedule)
  - [*UpdateExamSchedule*](#updateexamschedule)
  - [*DeleteExamSchedule*](#deleteexamschedule)
  - [*CreateClassWindowEntry*](#createclasswindowentry)
  - [*UpdateClassWindowEntry*](#updateclasswindowentry)
  - [*CreateMemo*](#creatememo)
  - [*UpdateMemo*](#updatememo)
  - [*DeleteMemo*](#deletememo)
  - [*CreateActivity*](#createactivity)
  - [*UpdateActivity*](#updateactivity)
  - [*DeleteActivity*](#deleteactivity)
  - [*CreateFeed*](#createfeed)
  - [*UpdateFeed*](#updatefeed)
  - [*DeleteFeed*](#deletefeed)
  - [*RegisterDeviceToken*](#registerdevicetoken)
  - [*UpdateDeviceToken*](#updatedevicetoken)
  - [*CreateNotification*](#createnotification)
  - [*MarkNotificationRead*](#marknotificationread)
  - [*CreateLeaveRequest*](#createleaverequest)
  - [*UpdateLeaveRequestStatus*](#updateleaverequeststatus)
  - [*RecordLeaveAttendance*](#recordleaveattendance)
  - [*UpdateLeaveAttendance*](#updateleaveattendance)
  - [*SetAttendanceMode*](#setattendancemode)
  - [*RecordPeriodAttendance*](#recordperiodattendance)
  - [*UpdatePeriodAttendance*](#updateperiodattendance)
  - [*CreateAcademicFeeEntry*](#createacademicfeeentry)
  - [*UpdateAcademicFeeEntryStatus*](#updateacademicfeeentrystatus)
  - [*CreateSchoolSyllabusConfig*](#createschoolsyllabusconfig)
  - [*UpdateSchoolSyllabusConfig*](#updateschoolsyllabusconfig)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `schoolerp`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@vidyanexus/dataconnect` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@vidyanexus/dataconnect';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@vidyanexus/dataconnect';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `schoolerp` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetCurrentUserContext
You can execute the `GetCurrentUserContext` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getCurrentUserContext(): QueryPromise<GetCurrentUserContextData, undefined>;

interface GetCurrentUserContextRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserContextData, undefined>;
}
export const getCurrentUserContextRef: GetCurrentUserContextRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUserContext(dc: DataConnect): QueryPromise<GetCurrentUserContextData, undefined>;

interface GetCurrentUserContextRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserContextData, undefined>;
}
export const getCurrentUserContextRef: GetCurrentUserContextRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserContextRef:
```typescript
const name = getCurrentUserContextRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUserContext` query has no variables.
### Return Type
Recall that executing the `GetCurrentUserContext` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserContextData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserContextData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    requiresPasswordSetup: boolean;
    organizationId?: UUIDString | null;
    branchId?: UUIDString | null;
    organization?: {
      id: UUIDString;
      name: string;
    } & Organization_Key;
      branch?: {
        id: UUIDString;
        name: string;
        address?: string | null;
      } & Branch_Key;
  } & User_Key)[];
}
```
### Using `GetCurrentUserContext`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserContext } from '@vidyanexus/dataconnect';


// Call the `getCurrentUserContext()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUserContext();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUserContext(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
getCurrentUserContext().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetCurrentUserContext`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserContextRef } from '@vidyanexus/dataconnect';


// Call the `getCurrentUserContextRef()` function to get a reference to the query.
const ref = getCurrentUserContextRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserContextRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetCurrentUserByVerifiedPhone
You can execute the `GetCurrentUserByVerifiedPhone` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getCurrentUserByVerifiedPhone(): QueryPromise<GetCurrentUserByVerifiedPhoneData, undefined>;

interface GetCurrentUserByVerifiedPhoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserByVerifiedPhoneData, undefined>;
}
export const getCurrentUserByVerifiedPhoneRef: GetCurrentUserByVerifiedPhoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUserByVerifiedPhone(dc: DataConnect): QueryPromise<GetCurrentUserByVerifiedPhoneData, undefined>;

interface GetCurrentUserByVerifiedPhoneRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserByVerifiedPhoneData, undefined>;
}
export const getCurrentUserByVerifiedPhoneRef: GetCurrentUserByVerifiedPhoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserByVerifiedPhoneRef:
```typescript
const name = getCurrentUserByVerifiedPhoneRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUserByVerifiedPhone` query has no variables.
### Return Type
Recall that executing the `GetCurrentUserByVerifiedPhone` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserByVerifiedPhoneData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserByVerifiedPhoneData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    requiresPasswordSetup: boolean;
    organizationId?: UUIDString | null;
    branchId?: UUIDString | null;
    organization?: {
      id: UUIDString;
      name: string;
    } & Organization_Key;
      branch?: {
        id: UUIDString;
        name: string;
        address?: string | null;
      } & Branch_Key;
  } & User_Key)[];
}
```
### Using `GetCurrentUserByVerifiedPhone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserByVerifiedPhone } from '@vidyanexus/dataconnect';


// Call the `getCurrentUserByVerifiedPhone()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUserByVerifiedPhone();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUserByVerifiedPhone(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
getCurrentUserByVerifiedPhone().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetCurrentUserByVerifiedPhone`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserByVerifiedPhoneRef } from '@vidyanexus/dataconnect';


// Call the `getCurrentUserByVerifiedPhoneRef()` function to get a reference to the query.
const ref = getCurrentUserByVerifiedPhoneRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserByVerifiedPhoneRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetCurrentUserByVerifiedEmail
You can execute the `GetCurrentUserByVerifiedEmail` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getCurrentUserByVerifiedEmail(): QueryPromise<GetCurrentUserByVerifiedEmailData, undefined>;

interface GetCurrentUserByVerifiedEmailRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserByVerifiedEmailData, undefined>;
}
export const getCurrentUserByVerifiedEmailRef: GetCurrentUserByVerifiedEmailRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUserByVerifiedEmail(dc: DataConnect): QueryPromise<GetCurrentUserByVerifiedEmailData, undefined>;

interface GetCurrentUserByVerifiedEmailRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserByVerifiedEmailData, undefined>;
}
export const getCurrentUserByVerifiedEmailRef: GetCurrentUserByVerifiedEmailRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserByVerifiedEmailRef:
```typescript
const name = getCurrentUserByVerifiedEmailRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUserByVerifiedEmail` query has no variables.
### Return Type
Recall that executing the `GetCurrentUserByVerifiedEmail` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserByVerifiedEmailData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserByVerifiedEmailData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    requiresPasswordSetup: boolean;
    organizationId?: UUIDString | null;
    branchId?: UUIDString | null;
    organization?: {
      id: UUIDString;
      name: string;
    } & Organization_Key;
      branch?: {
        id: UUIDString;
        name: string;
        address?: string | null;
      } & Branch_Key;
  } & User_Key)[];
}
```
### Using `GetCurrentUserByVerifiedEmail`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserByVerifiedEmail } from '@vidyanexus/dataconnect';


// Call the `getCurrentUserByVerifiedEmail()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUserByVerifiedEmail();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUserByVerifiedEmail(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
getCurrentUserByVerifiedEmail().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetCurrentUserByVerifiedEmail`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserByVerifiedEmailRef } from '@vidyanexus/dataconnect';


// Call the `getCurrentUserByVerifiedEmailRef()` function to get a reference to the query.
const ref = getCurrentUserByVerifiedEmailRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserByVerifiedEmailRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetStudentsByVerifiedParentPhone
You can execute the `GetStudentsByVerifiedParentPhone` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getStudentsByVerifiedParentPhone(): QueryPromise<GetStudentsByVerifiedParentPhoneData, undefined>;

interface GetStudentsByVerifiedParentPhoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentsByVerifiedParentPhoneData, undefined>;
}
export const getStudentsByVerifiedParentPhoneRef: GetStudentsByVerifiedParentPhoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentsByVerifiedParentPhone(dc: DataConnect): QueryPromise<GetStudentsByVerifiedParentPhoneData, undefined>;

interface GetStudentsByVerifiedParentPhoneRef {
  ...
  (dc: DataConnect): QueryRef<GetStudentsByVerifiedParentPhoneData, undefined>;
}
export const getStudentsByVerifiedParentPhoneRef: GetStudentsByVerifiedParentPhoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentsByVerifiedParentPhoneRef:
```typescript
const name = getStudentsByVerifiedParentPhoneRef.operationName;
console.log(name);
```

### Variables
The `GetStudentsByVerifiedParentPhone` query has no variables.
### Return Type
Recall that executing the `GetStudentsByVerifiedParentPhone` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentsByVerifiedParentPhoneData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetStudentsByVerifiedParentPhoneData {
  students: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    classId: UUIDString;
    parentId?: UUIDString | null;
    name: string;
    parentPhone?: string | null;
    parentEmail?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    schoolClass: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
  } & Student_Key)[];
}
```
### Using `GetStudentsByVerifiedParentPhone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentsByVerifiedParentPhone } from '@vidyanexus/dataconnect';


// Call the `getStudentsByVerifiedParentPhone()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentsByVerifiedParentPhone();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentsByVerifiedParentPhone(dataConnect);

console.log(data.students);

// Or, you can use the `Promise` API.
getStudentsByVerifiedParentPhone().then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

### Using `GetStudentsByVerifiedParentPhone`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentsByVerifiedParentPhoneRef } from '@vidyanexus/dataconnect';


// Call the `getStudentsByVerifiedParentPhoneRef()` function to get a reference to the query.
const ref = getStudentsByVerifiedParentPhoneRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentsByVerifiedParentPhoneRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.students);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

## GetStudentsByVerifiedParentEmail
You can execute the `GetStudentsByVerifiedParentEmail` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getStudentsByVerifiedParentEmail(): QueryPromise<GetStudentsByVerifiedParentEmailData, undefined>;

interface GetStudentsByVerifiedParentEmailRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentsByVerifiedParentEmailData, undefined>;
}
export const getStudentsByVerifiedParentEmailRef: GetStudentsByVerifiedParentEmailRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentsByVerifiedParentEmail(dc: DataConnect): QueryPromise<GetStudentsByVerifiedParentEmailData, undefined>;

interface GetStudentsByVerifiedParentEmailRef {
  ...
  (dc: DataConnect): QueryRef<GetStudentsByVerifiedParentEmailData, undefined>;
}
export const getStudentsByVerifiedParentEmailRef: GetStudentsByVerifiedParentEmailRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentsByVerifiedParentEmailRef:
```typescript
const name = getStudentsByVerifiedParentEmailRef.operationName;
console.log(name);
```

### Variables
The `GetStudentsByVerifiedParentEmail` query has no variables.
### Return Type
Recall that executing the `GetStudentsByVerifiedParentEmail` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentsByVerifiedParentEmailData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetStudentsByVerifiedParentEmailData {
  students: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    classId: UUIDString;
    parentId?: UUIDString | null;
    name: string;
    parentPhone?: string | null;
    parentEmail?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    schoolClass: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
  } & Student_Key)[];
}
```
### Using `GetStudentsByVerifiedParentEmail`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentsByVerifiedParentEmail } from '@vidyanexus/dataconnect';


// Call the `getStudentsByVerifiedParentEmail()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentsByVerifiedParentEmail();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentsByVerifiedParentEmail(dataConnect);

console.log(data.students);

// Or, you can use the `Promise` API.
getStudentsByVerifiedParentEmail().then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

### Using `GetStudentsByVerifiedParentEmail`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentsByVerifiedParentEmailRef } from '@vidyanexus/dataconnect';


// Call the `getStudentsByVerifiedParentEmailRef()` function to get a reference to the query.
const ref = getStudentsByVerifiedParentEmailRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentsByVerifiedParentEmailRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.students);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

## GetAcademicYearAttendanceStatus
You can execute the `GetAcademicYearAttendanceStatus` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getAcademicYearAttendanceStatus(vars: GetAcademicYearAttendanceStatusVariables): QueryPromise<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;

interface GetAcademicYearAttendanceStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAcademicYearAttendanceStatusVariables): QueryRef<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;
}
export const getAcademicYearAttendanceStatusRef: GetAcademicYearAttendanceStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAcademicYearAttendanceStatus(dc: DataConnect, vars: GetAcademicYearAttendanceStatusVariables): QueryPromise<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;

interface GetAcademicYearAttendanceStatusRef {
  ...
  (dc: DataConnect, vars: GetAcademicYearAttendanceStatusVariables): QueryRef<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;
}
export const getAcademicYearAttendanceStatusRef: GetAcademicYearAttendanceStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAcademicYearAttendanceStatusRef:
```typescript
const name = getAcademicYearAttendanceStatusRef.operationName;
console.log(name);
```

### Variables
The `GetAcademicYearAttendanceStatus` query requires an argument of type `GetAcademicYearAttendanceStatusVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAcademicYearAttendanceStatusVariables {
  academicYearId: UUIDString;
}
```
### Return Type
Recall that executing the `GetAcademicYearAttendanceStatus` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAcademicYearAttendanceStatusData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAcademicYearAttendanceStatusData {
  academicYears: ({
    id: UUIDString;
    branchId: UUIDString;
    organizationId: UUIDString;
    attendanceMode?: string | null;
  } & AcademicYear_Key)[];
    attendance: ({
      id: UUIDString;
    } & Attendance_Key)[];
      periodAttendanceRecords: ({
        id: UUIDString;
      } & PeriodAttendance_Key)[];
}
```
### Using `GetAcademicYearAttendanceStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAcademicYearAttendanceStatus, GetAcademicYearAttendanceStatusVariables } from '@vidyanexus/dataconnect';

// The `GetAcademicYearAttendanceStatus` query requires an argument of type `GetAcademicYearAttendanceStatusVariables`:
const getAcademicYearAttendanceStatusVars: GetAcademicYearAttendanceStatusVariables = {
  academicYearId: ..., 
};

// Call the `getAcademicYearAttendanceStatus()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAcademicYearAttendanceStatus(getAcademicYearAttendanceStatusVars);
// Variables can be defined inline as well.
const { data } = await getAcademicYearAttendanceStatus({ academicYearId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAcademicYearAttendanceStatus(dataConnect, getAcademicYearAttendanceStatusVars);

console.log(data.academicYears);
console.log(data.attendance);
console.log(data.periodAttendanceRecords);

// Or, you can use the `Promise` API.
getAcademicYearAttendanceStatus(getAcademicYearAttendanceStatusVars).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.attendance);
  console.log(data.periodAttendanceRecords);
});
```

### Using `GetAcademicYearAttendanceStatus`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAcademicYearAttendanceStatusRef, GetAcademicYearAttendanceStatusVariables } from '@vidyanexus/dataconnect';

// The `GetAcademicYearAttendanceStatus` query requires an argument of type `GetAcademicYearAttendanceStatusVariables`:
const getAcademicYearAttendanceStatusVars: GetAcademicYearAttendanceStatusVariables = {
  academicYearId: ..., 
};

// Call the `getAcademicYearAttendanceStatusRef()` function to get a reference to the query.
const ref = getAcademicYearAttendanceStatusRef(getAcademicYearAttendanceStatusVars);
// Variables can be defined inline as well.
const ref = getAcademicYearAttendanceStatusRef({ academicYearId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAcademicYearAttendanceStatusRef(dataConnect, getAcademicYearAttendanceStatusVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.academicYears);
console.log(data.attendance);
console.log(data.periodAttendanceRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.attendance);
  console.log(data.periodAttendanceRecords);
});
```

## GetPlatformAdminOrganizations
You can execute the `GetPlatformAdminOrganizations` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getPlatformAdminOrganizations(vars?: GetPlatformAdminOrganizationsVariables): QueryPromise<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;

interface GetPlatformAdminOrganizationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetPlatformAdminOrganizationsVariables): QueryRef<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;
}
export const getPlatformAdminOrganizationsRef: GetPlatformAdminOrganizationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPlatformAdminOrganizations(dc: DataConnect, vars?: GetPlatformAdminOrganizationsVariables): QueryPromise<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;

interface GetPlatformAdminOrganizationsRef {
  ...
  (dc: DataConnect, vars?: GetPlatformAdminOrganizationsVariables): QueryRef<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;
}
export const getPlatformAdminOrganizationsRef: GetPlatformAdminOrganizationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPlatformAdminOrganizationsRef:
```typescript
const name = getPlatformAdminOrganizationsRef.operationName;
console.log(name);
```

### Variables
The `GetPlatformAdminOrganizations` query has an optional argument of type `GetPlatformAdminOrganizationsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPlatformAdminOrganizationsVariables {
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetPlatformAdminOrganizations` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPlatformAdminOrganizationsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPlatformAdminOrganizationsData {
  users: ({
    id: UUIDString;
    role: string;
  } & User_Key)[];
    organizations: ({
      id: UUIDString;
      name: string;
      createdAt: TimestampString;
    } & Organization_Key)[];
}
```
### Using `GetPlatformAdminOrganizations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPlatformAdminOrganizations, GetPlatformAdminOrganizationsVariables } from '@vidyanexus/dataconnect';

// The `GetPlatformAdminOrganizations` query has an optional argument of type `GetPlatformAdminOrganizationsVariables`:
const getPlatformAdminOrganizationsVars: GetPlatformAdminOrganizationsVariables = {
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getPlatformAdminOrganizations()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPlatformAdminOrganizations(getPlatformAdminOrganizationsVars);
// Variables can be defined inline as well.
const { data } = await getPlatformAdminOrganizations({ limit: ..., offset: ..., });
// Since all variables are optional for this query, you can omit the `GetPlatformAdminOrganizationsVariables` argument.
const { data } = await getPlatformAdminOrganizations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPlatformAdminOrganizations(dataConnect, getPlatformAdminOrganizationsVars);

console.log(data.users);
console.log(data.organizations);

// Or, you can use the `Promise` API.
getPlatformAdminOrganizations(getPlatformAdminOrganizationsVars).then((response) => {
  const data = response.data;
  console.log(data.users);
  console.log(data.organizations);
});
```

### Using `GetPlatformAdminOrganizations`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPlatformAdminOrganizationsRef, GetPlatformAdminOrganizationsVariables } from '@vidyanexus/dataconnect';

// The `GetPlatformAdminOrganizations` query has an optional argument of type `GetPlatformAdminOrganizationsVariables`:
const getPlatformAdminOrganizationsVars: GetPlatformAdminOrganizationsVariables = {
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getPlatformAdminOrganizationsRef()` function to get a reference to the query.
const ref = getPlatformAdminOrganizationsRef(getPlatformAdminOrganizationsVars);
// Variables can be defined inline as well.
const ref = getPlatformAdminOrganizationsRef({ limit: ..., offset: ..., });
// Since all variables are optional for this query, you can omit the `GetPlatformAdminOrganizationsVariables` argument.
const ref = getPlatformAdminOrganizationsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPlatformAdminOrganizationsRef(dataConnect, getPlatformAdminOrganizationsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);
console.log(data.organizations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
  console.log(data.organizations);
});
```

## GetOrganizationBranches
You can execute the `GetOrganizationBranches` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getOrganizationBranches(vars: GetOrganizationBranchesVariables): QueryPromise<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;

interface GetOrganizationBranchesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationBranchesVariables): QueryRef<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;
}
export const getOrganizationBranchesRef: GetOrganizationBranchesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrganizationBranches(dc: DataConnect, vars: GetOrganizationBranchesVariables): QueryPromise<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;

interface GetOrganizationBranchesRef {
  ...
  (dc: DataConnect, vars: GetOrganizationBranchesVariables): QueryRef<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;
}
export const getOrganizationBranchesRef: GetOrganizationBranchesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrganizationBranchesRef:
```typescript
const name = getOrganizationBranchesRef.operationName;
console.log(name);
```

### Variables
The `GetOrganizationBranches` query requires an argument of type `GetOrganizationBranchesVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrganizationBranchesVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `GetOrganizationBranches` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrganizationBranchesData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrganizationBranchesData {
  branches: ({
    id: UUIDString;
    name: string;
    address?: string | null;
    organizationId: UUIDString;
  } & Branch_Key)[];
}
```
### Using `GetOrganizationBranches`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrganizationBranches, GetOrganizationBranchesVariables } from '@vidyanexus/dataconnect';

// The `GetOrganizationBranches` query requires an argument of type `GetOrganizationBranchesVariables`:
const getOrganizationBranchesVars: GetOrganizationBranchesVariables = {
  organizationId: ..., 
};

// Call the `getOrganizationBranches()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrganizationBranches(getOrganizationBranchesVars);
// Variables can be defined inline as well.
const { data } = await getOrganizationBranches({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrganizationBranches(dataConnect, getOrganizationBranchesVars);

console.log(data.branches);

// Or, you can use the `Promise` API.
getOrganizationBranches(getOrganizationBranchesVars).then((response) => {
  const data = response.data;
  console.log(data.branches);
});
```

### Using `GetOrganizationBranches`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrganizationBranchesRef, GetOrganizationBranchesVariables } from '@vidyanexus/dataconnect';

// The `GetOrganizationBranches` query requires an argument of type `GetOrganizationBranchesVariables`:
const getOrganizationBranchesVars: GetOrganizationBranchesVariables = {
  organizationId: ..., 
};

// Call the `getOrganizationBranchesRef()` function to get a reference to the query.
const ref = getOrganizationBranchesRef(getOrganizationBranchesVars);
// Variables can be defined inline as well.
const ref = getOrganizationBranchesRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrganizationBranchesRef(dataConnect, getOrganizationBranchesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.branches);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.branches);
});
```

## GetBranchStaff
You can execute the `GetBranchStaff` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchStaff(vars: GetBranchStaffVariables): QueryPromise<GetBranchStaffData, GetBranchStaffVariables>;

interface GetBranchStaffRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchStaffVariables): QueryRef<GetBranchStaffData, GetBranchStaffVariables>;
}
export const getBranchStaffRef: GetBranchStaffRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchStaff(dc: DataConnect, vars: GetBranchStaffVariables): QueryPromise<GetBranchStaffData, GetBranchStaffVariables>;

interface GetBranchStaffRef {
  ...
  (dc: DataConnect, vars: GetBranchStaffVariables): QueryRef<GetBranchStaffData, GetBranchStaffVariables>;
}
export const getBranchStaffRef: GetBranchStaffRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchStaffRef:
```typescript
const name = getBranchStaffRef.operationName;
console.log(name);
```

### Variables
The `GetBranchStaff` query requires an argument of type `GetBranchStaffVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchStaffVariables {
  branchId: UUIDString;
}
```
### Return Type
Recall that executing the `GetBranchStaff` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchStaffData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchStaffData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    branchId?: UUIDString | null;
    teacherSubjectAssignments_on_teacher: ({
      id: UUIDString;
      subjectId: UUIDString;
      subject: {
        id: UUIDString;
        name: string;
      } & Subject_Key;
    } & TeacherSubjectAssignment_Key)[];
  } & User_Key)[];
    staff: ({
      id: UUIDString;
      userId: UUIDString;
      designation: string;
      isClassTeacher: boolean;
      user: {
        id: UUIDString;
        name: string;
        email: string;
        phone?: string | null;
        role: string;
      } & User_Key;
    } & Staff_Key)[];
}
```
### Using `GetBranchStaff`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchStaff, GetBranchStaffVariables } from '@vidyanexus/dataconnect';

// The `GetBranchStaff` query requires an argument of type `GetBranchStaffVariables`:
const getBranchStaffVars: GetBranchStaffVariables = {
  branchId: ..., 
};

// Call the `getBranchStaff()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchStaff(getBranchStaffVars);
// Variables can be defined inline as well.
const { data } = await getBranchStaff({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchStaff(dataConnect, getBranchStaffVars);

console.log(data.users);
console.log(data.staff);

// Or, you can use the `Promise` API.
getBranchStaff(getBranchStaffVars).then((response) => {
  const data = response.data;
  console.log(data.users);
  console.log(data.staff);
});
```

### Using `GetBranchStaff`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchStaffRef, GetBranchStaffVariables } from '@vidyanexus/dataconnect';

// The `GetBranchStaff` query requires an argument of type `GetBranchStaffVariables`:
const getBranchStaffVars: GetBranchStaffVariables = {
  branchId: ..., 
};

// Call the `getBranchStaffRef()` function to get a reference to the query.
const ref = getBranchStaffRef(getBranchStaffVars);
// Variables can be defined inline as well.
const ref = getBranchStaffRef({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchStaffRef(dataConnect, getBranchStaffVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);
console.log(data.staff);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
  console.log(data.staff);
});
```

## GetBranchSubjects
You can execute the `GetBranchSubjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchSubjects(vars: GetBranchSubjectsVariables): QueryPromise<GetBranchSubjectsData, GetBranchSubjectsVariables>;

interface GetBranchSubjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchSubjectsVariables): QueryRef<GetBranchSubjectsData, GetBranchSubjectsVariables>;
}
export const getBranchSubjectsRef: GetBranchSubjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchSubjects(dc: DataConnect, vars: GetBranchSubjectsVariables): QueryPromise<GetBranchSubjectsData, GetBranchSubjectsVariables>;

interface GetBranchSubjectsRef {
  ...
  (dc: DataConnect, vars: GetBranchSubjectsVariables): QueryRef<GetBranchSubjectsData, GetBranchSubjectsVariables>;
}
export const getBranchSubjectsRef: GetBranchSubjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchSubjectsRef:
```typescript
const name = getBranchSubjectsRef.operationName;
console.log(name);
```

### Variables
The `GetBranchSubjects` query requires an argument of type `GetBranchSubjectsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchSubjectsVariables {
  branchId: UUIDString;
}
```
### Return Type
Recall that executing the `GetBranchSubjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchSubjectsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchSubjectsData {
  subjects: ({
    id: UUIDString;
    name: string;
  } & Subject_Key)[];
}
```
### Using `GetBranchSubjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchSubjects, GetBranchSubjectsVariables } from '@vidyanexus/dataconnect';

// The `GetBranchSubjects` query requires an argument of type `GetBranchSubjectsVariables`:
const getBranchSubjectsVars: GetBranchSubjectsVariables = {
  branchId: ..., 
};

// Call the `getBranchSubjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchSubjects(getBranchSubjectsVars);
// Variables can be defined inline as well.
const { data } = await getBranchSubjects({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchSubjects(dataConnect, getBranchSubjectsVars);

console.log(data.subjects);

// Or, you can use the `Promise` API.
getBranchSubjects(getBranchSubjectsVars).then((response) => {
  const data = response.data;
  console.log(data.subjects);
});
```

### Using `GetBranchSubjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchSubjectsRef, GetBranchSubjectsVariables } from '@vidyanexus/dataconnect';

// The `GetBranchSubjects` query requires an argument of type `GetBranchSubjectsVariables`:
const getBranchSubjectsVars: GetBranchSubjectsVariables = {
  branchId: ..., 
};

// Call the `getBranchSubjectsRef()` function to get a reference to the query.
const ref = getBranchSubjectsRef(getBranchSubjectsVars);
// Variables can be defined inline as well.
const ref = getBranchSubjectsRef({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchSubjectsRef(dataConnect, getBranchSubjectsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.subjects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.subjects);
});
```

## GetBranchErpContent
You can execute the `GetBranchErpContent` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchErpContent(vars: GetBranchErpContentVariables): QueryPromise<GetBranchErpContentData, GetBranchErpContentVariables>;

interface GetBranchErpContentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchErpContentVariables): QueryRef<GetBranchErpContentData, GetBranchErpContentVariables>;
}
export const getBranchErpContentRef: GetBranchErpContentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchErpContent(dc: DataConnect, vars: GetBranchErpContentVariables): QueryPromise<GetBranchErpContentData, GetBranchErpContentVariables>;

interface GetBranchErpContentRef {
  ...
  (dc: DataConnect, vars: GetBranchErpContentVariables): QueryRef<GetBranchErpContentData, GetBranchErpContentVariables>;
}
export const getBranchErpContentRef: GetBranchErpContentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchErpContentRef:
```typescript
const name = getBranchErpContentRef.operationName;
console.log(name);
```

### Variables
The `GetBranchErpContent` query requires an argument of type `GetBranchErpContentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchErpContentVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetBranchErpContent` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchErpContentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchErpContentData {
  memos: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    classId?: UUIDString | null;
    title: string;
    message: string;
    createdBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    schoolClass?: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
      creator: {
        id: UUIDString;
        name: string;
        role: string;
      } & User_Key;
  } & Memo_Key)[];
    activities: ({
      id: UUIDString;
      organizationId: UUIDString;
      branchId: UUIDString;
      classId?: UUIDString | null;
      title: string;
      message: string;
      activityDate?: DateString | null;
      createdBy: UUIDString;
      createdAt: TimestampString;
      updatedAt: TimestampString;
      schoolClass?: {
        id: UUIDString;
        grade: number;
        section: string;
      } & SchoolClass_Key;
        creator: {
          id: UUIDString;
          name: string;
          role: string;
        } & User_Key;
    } & Activity_Key)[];
      feeds: ({
        id: UUIDString;
        organizationId: UUIDString;
        branchId: UUIDString;
        classId?: UUIDString | null;
        title: string;
        message: string;
        externalUrl?: string | null;
        createdBy: UUIDString;
        createdAt: TimestampString;
        updatedAt: TimestampString;
        schoolClass?: {
          id: UUIDString;
          grade: number;
          section: string;
        } & SchoolClass_Key;
          creator: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
      } & Feed_Key)[];
        materials: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          classId: UUIDString;
          classSubjectId?: UUIDString | null;
          subjectId?: UUIDString | null;
          title: string;
          description?: string | null;
          fileUrl: string;
          createdBy: UUIDString;
          createdAt: TimestampString;
          updatedAt: TimestampString;
          schoolClass: {
            id: UUIDString;
            grade: number;
            section: string;
          } & SchoolClass_Key;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
              subjectRef?: {
                id: UUIDString;
                name: string;
              } & Subject_Key;
                creator: {
                  id: UUIDString;
                  name: string;
                  role: string;
                } & User_Key;
        } & Material_Key)[];
          assignments: ({
            id: UUIDString;
            organizationId: UUIDString;
            branchId: UUIDString;
            classId: UUIDString;
            classSubjectId?: UUIDString | null;
            subjectId?: UUIDString | null;
            title: string;
            description?: string | null;
            fileUrl?: string | null;
            dueDate?: DateString | null;
            createdBy: UUIDString;
            createdAt: TimestampString;
            updatedAt: TimestampString;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
            } & SchoolClass_Key;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
                teacherId?: UUIDString | null;
              } & ClassSubject_Key;
                subjectRef?: {
                  id: UUIDString;
                  name: string;
                } & Subject_Key;
                  creator: {
                    id: UUIDString;
                    name: string;
                    role: string;
                  } & User_Key;
          } & Assignment_Key)[];
            marks: ({
              id: UUIDString;
              organizationId: UUIDString;
              branchId: UUIDString;
              classId: UUIDString;
              studentId: UUIDString;
              classSubjectId?: UUIDString | null;
              subjectId?: UUIDString | null;
              subject: string;
              examType: string;
              marks: number;
              maxMarks?: number | null;
              createdBy: UUIDString;
              createdAt: TimestampString;
              updatedAt: TimestampString;
              student: {
                id: UUIDString;
                name: string;
                parentId?: UUIDString | null;
              } & Student_Key;
                schoolClass: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                } & SchoolClass_Key;
                  classSubject?: {
                    id: UUIDString;
                    subjectName: string;
                    teacherId?: UUIDString | null;
                  } & ClassSubject_Key;
                    subjectRef?: {
                      id: UUIDString;
                      name: string;
                    } & Subject_Key;
                      creator: {
                        id: UUIDString;
                        name: string;
                        role: string;
                      } & User_Key;
            } & Mark_Key)[];
}
```
### Using `GetBranchErpContent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchErpContent, GetBranchErpContentVariables } from '@vidyanexus/dataconnect';

// The `GetBranchErpContent` query requires an argument of type `GetBranchErpContentVariables`:
const getBranchErpContentVars: GetBranchErpContentVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getBranchErpContent()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchErpContent(getBranchErpContentVars);
// Variables can be defined inline as well.
const { data } = await getBranchErpContent({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchErpContent(dataConnect, getBranchErpContentVars);

console.log(data.memos);
console.log(data.activities);
console.log(data.feeds);
console.log(data.materials);
console.log(data.assignments);
console.log(data.marks);

// Or, you can use the `Promise` API.
getBranchErpContent(getBranchErpContentVars).then((response) => {
  const data = response.data;
  console.log(data.memos);
  console.log(data.activities);
  console.log(data.feeds);
  console.log(data.materials);
  console.log(data.assignments);
  console.log(data.marks);
});
```

### Using `GetBranchErpContent`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchErpContentRef, GetBranchErpContentVariables } from '@vidyanexus/dataconnect';

// The `GetBranchErpContent` query requires an argument of type `GetBranchErpContentVariables`:
const getBranchErpContentVars: GetBranchErpContentVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getBranchErpContentRef()` function to get a reference to the query.
const ref = getBranchErpContentRef(getBranchErpContentVars);
// Variables can be defined inline as well.
const ref = getBranchErpContentRef({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchErpContentRef(dataConnect, getBranchErpContentVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.memos);
console.log(data.activities);
console.log(data.feeds);
console.log(data.materials);
console.log(data.assignments);
console.log(data.marks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.memos);
  console.log(data.activities);
  console.log(data.feeds);
  console.log(data.materials);
  console.log(data.assignments);
  console.log(data.marks);
});
```

## GetSyllabusBoards
You can execute the `GetSyllabusBoards` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getSyllabusBoards(): QueryPromise<GetSyllabusBoardsData, undefined>;

interface GetSyllabusBoardsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetSyllabusBoardsData, undefined>;
}
export const getSyllabusBoardsRef: GetSyllabusBoardsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSyllabusBoards(dc: DataConnect): QueryPromise<GetSyllabusBoardsData, undefined>;

interface GetSyllabusBoardsRef {
  ...
  (dc: DataConnect): QueryRef<GetSyllabusBoardsData, undefined>;
}
export const getSyllabusBoardsRef: GetSyllabusBoardsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSyllabusBoardsRef:
```typescript
const name = getSyllabusBoardsRef.operationName;
console.log(name);
```

### Variables
The `GetSyllabusBoards` query has no variables.
### Return Type
Recall that executing the `GetSyllabusBoards` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSyllabusBoardsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSyllabusBoardsData {
  syllabusBoards: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    isActive: boolean;
  } & SyllabusBoard_Key)[];
}
```
### Using `GetSyllabusBoards`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSyllabusBoards } from '@vidyanexus/dataconnect';


// Call the `getSyllabusBoards()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSyllabusBoards();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSyllabusBoards(dataConnect);

console.log(data.syllabusBoards);

// Or, you can use the `Promise` API.
getSyllabusBoards().then((response) => {
  const data = response.data;
  console.log(data.syllabusBoards);
});
```

### Using `GetSyllabusBoards`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSyllabusBoardsRef } from '@vidyanexus/dataconnect';


// Call the `getSyllabusBoardsRef()` function to get a reference to the query.
const ref = getSyllabusBoardsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSyllabusBoardsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.syllabusBoards);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.syllabusBoards);
});
```

## GetSyllabusSubjects
You can execute the `GetSyllabusSubjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getSyllabusSubjects(vars: GetSyllabusSubjectsVariables): QueryPromise<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;

interface GetSyllabusSubjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSyllabusSubjectsVariables): QueryRef<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;
}
export const getSyllabusSubjectsRef: GetSyllabusSubjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSyllabusSubjects(dc: DataConnect, vars: GetSyllabusSubjectsVariables): QueryPromise<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;

interface GetSyllabusSubjectsRef {
  ...
  (dc: DataConnect, vars: GetSyllabusSubjectsVariables): QueryRef<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;
}
export const getSyllabusSubjectsRef: GetSyllabusSubjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSyllabusSubjectsRef:
```typescript
const name = getSyllabusSubjectsRef.operationName;
console.log(name);
```

### Variables
The `GetSyllabusSubjects` query requires an argument of type `GetSyllabusSubjectsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSyllabusSubjectsVariables {
  syllabusId: UUIDString;
}
```
### Return Type
Recall that executing the `GetSyllabusSubjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSyllabusSubjectsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSyllabusSubjectsData {
  syllabusSubjects: ({
    id: UUIDString;
    syllabusId: UUIDString;
    grade: number;
    subjectName: string;
  } & SyllabusSubject_Key)[];
}
```
### Using `GetSyllabusSubjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSyllabusSubjects, GetSyllabusSubjectsVariables } from '@vidyanexus/dataconnect';

// The `GetSyllabusSubjects` query requires an argument of type `GetSyllabusSubjectsVariables`:
const getSyllabusSubjectsVars: GetSyllabusSubjectsVariables = {
  syllabusId: ..., 
};

// Call the `getSyllabusSubjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSyllabusSubjects(getSyllabusSubjectsVars);
// Variables can be defined inline as well.
const { data } = await getSyllabusSubjects({ syllabusId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSyllabusSubjects(dataConnect, getSyllabusSubjectsVars);

console.log(data.syllabusSubjects);

// Or, you can use the `Promise` API.
getSyllabusSubjects(getSyllabusSubjectsVars).then((response) => {
  const data = response.data;
  console.log(data.syllabusSubjects);
});
```

### Using `GetSyllabusSubjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSyllabusSubjectsRef, GetSyllabusSubjectsVariables } from '@vidyanexus/dataconnect';

// The `GetSyllabusSubjects` query requires an argument of type `GetSyllabusSubjectsVariables`:
const getSyllabusSubjectsVars: GetSyllabusSubjectsVariables = {
  syllabusId: ..., 
};

// Call the `getSyllabusSubjectsRef()` function to get a reference to the query.
const ref = getSyllabusSubjectsRef(getSyllabusSubjectsVars);
// Variables can be defined inline as well.
const ref = getSyllabusSubjectsRef({ syllabusId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSyllabusSubjectsRef(dataConnect, getSyllabusSubjectsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.syllabusSubjects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.syllabusSubjects);
});
```

## GetSyllabusConfiguration
You can execute the `GetSyllabusConfiguration` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getSyllabusConfiguration(vars: GetSyllabusConfigurationVariables): QueryPromise<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;

interface GetSyllabusConfigurationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSyllabusConfigurationVariables): QueryRef<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;
}
export const getSyllabusConfigurationRef: GetSyllabusConfigurationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSyllabusConfiguration(dc: DataConnect, vars: GetSyllabusConfigurationVariables): QueryPromise<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;

interface GetSyllabusConfigurationRef {
  ...
  (dc: DataConnect, vars: GetSyllabusConfigurationVariables): QueryRef<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;
}
export const getSyllabusConfigurationRef: GetSyllabusConfigurationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSyllabusConfigurationRef:
```typescript
const name = getSyllabusConfigurationRef.operationName;
console.log(name);
```

### Variables
The `GetSyllabusConfiguration` query requires an argument of type `GetSyllabusConfigurationVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSyllabusConfigurationVariables {
  branchId: UUIDString;
  academicYearId: UUIDString;
}
```
### Return Type
Recall that executing the `GetSyllabusConfiguration` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSyllabusConfigurationData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSyllabusConfigurationData {
  syllabusBoards: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    isActive: boolean;
  } & SyllabusBoard_Key)[];
    schoolSyllabusConfigs: ({
      id: UUIDString;
      organizationId: UUIDString;
      branchId: UUIDString;
      syllabusId: UUIDString;
      academicYearId: UUIDString;
      syllabus: {
        id: UUIDString;
        name: string;
        description?: string | null;
      } & SyllabusBoard_Key;
    } & SchoolSyllabusConfig_Key)[];
      classes: ({
        id: UUIDString;
        grade: number;
        section: string;
        academicYearId: UUIDString;
        classTeacherId?: UUIDString | null;
        classTeacher?: {
          id: UUIDString;
          name: string;
          role: string;
        } & User_Key;
      } & SchoolClass_Key)[];
        classSubjects: ({
          id: UUIDString;
          classId: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
          isActive: boolean;
          schoolClass: {
            id: UUIDString;
            grade: number;
            section: string;
            academicYearId: UUIDString;
          } & SchoolClass_Key;
            teacher?: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
        } & ClassSubject_Key)[];
          teacherSubjects: ({
            id: UUIDString;
            teacherId: UUIDString;
            classId: UUIDString;
            classSubjectId?: UUIDString | null;
            subjectName: string;
            teacher: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
                teacherId?: UUIDString | null;
              } & ClassSubject_Key;
                schoolClass: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                  academicYearId: UUIDString;
                } & SchoolClass_Key;
          } & TeacherSubject_Key)[];
}
```
### Using `GetSyllabusConfiguration`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSyllabusConfiguration, GetSyllabusConfigurationVariables } from '@vidyanexus/dataconnect';

// The `GetSyllabusConfiguration` query requires an argument of type `GetSyllabusConfigurationVariables`:
const getSyllabusConfigurationVars: GetSyllabusConfigurationVariables = {
  branchId: ..., 
  academicYearId: ..., 
};

// Call the `getSyllabusConfiguration()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSyllabusConfiguration(getSyllabusConfigurationVars);
// Variables can be defined inline as well.
const { data } = await getSyllabusConfiguration({ branchId: ..., academicYearId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSyllabusConfiguration(dataConnect, getSyllabusConfigurationVars);

console.log(data.syllabusBoards);
console.log(data.schoolSyllabusConfigs);
console.log(data.classes);
console.log(data.classSubjects);
console.log(data.teacherSubjects);

// Or, you can use the `Promise` API.
getSyllabusConfiguration(getSyllabusConfigurationVars).then((response) => {
  const data = response.data;
  console.log(data.syllabusBoards);
  console.log(data.schoolSyllabusConfigs);
  console.log(data.classes);
  console.log(data.classSubjects);
  console.log(data.teacherSubjects);
});
```

### Using `GetSyllabusConfiguration`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSyllabusConfigurationRef, GetSyllabusConfigurationVariables } from '@vidyanexus/dataconnect';

// The `GetSyllabusConfiguration` query requires an argument of type `GetSyllabusConfigurationVariables`:
const getSyllabusConfigurationVars: GetSyllabusConfigurationVariables = {
  branchId: ..., 
  academicYearId: ..., 
};

// Call the `getSyllabusConfigurationRef()` function to get a reference to the query.
const ref = getSyllabusConfigurationRef(getSyllabusConfigurationVars);
// Variables can be defined inline as well.
const ref = getSyllabusConfigurationRef({ branchId: ..., academicYearId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSyllabusConfigurationRef(dataConnect, getSyllabusConfigurationVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.syllabusBoards);
console.log(data.schoolSyllabusConfigs);
console.log(data.classes);
console.log(data.classSubjects);
console.log(data.teacherSubjects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.syllabusBoards);
  console.log(data.schoolSyllabusConfigs);
  console.log(data.classes);
  console.log(data.classSubjects);
  console.log(data.teacherSubjects);
});
```

## GetSchoolSetupProgress
You can execute the `GetSchoolSetupProgress` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getSchoolSetupProgress(vars: GetSchoolSetupProgressVariables): QueryPromise<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;

interface GetSchoolSetupProgressRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSchoolSetupProgressVariables): QueryRef<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;
}
export const getSchoolSetupProgressRef: GetSchoolSetupProgressRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSchoolSetupProgress(dc: DataConnect, vars: GetSchoolSetupProgressVariables): QueryPromise<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;

interface GetSchoolSetupProgressRef {
  ...
  (dc: DataConnect, vars: GetSchoolSetupProgressVariables): QueryRef<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;
}
export const getSchoolSetupProgressRef: GetSchoolSetupProgressRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSchoolSetupProgressRef:
```typescript
const name = getSchoolSetupProgressRef.operationName;
console.log(name);
```

### Variables
The `GetSchoolSetupProgress` query requires an argument of type `GetSchoolSetupProgressVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSchoolSetupProgressVariables {
  branchId: UUIDString;
}
```
### Return Type
Recall that executing the `GetSchoolSetupProgress` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSchoolSetupProgressData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSchoolSetupProgressData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
    attendanceMode?: string | null;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      academicYearId: UUIDString;
      classTeacherId?: UUIDString | null;
    } & SchoolClass_Key)[];
      subjects: ({
        id: UUIDString;
        name: string;
      } & Subject_Key)[];
        schoolSyllabusConfigs: ({
          id: UUIDString;
          academicYearId: UUIDString;
          syllabusId: UUIDString;
          syllabus: {
            id: UUIDString;
            name: string;
          } & SyllabusBoard_Key;
        } & SchoolSyllabusConfig_Key)[];
          classSubjects: ({
            id: UUIDString;
            classId: UUIDString;
            subjectName: string;
            teacherId?: UUIDString | null;
          } & ClassSubject_Key)[];
            users: ({
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key)[];
              teacherSubjectAssignments: ({
                id: UUIDString;
                teacherId: UUIDString;
                subjectId: UUIDString;
              } & TeacherSubjectAssignment_Key)[];
                teacherClassAssignments: ({
                  id: UUIDString;
                  teacherId: UUIDString;
                  classId: UUIDString;
                } & TeacherClassAssignment_Key)[];
                  teacherSubjects: ({
                    id: UUIDString;
                    teacherId: UUIDString;
                    classId: UUIDString;
                    classSubjectId?: UUIDString | null;
                    subjectName: string;
                  } & TeacherSubject_Key)[];
                    students: ({
                      id: UUIDString;
                    } & Student_Key)[];
                      feeConfigs: ({
                        id: UUIDString;
                      } & FeeConfig_Key)[];
                        timetable: ({
                          id: UUIDString;
                        } & Timetable_Key)[];
                          holidays: ({
                            id: UUIDString;
                          } & Holiday_Key)[];
}
```
### Using `GetSchoolSetupProgress`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSchoolSetupProgress, GetSchoolSetupProgressVariables } from '@vidyanexus/dataconnect';

// The `GetSchoolSetupProgress` query requires an argument of type `GetSchoolSetupProgressVariables`:
const getSchoolSetupProgressVars: GetSchoolSetupProgressVariables = {
  branchId: ..., 
};

// Call the `getSchoolSetupProgress()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSchoolSetupProgress(getSchoolSetupProgressVars);
// Variables can be defined inline as well.
const { data } = await getSchoolSetupProgress({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSchoolSetupProgress(dataConnect, getSchoolSetupProgressVars);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.subjects);
console.log(data.schoolSyllabusConfigs);
console.log(data.classSubjects);
console.log(data.users);
console.log(data.teacherSubjectAssignments);
console.log(data.teacherClassAssignments);
console.log(data.teacherSubjects);
console.log(data.students);
console.log(data.feeConfigs);
console.log(data.timetable);
console.log(data.holidays);

// Or, you can use the `Promise` API.
getSchoolSetupProgress(getSchoolSetupProgressVars).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.subjects);
  console.log(data.schoolSyllabusConfigs);
  console.log(data.classSubjects);
  console.log(data.users);
  console.log(data.teacherSubjectAssignments);
  console.log(data.teacherClassAssignments);
  console.log(data.teacherSubjects);
  console.log(data.students);
  console.log(data.feeConfigs);
  console.log(data.timetable);
  console.log(data.holidays);
});
```

### Using `GetSchoolSetupProgress`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSchoolSetupProgressRef, GetSchoolSetupProgressVariables } from '@vidyanexus/dataconnect';

// The `GetSchoolSetupProgress` query requires an argument of type `GetSchoolSetupProgressVariables`:
const getSchoolSetupProgressVars: GetSchoolSetupProgressVariables = {
  branchId: ..., 
};

// Call the `getSchoolSetupProgressRef()` function to get a reference to the query.
const ref = getSchoolSetupProgressRef(getSchoolSetupProgressVars);
// Variables can be defined inline as well.
const ref = getSchoolSetupProgressRef({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSchoolSetupProgressRef(dataConnect, getSchoolSetupProgressVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.subjects);
console.log(data.schoolSyllabusConfigs);
console.log(data.classSubjects);
console.log(data.users);
console.log(data.teacherSubjectAssignments);
console.log(data.teacherClassAssignments);
console.log(data.teacherSubjects);
console.log(data.students);
console.log(data.feeConfigs);
console.log(data.timetable);
console.log(data.holidays);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.subjects);
  console.log(data.schoolSyllabusConfigs);
  console.log(data.classSubjects);
  console.log(data.users);
  console.log(data.teacherSubjectAssignments);
  console.log(data.teacherClassAssignments);
  console.log(data.teacherSubjects);
  console.log(data.students);
  console.log(data.feeConfigs);
  console.log(data.timetable);
  console.log(data.holidays);
});
```

## GetBranchStudents
You can execute the `GetBranchStudents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchStudents(vars: GetBranchStudentsVariables): QueryPromise<GetBranchStudentsData, GetBranchStudentsVariables>;

interface GetBranchStudentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchStudentsVariables): QueryRef<GetBranchStudentsData, GetBranchStudentsVariables>;
}
export const getBranchStudentsRef: GetBranchStudentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchStudents(dc: DataConnect, vars: GetBranchStudentsVariables): QueryPromise<GetBranchStudentsData, GetBranchStudentsVariables>;

interface GetBranchStudentsRef {
  ...
  (dc: DataConnect, vars: GetBranchStudentsVariables): QueryRef<GetBranchStudentsData, GetBranchStudentsVariables>;
}
export const getBranchStudentsRef: GetBranchStudentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchStudentsRef:
```typescript
const name = getBranchStudentsRef.operationName;
console.log(name);
```

### Variables
The `GetBranchStudents` query requires an argument of type `GetBranchStudentsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchStudentsVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetBranchStudents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchStudentsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchStudentsData {
  students: ({
    id: UUIDString;
    name: string;
    dob?: DateString | null;
    gender?: string | null;
    category?: string | null;
    admissionNumber?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    parentPhone?: string | null;
    parentEmail?: string | null;
    aadhaarNumber?: string | null;
    religion?: string | null;
    transferCertificateId?: string | null;
    previousSchool?: string | null;
    parentHighestQualification?: string | null;
    status: string;
    exitDate?: DateString | null;
    exitReason?: string | null;
    exitAcademicYear?: {
      id: UUIDString;
      name: string;
    } & AcademicYear_Key;
      classId: UUIDString;
      parentId?: UUIDString | null;
      schoolClass: {
        id: UUIDString;
        grade: number;
        section: string;
      } & SchoolClass_Key;
        parent?: {
          id: UUIDString;
          name: string;
          email: string;
          phone?: string | null;
        } & User_Key;
  } & Student_Key)[];
    studentLanguageSelections: ({
      id: UUIDString;
      studentId: UUIDString;
      languageOptionId: UUIDString;
      classSubjectId?: UUIDString | null;
      languageSlot: string;
      languageOption: {
        id: UUIDString;
        name: string;
        code?: string | null;
      } & LanguageOption_Key;
        classSubject?: {
          id: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
        } & ClassSubject_Key;
          student: {
            id: UUIDString;
            name: string;
            classId: UUIDString;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              academicYearId: UUIDString;
            } & SchoolClass_Key;
          } & Student_Key;
    } & StudentLanguageSelection_Key)[];
}
```
### Using `GetBranchStudents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchStudents, GetBranchStudentsVariables } from '@vidyanexus/dataconnect';

// The `GetBranchStudents` query requires an argument of type `GetBranchStudentsVariables`:
const getBranchStudentsVars: GetBranchStudentsVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getBranchStudents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchStudents(getBranchStudentsVars);
// Variables can be defined inline as well.
const { data } = await getBranchStudents({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchStudents(dataConnect, getBranchStudentsVars);

console.log(data.students);
console.log(data.studentLanguageSelections);

// Or, you can use the `Promise` API.
getBranchStudents(getBranchStudentsVars).then((response) => {
  const data = response.data;
  console.log(data.students);
  console.log(data.studentLanguageSelections);
});
```

### Using `GetBranchStudents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchStudentsRef, GetBranchStudentsVariables } from '@vidyanexus/dataconnect';

// The `GetBranchStudents` query requires an argument of type `GetBranchStudentsVariables`:
const getBranchStudentsVars: GetBranchStudentsVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getBranchStudentsRef()` function to get a reference to the query.
const ref = getBranchStudentsRef(getBranchStudentsVars);
// Variables can be defined inline as well.
const ref = getBranchStudentsRef({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchStudentsRef(dataConnect, getBranchStudentsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.students);
console.log(data.studentLanguageSelections);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.students);
  console.log(data.studentLanguageSelections);
});
```

## GetStudentPromotionWorkspace
You can execute the `GetStudentPromotionWorkspace` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getStudentPromotionWorkspace(vars: GetStudentPromotionWorkspaceVariables): QueryPromise<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;

interface GetStudentPromotionWorkspaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentPromotionWorkspaceVariables): QueryRef<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;
}
export const getStudentPromotionWorkspaceRef: GetStudentPromotionWorkspaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentPromotionWorkspace(dc: DataConnect, vars: GetStudentPromotionWorkspaceVariables): QueryPromise<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;

interface GetStudentPromotionWorkspaceRef {
  ...
  (dc: DataConnect, vars: GetStudentPromotionWorkspaceVariables): QueryRef<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;
}
export const getStudentPromotionWorkspaceRef: GetStudentPromotionWorkspaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentPromotionWorkspaceRef:
```typescript
const name = getStudentPromotionWorkspaceRef.operationName;
console.log(name);
```

### Variables
The `GetStudentPromotionWorkspace` query requires an argument of type `GetStudentPromotionWorkspaceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStudentPromotionWorkspaceVariables {
  branchId: UUIDString;
  sourceAcademicYearId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetStudentPromotionWorkspace` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentPromotionWorkspaceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetStudentPromotionWorkspaceData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      academicYearId: UUIDString;
      classTeacherId?: UUIDString | null;
      classTeacher?: {
        id: UUIDString;
        name: string;
      } & User_Key;
    } & SchoolClass_Key)[];
      students: ({
        id: UUIDString;
        name: string;
        dob?: DateString | null;
        status: string;
        classId: UUIDString;
        parentId?: UUIDString | null;
        schoolClass: {
          id: UUIDString;
          grade: number;
          section: string;
          academicYearId: UUIDString;
        } & SchoolClass_Key;
          parent?: {
            id: UUIDString;
            name: string;
            email: string;
            phone?: string | null;
            role: string;
          } & User_Key;
      } & Student_Key)[];
        studentAcademicRecords: ({
          id: UUIDString;
          studentId: UUIDString;
          academicYearId: UUIDString;
          fromClassId?: UUIDString | null;
          classId?: UUIDString | null;
          action: string;
          status: string;
          actionDate: DateString;
          notes?: string | null;
          student: {
            id: UUIDString;
            name: string;
          } & Student_Key;
            academicYear: {
              id: UUIDString;
              name: string;
            } & AcademicYear_Key;
              schoolClass?: {
                id: UUIDString;
                grade: number;
                section: string;
                academicYearId: UUIDString;
              } & SchoolClass_Key;
                previousClass?: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                  academicYearId: UUIDString;
                } & SchoolClass_Key;
                  creator: {
                    id: UUIDString;
                    name: string;
                  } & User_Key;
        } & StudentAcademicRecord_Key)[];
}
```
### Using `GetStudentPromotionWorkspace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentPromotionWorkspace, GetStudentPromotionWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetStudentPromotionWorkspace` query requires an argument of type `GetStudentPromotionWorkspaceVariables`:
const getStudentPromotionWorkspaceVars: GetStudentPromotionWorkspaceVariables = {
  branchId: ..., 
  sourceAcademicYearId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getStudentPromotionWorkspace()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentPromotionWorkspace(getStudentPromotionWorkspaceVars);
// Variables can be defined inline as well.
const { data } = await getStudentPromotionWorkspace({ branchId: ..., sourceAcademicYearId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentPromotionWorkspace(dataConnect, getStudentPromotionWorkspaceVars);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.students);
console.log(data.studentAcademicRecords);

// Or, you can use the `Promise` API.
getStudentPromotionWorkspace(getStudentPromotionWorkspaceVars).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.students);
  console.log(data.studentAcademicRecords);
});
```

### Using `GetStudentPromotionWorkspace`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentPromotionWorkspaceRef, GetStudentPromotionWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetStudentPromotionWorkspace` query requires an argument of type `GetStudentPromotionWorkspaceVariables`:
const getStudentPromotionWorkspaceVars: GetStudentPromotionWorkspaceVariables = {
  branchId: ..., 
  sourceAcademicYearId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getStudentPromotionWorkspaceRef()` function to get a reference to the query.
const ref = getStudentPromotionWorkspaceRef(getStudentPromotionWorkspaceVars);
// Variables can be defined inline as well.
const ref = getStudentPromotionWorkspaceRef({ branchId: ..., sourceAcademicYearId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentPromotionWorkspaceRef(dataConnect, getStudentPromotionWorkspaceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.students);
console.log(data.studentAcademicRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.students);
  console.log(data.studentAcademicRecords);
});
```

## GetStudentExitRecords
You can execute the `GetStudentExitRecords` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getStudentExitRecords(vars: GetStudentExitRecordsVariables): QueryPromise<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;

interface GetStudentExitRecordsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentExitRecordsVariables): QueryRef<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;
}
export const getStudentExitRecordsRef: GetStudentExitRecordsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentExitRecords(dc: DataConnect, vars: GetStudentExitRecordsVariables): QueryPromise<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;

interface GetStudentExitRecordsRef {
  ...
  (dc: DataConnect, vars: GetStudentExitRecordsVariables): QueryRef<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;
}
export const getStudentExitRecordsRef: GetStudentExitRecordsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentExitRecordsRef:
```typescript
const name = getStudentExitRecordsRef.operationName;
console.log(name);
```

### Variables
The `GetStudentExitRecords` query requires an argument of type `GetStudentExitRecordsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStudentExitRecordsVariables {
  branchId: UUIDString;
  academicYearId: UUIDString;
  status: string;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetStudentExitRecords` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentExitRecordsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetStudentExitRecordsData {
  studentAcademicRecords: ({
    id: UUIDString;
    studentId: UUIDString;
    academicYearId: UUIDString;
    fromClassId?: UUIDString | null;
    classId?: UUIDString | null;
    action: string;
    status: string;
    actionDate: DateString;
    notes?: string | null;
    student: {
      id: UUIDString;
      name: string;
      dob?: DateString | null;
      status: string;
      exitDate?: DateString | null;
      exitReason?: string | null;
      parent?: {
        id: UUIDString;
        name: string;
        email: string;
        phone?: string | null;
      } & User_Key;
    } & Student_Key;
      academicYear: {
        id: UUIDString;
        name: string;
      } & AcademicYear_Key;
        schoolClass?: {
          id: UUIDString;
          grade: number;
          section: string;
          academicYearId: UUIDString;
        } & SchoolClass_Key;
          previousClass?: {
            id: UUIDString;
            grade: number;
            section: string;
            academicYearId: UUIDString;
          } & SchoolClass_Key;
            creator: {
              id: UUIDString;
              name: string;
            } & User_Key;
  } & StudentAcademicRecord_Key)[];
}
```
### Using `GetStudentExitRecords`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentExitRecords, GetStudentExitRecordsVariables } from '@vidyanexus/dataconnect';

// The `GetStudentExitRecords` query requires an argument of type `GetStudentExitRecordsVariables`:
const getStudentExitRecordsVars: GetStudentExitRecordsVariables = {
  branchId: ..., 
  academicYearId: ..., 
  status: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getStudentExitRecords()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentExitRecords(getStudentExitRecordsVars);
// Variables can be defined inline as well.
const { data } = await getStudentExitRecords({ branchId: ..., academicYearId: ..., status: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentExitRecords(dataConnect, getStudentExitRecordsVars);

console.log(data.studentAcademicRecords);

// Or, you can use the `Promise` API.
getStudentExitRecords(getStudentExitRecordsVars).then((response) => {
  const data = response.data;
  console.log(data.studentAcademicRecords);
});
```

### Using `GetStudentExitRecords`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentExitRecordsRef, GetStudentExitRecordsVariables } from '@vidyanexus/dataconnect';

// The `GetStudentExitRecords` query requires an argument of type `GetStudentExitRecordsVariables`:
const getStudentExitRecordsVars: GetStudentExitRecordsVariables = {
  branchId: ..., 
  academicYearId: ..., 
  status: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getStudentExitRecordsRef()` function to get a reference to the query.
const ref = getStudentExitRecordsRef(getStudentExitRecordsVars);
// Variables can be defined inline as well.
const ref = getStudentExitRecordsRef({ branchId: ..., academicYearId: ..., status: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentExitRecordsRef(dataConnect, getStudentExitRecordsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studentAcademicRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studentAcademicRecords);
});
```

## GetClassStudents
You can execute the `GetClassStudents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getClassStudents(vars: GetClassStudentsVariables): QueryPromise<GetClassStudentsData, GetClassStudentsVariables>;

interface GetClassStudentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassStudentsVariables): QueryRef<GetClassStudentsData, GetClassStudentsVariables>;
}
export const getClassStudentsRef: GetClassStudentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getClassStudents(dc: DataConnect, vars: GetClassStudentsVariables): QueryPromise<GetClassStudentsData, GetClassStudentsVariables>;

interface GetClassStudentsRef {
  ...
  (dc: DataConnect, vars: GetClassStudentsVariables): QueryRef<GetClassStudentsData, GetClassStudentsVariables>;
}
export const getClassStudentsRef: GetClassStudentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getClassStudentsRef:
```typescript
const name = getClassStudentsRef.operationName;
console.log(name);
```

### Variables
The `GetClassStudents` query requires an argument of type `GetClassStudentsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetClassStudentsVariables {
  classId: UUIDString;
}
```
### Return Type
Recall that executing the `GetClassStudents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetClassStudentsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetClassStudentsData {
  students: ({
    id: UUIDString;
    name: string;
    dob?: DateString | null;
    parentId?: UUIDString | null;
  } & Student_Key)[];
}
```
### Using `GetClassStudents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getClassStudents, GetClassStudentsVariables } from '@vidyanexus/dataconnect';

// The `GetClassStudents` query requires an argument of type `GetClassStudentsVariables`:
const getClassStudentsVars: GetClassStudentsVariables = {
  classId: ..., 
};

// Call the `getClassStudents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getClassStudents(getClassStudentsVars);
// Variables can be defined inline as well.
const { data } = await getClassStudents({ classId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getClassStudents(dataConnect, getClassStudentsVars);

console.log(data.students);

// Or, you can use the `Promise` API.
getClassStudents(getClassStudentsVars).then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

### Using `GetClassStudents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getClassStudentsRef, GetClassStudentsVariables } from '@vidyanexus/dataconnect';

// The `GetClassStudents` query requires an argument of type `GetClassStudentsVariables`:
const getClassStudentsVars: GetClassStudentsVariables = {
  classId: ..., 
};

// Call the `getClassStudentsRef()` function to get a reference to the query.
const ref = getClassStudentsRef(getClassStudentsVars);
// Variables can be defined inline as well.
const ref = getClassStudentsRef({ classId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getClassStudentsRef(dataConnect, getClassStudentsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.students);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.students);
});
```

## GetPrincipalSetup
You can execute the `GetPrincipalSetup` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getPrincipalSetup(vars: GetPrincipalSetupVariables): QueryPromise<GetPrincipalSetupData, GetPrincipalSetupVariables>;

interface GetPrincipalSetupRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPrincipalSetupVariables): QueryRef<GetPrincipalSetupData, GetPrincipalSetupVariables>;
}
export const getPrincipalSetupRef: GetPrincipalSetupRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPrincipalSetup(dc: DataConnect, vars: GetPrincipalSetupVariables): QueryPromise<GetPrincipalSetupData, GetPrincipalSetupVariables>;

interface GetPrincipalSetupRef {
  ...
  (dc: DataConnect, vars: GetPrincipalSetupVariables): QueryRef<GetPrincipalSetupData, GetPrincipalSetupVariables>;
}
export const getPrincipalSetupRef: GetPrincipalSetupRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPrincipalSetupRef:
```typescript
const name = getPrincipalSetupRef.operationName;
console.log(name);
```

### Variables
The `GetPrincipalSetup` query requires an argument of type `GetPrincipalSetupVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPrincipalSetupVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetPrincipalSetup` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPrincipalSetupData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPrincipalSetupData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
    attendanceMode?: string | null;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      classTeacherId?: UUIDString | null;
      classTeacher?: {
        id: UUIDString;
        name: string;
      } & User_Key;
        academicYearId: UUIDString;
    } & SchoolClass_Key)[];
      subjects: ({
        id: UUIDString;
        name: string;
        organizationId: UUIDString;
        branchId: UUIDString;
        isActive: boolean;
      } & Subject_Key)[];
        schoolSyllabusConfigs: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          syllabusId: UUIDString;
          academicYearId: UUIDString;
          syllabus: {
            id: UUIDString;
            name: string;
            description?: string | null;
          } & SyllabusBoard_Key;
        } & SchoolSyllabusConfig_Key)[];
          classSubjects: ({
            id: UUIDString;
            classId: UUIDString;
            subjectName: string;
            teacherId?: UUIDString | null;
            isActive: boolean;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              academicYearId: UUIDString;
            } & SchoolClass_Key;
              teacher?: {
                id: UUIDString;
                name: string;
                role: string;
              } & User_Key;
          } & ClassSubject_Key)[];
            teacherSubjectAssignments: ({
              id: UUIDString;
              teacherId: UUIDString;
              subjectId: UUIDString;
              teacher: {
                id: UUIDString;
                name: string;
                role: string;
              } & User_Key;
                subject: {
                  id: UUIDString;
                  name: string;
                } & Subject_Key;
            } & TeacherSubjectAssignment_Key)[];
              teacherClassAssignments: ({
                id: UUIDString;
                teacherId: UUIDString;
                classId: UUIDString;
                teacher: {
                  id: UUIDString;
                  name: string;
                  role: string;
                } & User_Key;
                  schoolClass: {
                    id: UUIDString;
                    grade: number;
                    section: string;
                    academicYearId: UUIDString;
                  } & SchoolClass_Key;
              } & TeacherClassAssignment_Key)[];
                teacherSubjects: ({
                  id: UUIDString;
                  teacherId: UUIDString;
                  classId: UUIDString;
                  classSubjectId?: UUIDString | null;
                  subjectName: string;
                  teacher: {
                    id: UUIDString;
                    name: string;
                    role: string;
                  } & User_Key;
                    classSubject?: {
                      id: UUIDString;
                      subjectName: string;
                      teacherId?: UUIDString | null;
                    } & ClassSubject_Key;
                      schoolClass: {
                        id: UUIDString;
                        grade: number;
                        section: string;
                        academicYearId: UUIDString;
                      } & SchoolClass_Key;
                } & TeacherSubject_Key)[];
                  languageOptions: ({
                    id: UUIDString;
                    organizationId: UUIDString;
                    branchId: UUIDString;
                    name: string;
                    code?: string | null;
                    displayOrder: number;
                    isActive: boolean;
                    createdAt: TimestampString;
                  } & LanguageOption_Key)[];
                    gradeLanguageRules: ({
                      id: UUIDString;
                      organizationId: UUIDString;
                      branchId: UUIDString;
                      grade: number;
                      studentChoiceEnabled: boolean;
                      firstLanguageRequired: boolean;
                      secondLanguageRequired: boolean;
                      thirdLanguageEnabled: boolean;
                      thirdLanguageRequired: boolean;
                      createdAt: TimestampString;
                      updatedAt: TimestampString;
                    } & GradeLanguageRule_Key)[];
                      gradeLanguageRuleOptions: ({
                        id: UUIDString;
                        gradeLanguageRuleId: UUIDString;
                        languageOptionId: UUIDString;
                        languageSlot: string;
                        isDefault: boolean;
                        gradeLanguageRule: {
                          id: UUIDString;
                          grade: number;
                        } & GradeLanguageRule_Key;
                          languageOption: {
                            id: UUIDString;
                            name: string;
                            code?: string | null;
                          } & LanguageOption_Key;
                      } & GradeLanguageRuleOption_Key)[];
                        studentLanguageSelections: ({
                          id: UUIDString;
                          studentId: UUIDString;
                          languageOptionId: UUIDString;
                          classSubjectId?: UUIDString | null;
                          languageSlot: string;
                          student: {
                            id: UUIDString;
                            name: string;
                            classId: UUIDString;
                            schoolClass: {
                              id: UUIDString;
                              grade: number;
                              section: string;
                              academicYearId: UUIDString;
                            } & SchoolClass_Key;
                          } & Student_Key;
                            languageOption: {
                              id: UUIDString;
                              name: string;
                              code?: string | null;
                            } & LanguageOption_Key;
                              classSubject?: {
                                id: UUIDString;
                                subjectName: string;
                                teacherId?: UUIDString | null;
                              } & ClassSubject_Key;
                        } & StudentLanguageSelection_Key)[];
                          feeConfigs: ({
                            id: UUIDString;
                            name: string;
                            amount: number;
                            frequency: string;
                            isActive: boolean;
                          } & FeeConfig_Key)[];
                            feeStructures: ({
                              id: UUIDString;
                              name: string;
                              academicYearId?: UUIDString | null;
                              isActive: boolean;
                            } & FeeStructure_Key)[];
                              branchFeeSettings: ({
                                id: UUIDString;
                                organizationId: UUIDString;
                                branchId: UUIDString;
                                reminderOnlyMode: boolean;
                                closeRequiresPaid: boolean;
                                createdAt: TimestampString;
                                updatedAt: TimestampString;
                              } & BranchFeeSetting_Key)[];
                                holidays: ({
                                  id: UUIDString;
                                  title: string;
                                  date: DateString;
                                  description?: string | null;
                                } & Holiday_Key)[];
                                  events: ({
                                    id: UUIDString;
                                    title: string;
                                    description?: string | null;
                                    eventDate: DateString;
                                  } & Event_Key)[];
}
```
### Using `GetPrincipalSetup`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPrincipalSetup, GetPrincipalSetupVariables } from '@vidyanexus/dataconnect';

// The `GetPrincipalSetup` query requires an argument of type `GetPrincipalSetupVariables`:
const getPrincipalSetupVars: GetPrincipalSetupVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getPrincipalSetup()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPrincipalSetup(getPrincipalSetupVars);
// Variables can be defined inline as well.
const { data } = await getPrincipalSetup({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPrincipalSetup(dataConnect, getPrincipalSetupVars);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.subjects);
console.log(data.schoolSyllabusConfigs);
console.log(data.classSubjects);
console.log(data.teacherSubjectAssignments);
console.log(data.teacherClassAssignments);
console.log(data.teacherSubjects);
console.log(data.languageOptions);
console.log(data.gradeLanguageRules);
console.log(data.gradeLanguageRuleOptions);
console.log(data.studentLanguageSelections);
console.log(data.feeConfigs);
console.log(data.feeStructures);
console.log(data.branchFeeSettings);
console.log(data.holidays);
console.log(data.events);

// Or, you can use the `Promise` API.
getPrincipalSetup(getPrincipalSetupVars).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.subjects);
  console.log(data.schoolSyllabusConfigs);
  console.log(data.classSubjects);
  console.log(data.teacherSubjectAssignments);
  console.log(data.teacherClassAssignments);
  console.log(data.teacherSubjects);
  console.log(data.languageOptions);
  console.log(data.gradeLanguageRules);
  console.log(data.gradeLanguageRuleOptions);
  console.log(data.studentLanguageSelections);
  console.log(data.feeConfigs);
  console.log(data.feeStructures);
  console.log(data.branchFeeSettings);
  console.log(data.holidays);
  console.log(data.events);
});
```

### Using `GetPrincipalSetup`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPrincipalSetupRef, GetPrincipalSetupVariables } from '@vidyanexus/dataconnect';

// The `GetPrincipalSetup` query requires an argument of type `GetPrincipalSetupVariables`:
const getPrincipalSetupVars: GetPrincipalSetupVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getPrincipalSetupRef()` function to get a reference to the query.
const ref = getPrincipalSetupRef(getPrincipalSetupVars);
// Variables can be defined inline as well.
const ref = getPrincipalSetupRef({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPrincipalSetupRef(dataConnect, getPrincipalSetupVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.subjects);
console.log(data.schoolSyllabusConfigs);
console.log(data.classSubjects);
console.log(data.teacherSubjectAssignments);
console.log(data.teacherClassAssignments);
console.log(data.teacherSubjects);
console.log(data.languageOptions);
console.log(data.gradeLanguageRules);
console.log(data.gradeLanguageRuleOptions);
console.log(data.studentLanguageSelections);
console.log(data.feeConfigs);
console.log(data.feeStructures);
console.log(data.branchFeeSettings);
console.log(data.holidays);
console.log(data.events);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.subjects);
  console.log(data.schoolSyllabusConfigs);
  console.log(data.classSubjects);
  console.log(data.teacherSubjectAssignments);
  console.log(data.teacherClassAssignments);
  console.log(data.teacherSubjects);
  console.log(data.languageOptions);
  console.log(data.gradeLanguageRules);
  console.log(data.gradeLanguageRuleOptions);
  console.log(data.studentLanguageSelections);
  console.log(data.feeConfigs);
  console.log(data.feeStructures);
  console.log(data.branchFeeSettings);
  console.log(data.holidays);
  console.log(data.events);
});
```

## GetFeeManagementWorkspace
You can execute the `GetFeeManagementWorkspace` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getFeeManagementWorkspace(vars: GetFeeManagementWorkspaceVariables): QueryPromise<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;

interface GetFeeManagementWorkspaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFeeManagementWorkspaceVariables): QueryRef<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;
}
export const getFeeManagementWorkspaceRef: GetFeeManagementWorkspaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFeeManagementWorkspace(dc: DataConnect, vars: GetFeeManagementWorkspaceVariables): QueryPromise<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;

interface GetFeeManagementWorkspaceRef {
  ...
  (dc: DataConnect, vars: GetFeeManagementWorkspaceVariables): QueryRef<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;
}
export const getFeeManagementWorkspaceRef: GetFeeManagementWorkspaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFeeManagementWorkspaceRef:
```typescript
const name = getFeeManagementWorkspaceRef.operationName;
console.log(name);
```

### Variables
The `GetFeeManagementWorkspace` query requires an argument of type `GetFeeManagementWorkspaceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFeeManagementWorkspaceVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetFeeManagementWorkspace` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFeeManagementWorkspaceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetFeeManagementWorkspaceData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      academicYearId: UUIDString;
    } & SchoolClass_Key)[];
      students: ({
        id: UUIDString;
        name: string;
        admissionNumber?: string | null;
        parentPhone?: string | null;
        parentEmail?: string | null;
        classId: UUIDString;
        schoolClass: {
          id: UUIDString;
          grade: number;
          section: string;
          academicYearId: UUIDString;
        } & SchoolClass_Key;
          parent?: {
            id: UUIDString;
            name: string;
            email: string;
            phone?: string | null;
          } & User_Key;
      } & Student_Key)[];
        branchFeeSettings: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          reminderOnlyMode: boolean;
          closeRequiresPaid: boolean;
          createdAt: TimestampString;
          updatedAt: TimestampString;
        } & BranchFeeSetting_Key)[];
          feeStructures: ({
            id: UUIDString;
            organizationId: UUIDString;
            branchId: UUIDString;
            name: string;
            academicYearId?: UUIDString | null;
            isActive: boolean;
            createdAt: TimestampString;
            academicYear?: {
              id: UUIDString;
              name: string;
            } & AcademicYear_Key;
          } & FeeStructure_Key)[];
            feeComponents: ({
              id: UUIDString;
              feeStructureId: UUIDString;
              name: string;
              type: string;
              frequency: string;
            } & FeeComponent_Key)[];
              feeGradeMappings: ({
                id: UUIDString;
                feeStructureId: UUIDString;
                gradeFrom: number;
                gradeTo: number;
                totalAmount: number;
              } & FeeGradeMapping_Key)[];
                feeInstallments: ({
                  id: UUIDString;
                  feeStructureId: UUIDString;
                  name: string;
                  amount: number;
                  dueDate: DateString;
                } & FeeInstallment_Key)[];
                  feeDiscounts: ({
                    id: UUIDString;
                    studentId: UUIDString;
                    feeStructureId: UUIDString;
                    feeComponentId?: UUIDString | null;
                    discountType: string;
                    value: number;
                    reason: string;
                    appliesTo: string;
                    status: string;
                    createdAt: TimestampString;
                    student: {
                      id: UUIDString;
                      name: string;
                      admissionNumber?: string | null;
                    } & Student_Key;
                      feeStructure: {
                        id: UUIDString;
                        name: string;
                      } & FeeStructure_Key;
                        feeComponent?: {
                          id: UUIDString;
                          name: string;
                        } & FeeComponent_Key;
                  } & FeeDiscount_Key)[];
                    studentFeeAssignments: ({
                      id: UUIDString;
                      studentId: UUIDString;
                      feeStructureId: UUIDString;
                      totalAmount: number;
                      assignedDate: DateString;
                      student: {
                        id: UUIDString;
                        name: string;
                        admissionNumber?: string | null;
                        parentPhone?: string | null;
                        schoolClass: {
                          id: UUIDString;
                          grade: number;
                          section: string;
                          academicYearId: UUIDString;
                        } & SchoolClass_Key;
                      } & Student_Key;
                        feeStructure: {
                          id: UUIDString;
                          name: string;
                        } & FeeStructure_Key;
                    } & StudentFeeAssignment_Key)[];
                      nonAcademicFeeItems: ({
                        id: UUIDString;
                        organizationId: UUIDString;
                        branchId: UUIDString;
                        title: string;
                        amount: number;
                        dueDate: DateString;
                        category: string;
                        description?: string | null;
                        isActive: boolean;
                        createdAt: TimestampString;
                      } & NonAcademicFeeItem_Key)[];
                        nonAcademicFeeAssignments: ({
                          id: UUIDString;
                          studentId: UUIDString;
                          nonAcademicFeeItemId: UUIDString;
                          totalAmount: number;
                          assignedDate: DateString;
                          status: string;
                          paidDate?: DateString | null;
                          closedAt?: TimestampString | null;
                          statusNote?: string | null;
                          updatedAt: TimestampString;
                          student: {
                            id: UUIDString;
                            name: string;
                            admissionNumber?: string | null;
                            parentPhone?: string | null;
                            schoolClass: {
                              id: UUIDString;
                              grade: number;
                              section: string;
                              academicYearId: UUIDString;
                            } & SchoolClass_Key;
                          } & Student_Key;
                            nonAcademicFeeItem: {
                              id: UUIDString;
                              title: string;
                              amount: number;
                              dueDate: DateString;
                              category: string;
                            } & NonAcademicFeeItem_Key;
                        } & NonAcademicFeeAssignment_Key)[];
                          feePayments: ({
                            id: UUIDString;
                            studentId: UUIDString;
                            amountPaid: number;
                            paymentDate: DateString;
                            paymentMode: string;
                            reference?: string | null;
                            student: {
                              id: UUIDString;
                              name: string;
                            } & Student_Key;
                          } & FeePayment_Key)[];
                            feeReceipts: ({
                              id: UUIDString;
                              organizationId: UUIDString;
                              branchId: UUIDString;
                              studentId: UUIDString;
                              feePaymentId: UUIDString;
                              receiptNumber: string;
                              status: string;
                              feeTitle: string;
                              feeCategory: string;
                              subtotalAmount: number;
                              discountAmount: number;
                              paidAmount: number;
                              balanceAfterPayment: number;
                              paymentMode: string;
                              paymentReference?: string | null;
                              receiptMetadata?: string | null;
                              issuedBy: UUIDString;
                              issuedAt: TimestampString;
                              downloadedAt?: TimestampString | null;
                              student: {
                                id: UUIDString;
                                name: string;
                                admissionNumber?: string | null;
                                parentPhone?: string | null;
                                schoolClass: {
                                  id: UUIDString;
                                  grade: number;
                                  section: string;
                                  academicYearId: UUIDString;
                                } & SchoolClass_Key;
                              } & Student_Key;
                                feePayment: {
                                  id: UUIDString;
                                  amountPaid: number;
                                  paymentDate: DateString;
                                  paymentMode: string;
                                  reference?: string | null;
                                } & FeePayment_Key;
                                  issuer: {
                                    id: UUIDString;
                                    name: string;
                                  } & User_Key;
                            } & FeeReceipt_Key)[];
                              paymentGatewayReconciliations: ({
                                id: UUIDString;
                                organizationId: UUIDString;
                                branchId: UUIDString;
                                feePaymentId: UUIDString;
                                provider: string;
                                providerOrderId?: string | null;
                                providerPaymentId?: string | null;
                                externalReference?: string | null;
                                expectedAmount: number;
                                receivedAmount?: number | null;
                                currency: string;
                                status: string;
                                reconciledBy?: UUIDString | null;
                                reconciledAt?: TimestampString | null;
                                createdAt: TimestampString;
                                updatedAt: TimestampString;
                              } & PaymentGatewayReconciliation_Key)[];
                                feeReminders: ({
                                  id: UUIDString;
                                  studentId: UUIDString;
                                  message: string;
                                  sentAt: TimestampString;
                                  category: string;
                                  status: string;
                                  student: {
                                    id: UUIDString;
                                    name: string;
                                    parentPhone?: string | null;
                                  } & Student_Key;
                                } & FeeReminder_Key)[];
}
```
### Using `GetFeeManagementWorkspace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFeeManagementWorkspace, GetFeeManagementWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetFeeManagementWorkspace` query requires an argument of type `GetFeeManagementWorkspaceVariables`:
const getFeeManagementWorkspaceVars: GetFeeManagementWorkspaceVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getFeeManagementWorkspace()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFeeManagementWorkspace(getFeeManagementWorkspaceVars);
// Variables can be defined inline as well.
const { data } = await getFeeManagementWorkspace({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFeeManagementWorkspace(dataConnect, getFeeManagementWorkspaceVars);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.students);
console.log(data.branchFeeSettings);
console.log(data.feeStructures);
console.log(data.feeComponents);
console.log(data.feeGradeMappings);
console.log(data.feeInstallments);
console.log(data.feeDiscounts);
console.log(data.studentFeeAssignments);
console.log(data.nonAcademicFeeItems);
console.log(data.nonAcademicFeeAssignments);
console.log(data.feePayments);
console.log(data.feeReceipts);
console.log(data.paymentGatewayReconciliations);
console.log(data.feeReminders);

// Or, you can use the `Promise` API.
getFeeManagementWorkspace(getFeeManagementWorkspaceVars).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.students);
  console.log(data.branchFeeSettings);
  console.log(data.feeStructures);
  console.log(data.feeComponents);
  console.log(data.feeGradeMappings);
  console.log(data.feeInstallments);
  console.log(data.feeDiscounts);
  console.log(data.studentFeeAssignments);
  console.log(data.nonAcademicFeeItems);
  console.log(data.nonAcademicFeeAssignments);
  console.log(data.feePayments);
  console.log(data.feeReceipts);
  console.log(data.paymentGatewayReconciliations);
  console.log(data.feeReminders);
});
```

### Using `GetFeeManagementWorkspace`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFeeManagementWorkspaceRef, GetFeeManagementWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetFeeManagementWorkspace` query requires an argument of type `GetFeeManagementWorkspaceVariables`:
const getFeeManagementWorkspaceVars: GetFeeManagementWorkspaceVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getFeeManagementWorkspaceRef()` function to get a reference to the query.
const ref = getFeeManagementWorkspaceRef(getFeeManagementWorkspaceVars);
// Variables can be defined inline as well.
const ref = getFeeManagementWorkspaceRef({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFeeManagementWorkspaceRef(dataConnect, getFeeManagementWorkspaceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.academicYears);
console.log(data.classes);
console.log(data.students);
console.log(data.branchFeeSettings);
console.log(data.feeStructures);
console.log(data.feeComponents);
console.log(data.feeGradeMappings);
console.log(data.feeInstallments);
console.log(data.feeDiscounts);
console.log(data.studentFeeAssignments);
console.log(data.nonAcademicFeeItems);
console.log(data.nonAcademicFeeAssignments);
console.log(data.feePayments);
console.log(data.feeReceipts);
console.log(data.paymentGatewayReconciliations);
console.log(data.feeReminders);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYears);
  console.log(data.classes);
  console.log(data.students);
  console.log(data.branchFeeSettings);
  console.log(data.feeStructures);
  console.log(data.feeComponents);
  console.log(data.feeGradeMappings);
  console.log(data.feeInstallments);
  console.log(data.feeDiscounts);
  console.log(data.studentFeeAssignments);
  console.log(data.nonAcademicFeeItems);
  console.log(data.nonAcademicFeeAssignments);
  console.log(data.feePayments);
  console.log(data.feeReceipts);
  console.log(data.paymentGatewayReconciliations);
  console.log(data.feeReminders);
});
```

## GetBranchTimetable
You can execute the `GetBranchTimetable` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchTimetable(vars: GetBranchTimetableVariables): QueryPromise<GetBranchTimetableData, GetBranchTimetableVariables>;

interface GetBranchTimetableRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchTimetableVariables): QueryRef<GetBranchTimetableData, GetBranchTimetableVariables>;
}
export const getBranchTimetableRef: GetBranchTimetableRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchTimetable(dc: DataConnect, vars: GetBranchTimetableVariables): QueryPromise<GetBranchTimetableData, GetBranchTimetableVariables>;

interface GetBranchTimetableRef {
  ...
  (dc: DataConnect, vars: GetBranchTimetableVariables): QueryRef<GetBranchTimetableData, GetBranchTimetableVariables>;
}
export const getBranchTimetableRef: GetBranchTimetableRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchTimetableRef:
```typescript
const name = getBranchTimetableRef.operationName;
console.log(name);
```

### Variables
The `GetBranchTimetable` query requires an argument of type `GetBranchTimetableVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchTimetableVariables {
  branchId: UUIDString;
}
```
### Return Type
Recall that executing the `GetBranchTimetable` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchTimetableData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchTimetableData {
  timetable: ({
    id: UUIDString;
    classId: UUIDString;
    dayOfWeek: number;
    periodNumber: number;
    classSubjectId?: UUIDString | null;
    subjectId?: UUIDString | null;
    subject: string;
    teacherId: UUIDString;
    topic?: string | null;
    schoolClass: {
      grade: number;
      section: string;
    };
      classSubject?: {
        id: UUIDString;
        subjectName: string;
        teacherId?: UUIDString | null;
      } & ClassSubject_Key;
        subjectRef?: {
          id: UUIDString;
          name: string;
        } & Subject_Key;
          teacher: {
            id: UUIDString;
            name: string;
          } & User_Key;
  } & Timetable_Key)[];
}
```
### Using `GetBranchTimetable`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchTimetable, GetBranchTimetableVariables } from '@vidyanexus/dataconnect';

// The `GetBranchTimetable` query requires an argument of type `GetBranchTimetableVariables`:
const getBranchTimetableVars: GetBranchTimetableVariables = {
  branchId: ..., 
};

// Call the `getBranchTimetable()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchTimetable(getBranchTimetableVars);
// Variables can be defined inline as well.
const { data } = await getBranchTimetable({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchTimetable(dataConnect, getBranchTimetableVars);

console.log(data.timetable);

// Or, you can use the `Promise` API.
getBranchTimetable(getBranchTimetableVars).then((response) => {
  const data = response.data;
  console.log(data.timetable);
});
```

### Using `GetBranchTimetable`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchTimetableRef, GetBranchTimetableVariables } from '@vidyanexus/dataconnect';

// The `GetBranchTimetable` query requires an argument of type `GetBranchTimetableVariables`:
const getBranchTimetableVars: GetBranchTimetableVariables = {
  branchId: ..., 
};

// Call the `getBranchTimetableRef()` function to get a reference to the query.
const ref = getBranchTimetableRef(getBranchTimetableVars);
// Variables can be defined inline as well.
const ref = getBranchTimetableRef({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchTimetableRef(dataConnect, getBranchTimetableVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.timetable);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.timetable);
});
```

## GetClassDailyFeed
You can execute the `GetClassDailyFeed` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getClassDailyFeed(vars: GetClassDailyFeedVariables): QueryPromise<GetClassDailyFeedData, GetClassDailyFeedVariables>;

interface GetClassDailyFeedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassDailyFeedVariables): QueryRef<GetClassDailyFeedData, GetClassDailyFeedVariables>;
}
export const getClassDailyFeedRef: GetClassDailyFeedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getClassDailyFeed(dc: DataConnect, vars: GetClassDailyFeedVariables): QueryPromise<GetClassDailyFeedData, GetClassDailyFeedVariables>;

interface GetClassDailyFeedRef {
  ...
  (dc: DataConnect, vars: GetClassDailyFeedVariables): QueryRef<GetClassDailyFeedData, GetClassDailyFeedVariables>;
}
export const getClassDailyFeedRef: GetClassDailyFeedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getClassDailyFeedRef:
```typescript
const name = getClassDailyFeedRef.operationName;
console.log(name);
```

### Variables
The `GetClassDailyFeed` query requires an argument of type `GetClassDailyFeedVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetClassDailyFeedVariables {
  classId: UUIDString;
  date: DateString;
  dayOfWeek: number;
  studentLimit?: number;
}
```
### Return Type
Recall that executing the `GetClassDailyFeed` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetClassDailyFeedData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetClassDailyFeedData {
  classes: ({
    id: UUIDString;
    grade: number;
    section: string;
    branchId: UUIDString;
    academicYearId: UUIDString;
    classTeacherId?: UUIDString | null;
    classTeacher?: {
      id: UUIDString;
      name: string;
      role: string;
    } & User_Key;
  } & SchoolClass_Key)[];
    students: ({
      id: UUIDString;
      name: string;
      dob?: DateString | null;
      admissionNumber?: string | null;
      parentId?: UUIDString | null;
      parent?: {
        id: UUIDString;
        name: string;
        phone?: string | null;
        email: string;
      } & User_Key;
    } & Student_Key)[];
      studentLanguageSelections: ({
        id: UUIDString;
        studentId: UUIDString;
        languageOptionId: UUIDString;
        classSubjectId?: UUIDString | null;
        languageSlot: string;
        student: {
          id: UUIDString;
          name: string;
          classId: UUIDString;
        } & Student_Key;
          languageOption: {
            id: UUIDString;
            name: string;
            code?: string | null;
          } & LanguageOption_Key;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
      } & StudentLanguageSelection_Key)[];
        classSubjects: ({
          id: UUIDString;
          classId: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
          teacher?: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
        } & ClassSubject_Key)[];
          timetable: ({
            id: UUIDString;
            classId: UUIDString;
            dayOfWeek: number;
            periodNumber: number;
            classSubjectId?: UUIDString | null;
            subjectId?: UUIDString | null;
            subject: string;
            topic?: string | null;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
              subjectRef?: {
                id: UUIDString;
                name: string;
              } & Subject_Key;
                schoolClass: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                  branchId: UUIDString;
                  classTeacherId?: UUIDString | null;
                } & SchoolClass_Key;
                  teacher: {
                    id: UUIDString;
                    name: string;
                    role: string;
                  } & User_Key;
          } & Timetable_Key)[];
            classWindowEntries: ({
              id: UUIDString;
              classId: UUIDString;
              date: DateString;
              periodNumber: number;
              classSubjectId?: UUIDString | null;
              subjectId?: UUIDString | null;
              subject: string;
              description: string;
              createdBy: UUIDString;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
                teacherId?: UUIDString | null;
              } & ClassSubject_Key;
                creator: {
                  id: UUIDString;
                  name: string;
                  role: string;
                } & User_Key;
            } & ClassWindowEntry_Key)[];
              assignments: ({
                id: UUIDString;
                classId: UUIDString;
                classSubjectId?: UUIDString | null;
                subjectId?: UUIDString | null;
                title: string;
                description?: string | null;
                fileUrl?: string | null;
                dueDate?: DateString | null;
                classSubject?: {
                  id: UUIDString;
                  subjectName: string;
                  teacherId?: UUIDString | null;
                } & ClassSubject_Key;
                  subjectRef?: {
                    id: UUIDString;
                    name: string;
                  } & Subject_Key;
              } & Assignment_Key)[];
}
```
### Using `GetClassDailyFeed`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getClassDailyFeed, GetClassDailyFeedVariables } from '@vidyanexus/dataconnect';

// The `GetClassDailyFeed` query requires an argument of type `GetClassDailyFeedVariables`:
const getClassDailyFeedVars: GetClassDailyFeedVariables = {
  classId: ..., 
  date: ..., 
  dayOfWeek: ..., 
  studentLimit: ..., // optional
};

// Call the `getClassDailyFeed()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getClassDailyFeed(getClassDailyFeedVars);
// Variables can be defined inline as well.
const { data } = await getClassDailyFeed({ classId: ..., date: ..., dayOfWeek: ..., studentLimit: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getClassDailyFeed(dataConnect, getClassDailyFeedVars);

console.log(data.classes);
console.log(data.students);
console.log(data.studentLanguageSelections);
console.log(data.classSubjects);
console.log(data.timetable);
console.log(data.classWindowEntries);
console.log(data.assignments);

// Or, you can use the `Promise` API.
getClassDailyFeed(getClassDailyFeedVars).then((response) => {
  const data = response.data;
  console.log(data.classes);
  console.log(data.students);
  console.log(data.studentLanguageSelections);
  console.log(data.classSubjects);
  console.log(data.timetable);
  console.log(data.classWindowEntries);
  console.log(data.assignments);
});
```

### Using `GetClassDailyFeed`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getClassDailyFeedRef, GetClassDailyFeedVariables } from '@vidyanexus/dataconnect';

// The `GetClassDailyFeed` query requires an argument of type `GetClassDailyFeedVariables`:
const getClassDailyFeedVars: GetClassDailyFeedVariables = {
  classId: ..., 
  date: ..., 
  dayOfWeek: ..., 
  studentLimit: ..., // optional
};

// Call the `getClassDailyFeedRef()` function to get a reference to the query.
const ref = getClassDailyFeedRef(getClassDailyFeedVars);
// Variables can be defined inline as well.
const ref = getClassDailyFeedRef({ classId: ..., date: ..., dayOfWeek: ..., studentLimit: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getClassDailyFeedRef(dataConnect, getClassDailyFeedVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.classes);
console.log(data.students);
console.log(data.studentLanguageSelections);
console.log(data.classSubjects);
console.log(data.timetable);
console.log(data.classWindowEntries);
console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.classes);
  console.log(data.students);
  console.log(data.studentLanguageSelections);
  console.log(data.classSubjects);
  console.log(data.timetable);
  console.log(data.classWindowEntries);
  console.log(data.assignments);
});
```

## GetTeacherWorkspace
You can execute the `GetTeacherWorkspace` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getTeacherWorkspace(vars: GetTeacherWorkspaceVariables): QueryPromise<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;

interface GetTeacherWorkspaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTeacherWorkspaceVariables): QueryRef<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;
}
export const getTeacherWorkspaceRef: GetTeacherWorkspaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTeacherWorkspace(dc: DataConnect, vars: GetTeacherWorkspaceVariables): QueryPromise<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;

interface GetTeacherWorkspaceRef {
  ...
  (dc: DataConnect, vars: GetTeacherWorkspaceVariables): QueryRef<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;
}
export const getTeacherWorkspaceRef: GetTeacherWorkspaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTeacherWorkspaceRef:
```typescript
const name = getTeacherWorkspaceRef.operationName;
console.log(name);
```

### Variables
The `GetTeacherWorkspace` query requires an argument of type `GetTeacherWorkspaceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTeacherWorkspaceVariables {
  date: DateString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetTeacherWorkspace` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTeacherWorkspaceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTeacherWorkspaceData {
  users: ({
    id: UUIDString;
    name: string;
    role: string;
    phone?: string | null;
    branchId?: UUIDString | null;
  } & User_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key)[];
      timetable: ({
        id: UUIDString;
        classId: UUIDString;
        dayOfWeek: number;
        periodNumber: number;
        classSubjectId?: UUIDString | null;
        subjectId?: UUIDString | null;
        subject: string;
        topic?: string | null;
        classSubject?: {
          id: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
        } & ClassSubject_Key;
          subjectRef?: {
            id: UUIDString;
            name: string;
          } & Subject_Key;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              classTeacherId?: UUIDString | null;
            } & SchoolClass_Key;
      } & Timetable_Key)[];
        teacherSubjects: ({
          id: UUIDString;
          teacherId: UUIDString;
          classId: UUIDString;
          classSubjectId?: UUIDString | null;
          subjectName: string;
          schoolClass: {
            id: UUIDString;
            grade: number;
            section: string;
          } & SchoolClass_Key;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
        } & TeacherSubject_Key)[];
          assignments: ({
            id: UUIDString;
            classId: UUIDString;
            classSubjectId?: UUIDString | null;
            subjectId?: UUIDString | null;
            title: string;
            description?: string | null;
            fileUrl?: string | null;
            dueDate?: DateString | null;
          } & Assignment_Key)[];
            classWindowEntries: ({
              id: UUIDString;
              classId: UUIDString;
              date: DateString;
              periodNumber: number;
              classSubjectId?: UUIDString | null;
              subjectId?: UUIDString | null;
              subject: string;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
              } & ClassSubject_Key;
                description: string;
            } & ClassWindowEntry_Key)[];
}
```
### Using `GetTeacherWorkspace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTeacherWorkspace, GetTeacherWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetTeacherWorkspace` query requires an argument of type `GetTeacherWorkspaceVariables`:
const getTeacherWorkspaceVars: GetTeacherWorkspaceVariables = {
  date: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getTeacherWorkspace()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTeacherWorkspace(getTeacherWorkspaceVars);
// Variables can be defined inline as well.
const { data } = await getTeacherWorkspace({ date: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTeacherWorkspace(dataConnect, getTeacherWorkspaceVars);

console.log(data.users);
console.log(data.classes);
console.log(data.timetable);
console.log(data.teacherSubjects);
console.log(data.assignments);
console.log(data.classWindowEntries);

// Or, you can use the `Promise` API.
getTeacherWorkspace(getTeacherWorkspaceVars).then((response) => {
  const data = response.data;
  console.log(data.users);
  console.log(data.classes);
  console.log(data.timetable);
  console.log(data.teacherSubjects);
  console.log(data.assignments);
  console.log(data.classWindowEntries);
});
```

### Using `GetTeacherWorkspace`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTeacherWorkspaceRef, GetTeacherWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetTeacherWorkspace` query requires an argument of type `GetTeacherWorkspaceVariables`:
const getTeacherWorkspaceVars: GetTeacherWorkspaceVariables = {
  date: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getTeacherWorkspaceRef()` function to get a reference to the query.
const ref = getTeacherWorkspaceRef(getTeacherWorkspaceVars);
// Variables can be defined inline as well.
const ref = getTeacherWorkspaceRef({ date: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTeacherWorkspaceRef(dataConnect, getTeacherWorkspaceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);
console.log(data.classes);
console.log(data.timetable);
console.log(data.teacherSubjects);
console.log(data.assignments);
console.log(data.classWindowEntries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
  console.log(data.classes);
  console.log(data.timetable);
  console.log(data.teacherSubjects);
  console.log(data.assignments);
  console.log(data.classWindowEntries);
});
```

## GetParentWorkspace
You can execute the `GetParentWorkspace` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getParentWorkspace(vars: GetParentWorkspaceVariables): QueryPromise<GetParentWorkspaceData, GetParentWorkspaceVariables>;

interface GetParentWorkspaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetParentWorkspaceVariables): QueryRef<GetParentWorkspaceData, GetParentWorkspaceVariables>;
}
export const getParentWorkspaceRef: GetParentWorkspaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getParentWorkspace(dc: DataConnect, vars: GetParentWorkspaceVariables): QueryPromise<GetParentWorkspaceData, GetParentWorkspaceVariables>;

interface GetParentWorkspaceRef {
  ...
  (dc: DataConnect, vars: GetParentWorkspaceVariables): QueryRef<GetParentWorkspaceData, GetParentWorkspaceVariables>;
}
export const getParentWorkspaceRef: GetParentWorkspaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getParentWorkspaceRef:
```typescript
const name = getParentWorkspaceRef.operationName;
console.log(name);
```

### Variables
The `GetParentWorkspace` query requires an argument of type `GetParentWorkspaceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetParentWorkspaceVariables {
  date: DateString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetParentWorkspace` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetParentWorkspaceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetParentWorkspaceData {
  students: ({
    id: UUIDString;
    name: string;
    dob?: DateString | null;
    classId: UUIDString;
    schoolClass: {
      id: UUIDString;
      grade: number;
      section: string;
      branchId: UUIDString;
    } & SchoolClass_Key;
  } & Student_Key)[];
    studentLanguageSelections: ({
      id: UUIDString;
      studentId: UUIDString;
      languageOptionId: UUIDString;
      classSubjectId?: UUIDString | null;
      languageSlot: string;
      languageOption: {
        id: UUIDString;
        name: string;
        code?: string | null;
      } & LanguageOption_Key;
        classSubject?: {
          id: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
        } & ClassSubject_Key;
    } & StudentLanguageSelection_Key)[];
      attendance: ({
        id: UUIDString;
        studentId: UUIDString;
        classId: UUIDString;
        date: DateString;
        status: string;
      } & Attendance_Key)[];
        marks: ({
          id: UUIDString;
          studentId: UUIDString;
          classSubjectId?: UUIDString | null;
          subjectId?: UUIDString | null;
          subject: string;
          examType: string;
          marks: number;
          maxMarks?: number | null;
          classSubject?: {
            id: UUIDString;
            subjectName: string;
          } & ClassSubject_Key;
        } & Mark_Key)[];
          studentFeeAssignments: ({
            id: UUIDString;
            studentId: UUIDString;
            feeStructureId: UUIDString;
            totalAmount: number;
            assignedDate: DateString;
            feeStructure: {
              id: UUIDString;
              name: string;
            } & FeeStructure_Key;
          } & StudentFeeAssignment_Key)[];
            feeDiscounts: ({
              id: UUIDString;
              studentId: UUIDString;
              feeStructureId: UUIDString;
              feeComponentId?: UUIDString | null;
              discountType: string;
              value: number;
              reason: string;
              appliesTo: string;
              status: string;
              feeStructure: {
                id: UUIDString;
                name: string;
              } & FeeStructure_Key;
                feeComponent?: {
                  id: UUIDString;
                  name: string;
                } & FeeComponent_Key;
            } & FeeDiscount_Key)[];
              nonAcademicFeeAssignments: ({
                id: UUIDString;
                studentId: UUIDString;
                nonAcademicFeeItemId: UUIDString;
                totalAmount: number;
                assignedDate: DateString;
                status: string;
                paidDate?: DateString | null;
                closedAt?: TimestampString | null;
                statusNote?: string | null;
                updatedAt: TimestampString;
                nonAcademicFeeItem: {
                  id: UUIDString;
                  title: string;
                  amount: number;
                  dueDate: DateString;
                  category: string;
                  description?: string | null;
                } & NonAcademicFeeItem_Key;
              } & NonAcademicFeeAssignment_Key)[];
                feePayments: ({
                  id: UUIDString;
                  studentId: UUIDString;
                  amountPaid: number;
                  paymentDate: DateString;
                  paymentMode: string;
                  reference?: string | null;
                } & FeePayment_Key)[];
                  feeReceipts: ({
                    id: UUIDString;
                    organizationId: UUIDString;
                    branchId: UUIDString;
                    studentId: UUIDString;
                    feePaymentId: UUIDString;
                    receiptNumber: string;
                    status: string;
                    feeTitle: string;
                    feeCategory: string;
                    subtotalAmount: number;
                    discountAmount: number;
                    paidAmount: number;
                    balanceAfterPayment: number;
                    paymentMode: string;
                    paymentReference?: string | null;
                    receiptMetadata?: string | null;
                    issuedBy: UUIDString;
                    issuedAt: TimestampString;
                    downloadedAt?: TimestampString | null;
                    student: {
                      id: UUIDString;
                      name: string;
                      admissionNumber?: string | null;
                      schoolClass: {
                        id: UUIDString;
                        grade: number;
                        section: string;
                        academicYearId: UUIDString;
                      } & SchoolClass_Key;
                    } & Student_Key;
                      feePayment: {
                        id: UUIDString;
                        amountPaid: number;
                        paymentDate: DateString;
                        paymentMode: string;
                        reference?: string | null;
                      } & FeePayment_Key;
                        issuer: {
                          id: UUIDString;
                          name: string;
                        } & User_Key;
                  } & FeeReceipt_Key)[];
                    feeReminders: ({
                      id: UUIDString;
                      studentId: UUIDString;
                      message: string;
                      sentAt: TimestampString;
                      category: string;
                      status: string;
                    } & FeeReminder_Key)[];
                      notifications: ({
                        id: UUIDString;
                        title: string;
                        message: string;
                        type: string;
                        classId?: UUIDString | null;
                        studentId?: UUIDString | null;
                        clickAction?: string | null;
                        metadata?: string | null;
                        isRead: boolean;
                        createdAt: TimestampString;
                      } & Notification_Key)[];
                        leaveRequests: ({
                          id: UUIDString;
                          organizationId: UUIDString;
                          branchId: UUIDString;
                          studentId?: UUIDString | null;
                          classId?: UUIDString | null;
                          requesterId: UUIDString;
                          approverId?: UUIDString | null;
                          leaveType: string;
                          fromDate: DateString;
                          toDate: DateString;
                          reason: string;
                          status: string;
                          approverComment?: string | null;
                          createdAt: TimestampString;
                          student?: {
                            id: UUIDString;
                            name: string;
                            schoolClass: {
                              id: UUIDString;
                              grade: number;
                              section: string;
                            } & SchoolClass_Key;
                          } & Student_Key;
                            approver?: {
                              id: UUIDString;
                              name: string;
                              role: string;
                            } & User_Key;
                        } & LeaveRequest_Key)[];
                          academicFeeEntries: ({
                            id: UUIDString;
                            studentId: UUIDString;
                            classId?: UUIDString | null;
                            name: string;
                            amount: number;
                            dueDate: DateString;
                            status: string;
                            paidDate?: DateString | null;
                            closedAt?: TimestampString | null;
                            statusNote?: string | null;
                            createdAt: TimestampString;
                            updatedAt: TimestampString;
                            academicYear: {
                              id: UUIDString;
                              name: string;
                            } & AcademicYear_Key;
                              student: {
                                id: UUIDString;
                                name: string;
                                schoolClass: {
                                  id: UUIDString;
                                  grade: number;
                                  section: string;
                                } & SchoolClass_Key;
                              } & Student_Key;
                          } & AcademicFeeEntry_Key)[];
}
```
### Using `GetParentWorkspace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getParentWorkspace, GetParentWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetParentWorkspace` query requires an argument of type `GetParentWorkspaceVariables`:
const getParentWorkspaceVars: GetParentWorkspaceVariables = {
  date: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getParentWorkspace()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getParentWorkspace(getParentWorkspaceVars);
// Variables can be defined inline as well.
const { data } = await getParentWorkspace({ date: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getParentWorkspace(dataConnect, getParentWorkspaceVars);

console.log(data.students);
console.log(data.studentLanguageSelections);
console.log(data.attendance);
console.log(data.marks);
console.log(data.studentFeeAssignments);
console.log(data.feeDiscounts);
console.log(data.nonAcademicFeeAssignments);
console.log(data.feePayments);
console.log(data.feeReceipts);
console.log(data.feeReminders);
console.log(data.notifications);
console.log(data.leaveRequests);
console.log(data.academicFeeEntries);

// Or, you can use the `Promise` API.
getParentWorkspace(getParentWorkspaceVars).then((response) => {
  const data = response.data;
  console.log(data.students);
  console.log(data.studentLanguageSelections);
  console.log(data.attendance);
  console.log(data.marks);
  console.log(data.studentFeeAssignments);
  console.log(data.feeDiscounts);
  console.log(data.nonAcademicFeeAssignments);
  console.log(data.feePayments);
  console.log(data.feeReceipts);
  console.log(data.feeReminders);
  console.log(data.notifications);
  console.log(data.leaveRequests);
  console.log(data.academicFeeEntries);
});
```

### Using `GetParentWorkspace`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getParentWorkspaceRef, GetParentWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetParentWorkspace` query requires an argument of type `GetParentWorkspaceVariables`:
const getParentWorkspaceVars: GetParentWorkspaceVariables = {
  date: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getParentWorkspaceRef()` function to get a reference to the query.
const ref = getParentWorkspaceRef(getParentWorkspaceVars);
// Variables can be defined inline as well.
const ref = getParentWorkspaceRef({ date: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getParentWorkspaceRef(dataConnect, getParentWorkspaceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.students);
console.log(data.studentLanguageSelections);
console.log(data.attendance);
console.log(data.marks);
console.log(data.studentFeeAssignments);
console.log(data.feeDiscounts);
console.log(data.nonAcademicFeeAssignments);
console.log(data.feePayments);
console.log(data.feeReceipts);
console.log(data.feeReminders);
console.log(data.notifications);
console.log(data.leaveRequests);
console.log(data.academicFeeEntries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.students);
  console.log(data.studentLanguageSelections);
  console.log(data.attendance);
  console.log(data.marks);
  console.log(data.studentFeeAssignments);
  console.log(data.feeDiscounts);
  console.log(data.nonAcademicFeeAssignments);
  console.log(data.feePayments);
  console.log(data.feeReceipts);
  console.log(data.feeReminders);
  console.log(data.notifications);
  console.log(data.leaveRequests);
  console.log(data.academicFeeEntries);
});
```

## GetLeaveWorkspace
You can execute the `GetLeaveWorkspace` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getLeaveWorkspace(vars: GetLeaveWorkspaceVariables): QueryPromise<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;

interface GetLeaveWorkspaceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLeaveWorkspaceVariables): QueryRef<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;
}
export const getLeaveWorkspaceRef: GetLeaveWorkspaceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getLeaveWorkspace(dc: DataConnect, vars: GetLeaveWorkspaceVariables): QueryPromise<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;

interface GetLeaveWorkspaceRef {
  ...
  (dc: DataConnect, vars: GetLeaveWorkspaceVariables): QueryRef<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;
}
export const getLeaveWorkspaceRef: GetLeaveWorkspaceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getLeaveWorkspaceRef:
```typescript
const name = getLeaveWorkspaceRef.operationName;
console.log(name);
```

### Variables
The `GetLeaveWorkspace` query requires an argument of type `GetLeaveWorkspaceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetLeaveWorkspaceVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetLeaveWorkspace` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetLeaveWorkspaceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetLeaveWorkspaceData {
  currentUser: ({
    id: UUIDString;
    name: string;
    role: string;
    branchId?: UUIDString | null;
  } & User_Key)[];
    students: ({
      id: UUIDString;
      name: string;
      classId: UUIDString;
      schoolClass: {
        id: UUIDString;
        grade: number;
        section: string;
        classTeacherId?: UUIDString | null;
      } & SchoolClass_Key;
    } & Student_Key)[];
      classes: ({
        id: UUIDString;
        grade: number;
        section: string;
        classTeacherId?: UUIDString | null;
      } & SchoolClass_Key)[];
        leaveRequests: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          studentId?: UUIDString | null;
          classId?: UUIDString | null;
          requesterId: UUIDString;
          approverId?: UUIDString | null;
          leaveType: string;
          fromDate: DateString;
          toDate: DateString;
          reason: string;
          status: string;
          approverComment?: string | null;
          createdAt: TimestampString;
          student?: {
            id: UUIDString;
            name: string;
            parentId?: UUIDString | null;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              classTeacherId?: UUIDString | null;
            } & SchoolClass_Key;
              parent?: {
                id: UUIDString;
                name: string;
                phone?: string | null;
                email: string;
              } & User_Key;
          } & Student_Key;
            requester: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
              approver?: {
                id: UUIDString;
                name: string;
                role: string;
              } & User_Key;
        } & LeaveRequest_Key)[];
}
```
### Using `GetLeaveWorkspace`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getLeaveWorkspace, GetLeaveWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetLeaveWorkspace` query requires an argument of type `GetLeaveWorkspaceVariables`:
const getLeaveWorkspaceVars: GetLeaveWorkspaceVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getLeaveWorkspace()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getLeaveWorkspace(getLeaveWorkspaceVars);
// Variables can be defined inline as well.
const { data } = await getLeaveWorkspace({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getLeaveWorkspace(dataConnect, getLeaveWorkspaceVars);

console.log(data.currentUser);
console.log(data.students);
console.log(data.classes);
console.log(data.leaveRequests);

// Or, you can use the `Promise` API.
getLeaveWorkspace(getLeaveWorkspaceVars).then((response) => {
  const data = response.data;
  console.log(data.currentUser);
  console.log(data.students);
  console.log(data.classes);
  console.log(data.leaveRequests);
});
```

### Using `GetLeaveWorkspace`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getLeaveWorkspaceRef, GetLeaveWorkspaceVariables } from '@vidyanexus/dataconnect';

// The `GetLeaveWorkspace` query requires an argument of type `GetLeaveWorkspaceVariables`:
const getLeaveWorkspaceVars: GetLeaveWorkspaceVariables = {
  branchId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getLeaveWorkspaceRef()` function to get a reference to the query.
const ref = getLeaveWorkspaceRef(getLeaveWorkspaceVars);
// Variables can be defined inline as well.
const ref = getLeaveWorkspaceRef({ branchId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getLeaveWorkspaceRef(dataConnect, getLeaveWorkspaceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.currentUser);
console.log(data.students);
console.log(data.classes);
console.log(data.leaveRequests);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.currentUser);
  console.log(data.students);
  console.log(data.classes);
  console.log(data.leaveRequests);
});
```

## GetClassAttendanceByDate
You can execute the `GetClassAttendanceByDate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getClassAttendanceByDate(vars: GetClassAttendanceByDateVariables): QueryPromise<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;

interface GetClassAttendanceByDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassAttendanceByDateVariables): QueryRef<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;
}
export const getClassAttendanceByDateRef: GetClassAttendanceByDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getClassAttendanceByDate(dc: DataConnect, vars: GetClassAttendanceByDateVariables): QueryPromise<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;

interface GetClassAttendanceByDateRef {
  ...
  (dc: DataConnect, vars: GetClassAttendanceByDateVariables): QueryRef<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;
}
export const getClassAttendanceByDateRef: GetClassAttendanceByDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getClassAttendanceByDateRef:
```typescript
const name = getClassAttendanceByDateRef.operationName;
console.log(name);
```

### Variables
The `GetClassAttendanceByDate` query requires an argument of type `GetClassAttendanceByDateVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetClassAttendanceByDateVariables {
  classId: UUIDString;
  date: DateString;
}
```
### Return Type
Recall that executing the `GetClassAttendanceByDate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetClassAttendanceByDateData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetClassAttendanceByDateData {
  attendance: ({
    id: UUIDString;
    studentId: UUIDString;
    date: DateString;
    status: string;
    student: {
      id: UUIDString;
      name: string;
    } & Student_Key;
  } & Attendance_Key)[];
}
```
### Using `GetClassAttendanceByDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getClassAttendanceByDate, GetClassAttendanceByDateVariables } from '@vidyanexus/dataconnect';

// The `GetClassAttendanceByDate` query requires an argument of type `GetClassAttendanceByDateVariables`:
const getClassAttendanceByDateVars: GetClassAttendanceByDateVariables = {
  classId: ..., 
  date: ..., 
};

// Call the `getClassAttendanceByDate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getClassAttendanceByDate(getClassAttendanceByDateVars);
// Variables can be defined inline as well.
const { data } = await getClassAttendanceByDate({ classId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getClassAttendanceByDate(dataConnect, getClassAttendanceByDateVars);

console.log(data.attendance);

// Or, you can use the `Promise` API.
getClassAttendanceByDate(getClassAttendanceByDateVars).then((response) => {
  const data = response.data;
  console.log(data.attendance);
});
```

### Using `GetClassAttendanceByDate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getClassAttendanceByDateRef, GetClassAttendanceByDateVariables } from '@vidyanexus/dataconnect';

// The `GetClassAttendanceByDate` query requires an argument of type `GetClassAttendanceByDateVariables`:
const getClassAttendanceByDateVars: GetClassAttendanceByDateVariables = {
  classId: ..., 
  date: ..., 
};

// Call the `getClassAttendanceByDateRef()` function to get a reference to the query.
const ref = getClassAttendanceByDateRef(getClassAttendanceByDateVars);
// Variables can be defined inline as well.
const ref = getClassAttendanceByDateRef({ classId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getClassAttendanceByDateRef(dataConnect, getClassAttendanceByDateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.attendance);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.attendance);
});
```

## GetClassExamSchedules
You can execute the `GetClassExamSchedules` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getClassExamSchedules(vars: GetClassExamSchedulesVariables): QueryPromise<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;

interface GetClassExamSchedulesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassExamSchedulesVariables): QueryRef<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;
}
export const getClassExamSchedulesRef: GetClassExamSchedulesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getClassExamSchedules(dc: DataConnect, vars: GetClassExamSchedulesVariables): QueryPromise<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;

interface GetClassExamSchedulesRef {
  ...
  (dc: DataConnect, vars: GetClassExamSchedulesVariables): QueryRef<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;
}
export const getClassExamSchedulesRef: GetClassExamSchedulesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getClassExamSchedulesRef:
```typescript
const name = getClassExamSchedulesRef.operationName;
console.log(name);
```

### Variables
The `GetClassExamSchedules` query requires an argument of type `GetClassExamSchedulesVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetClassExamSchedulesVariables {
  classId: UUIDString;
}
```
### Return Type
Recall that executing the `GetClassExamSchedules` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetClassExamSchedulesData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetClassExamSchedulesData {
  examSchedules: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    academicYearId: UUIDString;
    classId: UUIDString;
    classSubjectId?: UUIDString | null;
    subjectId?: UUIDString | null;
    subject: string;
    examType: string;
    examLabel: string;
    examDate: DateString;
    startTime: string;
    endTime: string;
    maxMarks?: number | null;
    syllabus?: string | null;
    instructions?: string | null;
    createdBy: UUIDString;
    updatedBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    classInfo: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
      classSubject?: {
        id: UUIDString;
        subjectName: string;
        teacherId?: UUIDString | null;
      } & ClassSubject_Key;
        subjectRef?: {
          id: UUIDString;
          name: string;
        } & Subject_Key;
          creator: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
            updater: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
  } & ExamSchedule_Key)[];
}
```
### Using `GetClassExamSchedules`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getClassExamSchedules, GetClassExamSchedulesVariables } from '@vidyanexus/dataconnect';

// The `GetClassExamSchedules` query requires an argument of type `GetClassExamSchedulesVariables`:
const getClassExamSchedulesVars: GetClassExamSchedulesVariables = {
  classId: ..., 
};

// Call the `getClassExamSchedules()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getClassExamSchedules(getClassExamSchedulesVars);
// Variables can be defined inline as well.
const { data } = await getClassExamSchedules({ classId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getClassExamSchedules(dataConnect, getClassExamSchedulesVars);

console.log(data.examSchedules);

// Or, you can use the `Promise` API.
getClassExamSchedules(getClassExamSchedulesVars).then((response) => {
  const data = response.data;
  console.log(data.examSchedules);
});
```

### Using `GetClassExamSchedules`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getClassExamSchedulesRef, GetClassExamSchedulesVariables } from '@vidyanexus/dataconnect';

// The `GetClassExamSchedules` query requires an argument of type `GetClassExamSchedulesVariables`:
const getClassExamSchedulesVars: GetClassExamSchedulesVariables = {
  classId: ..., 
};

// Call the `getClassExamSchedulesRef()` function to get a reference to the query.
const ref = getClassExamSchedulesRef(getClassExamSchedulesVars);
// Variables can be defined inline as well.
const ref = getClassExamSchedulesRef({ classId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getClassExamSchedulesRef(dataConnect, getClassExamSchedulesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.examSchedules);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.examSchedules);
});
```

## GetBranchExamSchedules
You can execute the `GetBranchExamSchedules` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchExamSchedules(vars: GetBranchExamSchedulesVariables): QueryPromise<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;

interface GetBranchExamSchedulesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchExamSchedulesVariables): QueryRef<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;
}
export const getBranchExamSchedulesRef: GetBranchExamSchedulesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchExamSchedules(dc: DataConnect, vars: GetBranchExamSchedulesVariables): QueryPromise<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;

interface GetBranchExamSchedulesRef {
  ...
  (dc: DataConnect, vars: GetBranchExamSchedulesVariables): QueryRef<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;
}
export const getBranchExamSchedulesRef: GetBranchExamSchedulesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchExamSchedulesRef:
```typescript
const name = getBranchExamSchedulesRef.operationName;
console.log(name);
```

### Variables
The `GetBranchExamSchedules` query requires an argument of type `GetBranchExamSchedulesVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchExamSchedulesVariables {
  branchId: UUIDString;
}
```
### Return Type
Recall that executing the `GetBranchExamSchedules` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchExamSchedulesData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchExamSchedulesData {
  examSchedules: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    academicYearId: UUIDString;
    classId: UUIDString;
    classSubjectId?: UUIDString | null;
    subjectId?: UUIDString | null;
    subject: string;
    examType: string;
    examLabel: string;
    examDate: DateString;
    startTime: string;
    endTime: string;
    maxMarks?: number | null;
    syllabus?: string | null;
    instructions?: string | null;
    createdBy: UUIDString;
    updatedBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    classInfo: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
      classSubject?: {
        id: UUIDString;
        subjectName: string;
        teacherId?: UUIDString | null;
      } & ClassSubject_Key;
        subjectRef?: {
          id: UUIDString;
          name: string;
        } & Subject_Key;
          creator: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
            updater: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
  } & ExamSchedule_Key)[];
}
```
### Using `GetBranchExamSchedules`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchExamSchedules, GetBranchExamSchedulesVariables } from '@vidyanexus/dataconnect';

// The `GetBranchExamSchedules` query requires an argument of type `GetBranchExamSchedulesVariables`:
const getBranchExamSchedulesVars: GetBranchExamSchedulesVariables = {
  branchId: ..., 
};

// Call the `getBranchExamSchedules()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchExamSchedules(getBranchExamSchedulesVars);
// Variables can be defined inline as well.
const { data } = await getBranchExamSchedules({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchExamSchedules(dataConnect, getBranchExamSchedulesVars);

console.log(data.examSchedules);

// Or, you can use the `Promise` API.
getBranchExamSchedules(getBranchExamSchedulesVars).then((response) => {
  const data = response.data;
  console.log(data.examSchedules);
});
```

### Using `GetBranchExamSchedules`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchExamSchedulesRef, GetBranchExamSchedulesVariables } from '@vidyanexus/dataconnect';

// The `GetBranchExamSchedules` query requires an argument of type `GetBranchExamSchedulesVariables`:
const getBranchExamSchedulesVars: GetBranchExamSchedulesVariables = {
  branchId: ..., 
};

// Call the `getBranchExamSchedulesRef()` function to get a reference to the query.
const ref = getBranchExamSchedulesRef(getBranchExamSchedulesVars);
// Variables can be defined inline as well.
const ref = getBranchExamSchedulesRef({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchExamSchedulesRef(dataConnect, getBranchExamSchedulesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.examSchedules);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.examSchedules);
});
```

## GetParentEvents
You can execute the `GetParentEvents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getParentEvents(vars: GetParentEventsVariables): QueryPromise<GetParentEventsData, GetParentEventsVariables>;

interface GetParentEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetParentEventsVariables): QueryRef<GetParentEventsData, GetParentEventsVariables>;
}
export const getParentEventsRef: GetParentEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getParentEvents(dc: DataConnect, vars: GetParentEventsVariables): QueryPromise<GetParentEventsData, GetParentEventsVariables>;

interface GetParentEventsRef {
  ...
  (dc: DataConnect, vars: GetParentEventsVariables): QueryRef<GetParentEventsData, GetParentEventsVariables>;
}
export const getParentEventsRef: GetParentEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getParentEventsRef:
```typescript
const name = getParentEventsRef.operationName;
console.log(name);
```

### Variables
The `GetParentEvents` query requires an argument of type `GetParentEventsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetParentEventsVariables {
  branchId: UUIDString;
  date: DateString;
}
```
### Return Type
Recall that executing the `GetParentEvents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetParentEventsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetParentEventsData {
  events: ({
    id: UUIDString;
    branchId: UUIDString;
    title: string;
    description?: string | null;
    eventDate: DateString;
  } & Event_Key)[];
}
```
### Using `GetParentEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getParentEvents, GetParentEventsVariables } from '@vidyanexus/dataconnect';

// The `GetParentEvents` query requires an argument of type `GetParentEventsVariables`:
const getParentEventsVars: GetParentEventsVariables = {
  branchId: ..., 
  date: ..., 
};

// Call the `getParentEvents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getParentEvents(getParentEventsVars);
// Variables can be defined inline as well.
const { data } = await getParentEvents({ branchId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getParentEvents(dataConnect, getParentEventsVars);

console.log(data.events);

// Or, you can use the `Promise` API.
getParentEvents(getParentEventsVars).then((response) => {
  const data = response.data;
  console.log(data.events);
});
```

### Using `GetParentEvents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getParentEventsRef, GetParentEventsVariables } from '@vidyanexus/dataconnect';

// The `GetParentEvents` query requires an argument of type `GetParentEventsVariables`:
const getParentEventsVars: GetParentEventsVariables = {
  branchId: ..., 
  date: ..., 
};

// Call the `getParentEventsRef()` function to get a reference to the query.
const ref = getParentEventsRef(getParentEventsVars);
// Variables can be defined inline as well.
const ref = getParentEventsRef({ branchId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getParentEventsRef(dataConnect, getParentEventsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.events);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.events);
});
```

## GetBranchHolidays
You can execute the `GetBranchHolidays` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getBranchHolidays(vars: GetBranchHolidaysVariables): QueryPromise<GetBranchHolidaysData, GetBranchHolidaysVariables>;

interface GetBranchHolidaysRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchHolidaysVariables): QueryRef<GetBranchHolidaysData, GetBranchHolidaysVariables>;
}
export const getBranchHolidaysRef: GetBranchHolidaysRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getBranchHolidays(dc: DataConnect, vars: GetBranchHolidaysVariables): QueryPromise<GetBranchHolidaysData, GetBranchHolidaysVariables>;

interface GetBranchHolidaysRef {
  ...
  (dc: DataConnect, vars: GetBranchHolidaysVariables): QueryRef<GetBranchHolidaysData, GetBranchHolidaysVariables>;
}
export const getBranchHolidaysRef: GetBranchHolidaysRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getBranchHolidaysRef:
```typescript
const name = getBranchHolidaysRef.operationName;
console.log(name);
```

### Variables
The `GetBranchHolidays` query requires an argument of type `GetBranchHolidaysVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetBranchHolidaysVariables {
  branchId: UUIDString;
  date: DateString;
}
```
### Return Type
Recall that executing the `GetBranchHolidays` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetBranchHolidaysData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetBranchHolidaysData {
  holidays: ({
    id: UUIDString;
    branchId?: UUIDString | null;
    title: string;
    date: DateString;
    description?: string | null;
  } & Holiday_Key)[];
}
```
### Using `GetBranchHolidays`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getBranchHolidays, GetBranchHolidaysVariables } from '@vidyanexus/dataconnect';

// The `GetBranchHolidays` query requires an argument of type `GetBranchHolidaysVariables`:
const getBranchHolidaysVars: GetBranchHolidaysVariables = {
  branchId: ..., 
  date: ..., 
};

// Call the `getBranchHolidays()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getBranchHolidays(getBranchHolidaysVars);
// Variables can be defined inline as well.
const { data } = await getBranchHolidays({ branchId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getBranchHolidays(dataConnect, getBranchHolidaysVars);

console.log(data.holidays);

// Or, you can use the `Promise` API.
getBranchHolidays(getBranchHolidaysVars).then((response) => {
  const data = response.data;
  console.log(data.holidays);
});
```

### Using `GetBranchHolidays`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getBranchHolidaysRef, GetBranchHolidaysVariables } from '@vidyanexus/dataconnect';

// The `GetBranchHolidays` query requires an argument of type `GetBranchHolidaysVariables`:
const getBranchHolidaysVars: GetBranchHolidaysVariables = {
  branchId: ..., 
  date: ..., 
};

// Call the `getBranchHolidaysRef()` function to get a reference to the query.
const ref = getBranchHolidaysRef(getBranchHolidaysVars);
// Variables can be defined inline as well.
const ref = getBranchHolidaysRef({ branchId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getBranchHolidaysRef(dataConnect, getBranchHolidaysVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.holidays);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.holidays);
});
```

## GetPeriodAttendanceByDate
You can execute the `GetPeriodAttendanceByDate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getPeriodAttendanceByDate(vars: GetPeriodAttendanceByDateVariables): QueryPromise<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;

interface GetPeriodAttendanceByDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPeriodAttendanceByDateVariables): QueryRef<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;
}
export const getPeriodAttendanceByDateRef: GetPeriodAttendanceByDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPeriodAttendanceByDate(dc: DataConnect, vars: GetPeriodAttendanceByDateVariables): QueryPromise<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;

interface GetPeriodAttendanceByDateRef {
  ...
  (dc: DataConnect, vars: GetPeriodAttendanceByDateVariables): QueryRef<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;
}
export const getPeriodAttendanceByDateRef: GetPeriodAttendanceByDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPeriodAttendanceByDateRef:
```typescript
const name = getPeriodAttendanceByDateRef.operationName;
console.log(name);
```

### Variables
The `GetPeriodAttendanceByDate` query requires an argument of type `GetPeriodAttendanceByDateVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPeriodAttendanceByDateVariables {
  classId: UUIDString;
  date: DateString;
}
```
### Return Type
Recall that executing the `GetPeriodAttendanceByDate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPeriodAttendanceByDateData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPeriodAttendanceByDateData {
  periodAttendanceRecords: ({
    id: UUIDString;
    studentId: UUIDString;
    classId: UUIDString;
    date: DateString;
    periodNumber: number;
    status: string;
    teacherId?: UUIDString | null;
    student: {
      id: UUIDString;
      name: string;
    } & Student_Key;
      teacher?: {
        id: UUIDString;
        name: string;
      } & User_Key;
  } & PeriodAttendance_Key)[];
}
```
### Using `GetPeriodAttendanceByDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPeriodAttendanceByDate, GetPeriodAttendanceByDateVariables } from '@vidyanexus/dataconnect';

// The `GetPeriodAttendanceByDate` query requires an argument of type `GetPeriodAttendanceByDateVariables`:
const getPeriodAttendanceByDateVars: GetPeriodAttendanceByDateVariables = {
  classId: ..., 
  date: ..., 
};

// Call the `getPeriodAttendanceByDate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPeriodAttendanceByDate(getPeriodAttendanceByDateVars);
// Variables can be defined inline as well.
const { data } = await getPeriodAttendanceByDate({ classId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPeriodAttendanceByDate(dataConnect, getPeriodAttendanceByDateVars);

console.log(data.periodAttendanceRecords);

// Or, you can use the `Promise` API.
getPeriodAttendanceByDate(getPeriodAttendanceByDateVars).then((response) => {
  const data = response.data;
  console.log(data.periodAttendanceRecords);
});
```

### Using `GetPeriodAttendanceByDate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPeriodAttendanceByDateRef, GetPeriodAttendanceByDateVariables } from '@vidyanexus/dataconnect';

// The `GetPeriodAttendanceByDate` query requires an argument of type `GetPeriodAttendanceByDateVariables`:
const getPeriodAttendanceByDateVars: GetPeriodAttendanceByDateVariables = {
  classId: ..., 
  date: ..., 
};

// Call the `getPeriodAttendanceByDateRef()` function to get a reference to the query.
const ref = getPeriodAttendanceByDateRef(getPeriodAttendanceByDateVars);
// Variables can be defined inline as well.
const ref = getPeriodAttendanceByDateRef({ classId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPeriodAttendanceByDateRef(dataConnect, getPeriodAttendanceByDateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.periodAttendanceRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.periodAttendanceRecords);
});
```

## GetAcademicFeeEntries
You can execute the `GetAcademicFeeEntries` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getAcademicFeeEntries(vars: GetAcademicFeeEntriesVariables): QueryPromise<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;

interface GetAcademicFeeEntriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAcademicFeeEntriesVariables): QueryRef<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;
}
export const getAcademicFeeEntriesRef: GetAcademicFeeEntriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAcademicFeeEntries(dc: DataConnect, vars: GetAcademicFeeEntriesVariables): QueryPromise<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;

interface GetAcademicFeeEntriesRef {
  ...
  (dc: DataConnect, vars: GetAcademicFeeEntriesVariables): QueryRef<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;
}
export const getAcademicFeeEntriesRef: GetAcademicFeeEntriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAcademicFeeEntriesRef:
```typescript
const name = getAcademicFeeEntriesRef.operationName;
console.log(name);
```

### Variables
The `GetAcademicFeeEntries` query requires an argument of type `GetAcademicFeeEntriesVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAcademicFeeEntriesVariables {
  branchId: UUIDString;
  academicYearId: UUIDString;
  limit?: number;
  offset?: number;
}
```
### Return Type
Recall that executing the `GetAcademicFeeEntries` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAcademicFeeEntriesData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAcademicFeeEntriesData {
  academicFeeEntries: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    academicYearId: UUIDString;
    studentId: UUIDString;
    classId?: UUIDString | null;
    name: string;
    amount: number;
    dueDate: DateString;
    status: string;
    paidDate?: DateString | null;
    closedAt?: TimestampString | null;
    statusNote?: string | null;
    createdBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    academicYear: {
      id: UUIDString;
      name: string;
    } & AcademicYear_Key;
      student: {
        id: UUIDString;
        name: string;
        admissionNumber?: string | null;
        parentPhone?: string | null;
        schoolClass: {
          id: UUIDString;
          grade: number;
          section: string;
        } & SchoolClass_Key;
      } & Student_Key;
        creator: {
          id: UUIDString;
          name: string;
        } & User_Key;
  } & AcademicFeeEntry_Key)[];
}
```
### Using `GetAcademicFeeEntries`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAcademicFeeEntries, GetAcademicFeeEntriesVariables } from '@vidyanexus/dataconnect';

// The `GetAcademicFeeEntries` query requires an argument of type `GetAcademicFeeEntriesVariables`:
const getAcademicFeeEntriesVars: GetAcademicFeeEntriesVariables = {
  branchId: ..., 
  academicYearId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getAcademicFeeEntries()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAcademicFeeEntries(getAcademicFeeEntriesVars);
// Variables can be defined inline as well.
const { data } = await getAcademicFeeEntries({ branchId: ..., academicYearId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAcademicFeeEntries(dataConnect, getAcademicFeeEntriesVars);

console.log(data.academicFeeEntries);

// Or, you can use the `Promise` API.
getAcademicFeeEntries(getAcademicFeeEntriesVars).then((response) => {
  const data = response.data;
  console.log(data.academicFeeEntries);
});
```

### Using `GetAcademicFeeEntries`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAcademicFeeEntriesRef, GetAcademicFeeEntriesVariables } from '@vidyanexus/dataconnect';

// The `GetAcademicFeeEntries` query requires an argument of type `GetAcademicFeeEntriesVariables`:
const getAcademicFeeEntriesVars: GetAcademicFeeEntriesVariables = {
  branchId: ..., 
  academicYearId: ..., 
  limit: ..., // optional
  offset: ..., // optional
};

// Call the `getAcademicFeeEntriesRef()` function to get a reference to the query.
const ref = getAcademicFeeEntriesRef(getAcademicFeeEntriesVars);
// Variables can be defined inline as well.
const ref = getAcademicFeeEntriesRef({ branchId: ..., academicYearId: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAcademicFeeEntriesRef(dataConnect, getAcademicFeeEntriesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.academicFeeEntries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.academicFeeEntries);
});
```

## GetAllBranchClassSubjects
You can execute the `GetAllBranchClassSubjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
getAllBranchClassSubjects(vars: GetAllBranchClassSubjectsVariables): QueryPromise<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;

interface GetAllBranchClassSubjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAllBranchClassSubjectsVariables): QueryRef<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;
}
export const getAllBranchClassSubjectsRef: GetAllBranchClassSubjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAllBranchClassSubjects(dc: DataConnect, vars: GetAllBranchClassSubjectsVariables): QueryPromise<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;

interface GetAllBranchClassSubjectsRef {
  ...
  (dc: DataConnect, vars: GetAllBranchClassSubjectsVariables): QueryRef<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;
}
export const getAllBranchClassSubjectsRef: GetAllBranchClassSubjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAllBranchClassSubjectsRef:
```typescript
const name = getAllBranchClassSubjectsRef.operationName;
console.log(name);
```

### Variables
The `GetAllBranchClassSubjects` query requires an argument of type `GetAllBranchClassSubjectsVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAllBranchClassSubjectsVariables {
  branchId: UUIDString;
}
```
### Return Type
Recall that executing the `GetAllBranchClassSubjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAllBranchClassSubjectsData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAllBranchClassSubjectsData {
  classSubjects: ({
    id: UUIDString;
    classId: UUIDString;
    subjectName: string;
    teacherId?: UUIDString | null;
    isActive: boolean;
  } & ClassSubject_Key)[];
}
```
### Using `GetAllBranchClassSubjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAllBranchClassSubjects, GetAllBranchClassSubjectsVariables } from '@vidyanexus/dataconnect';

// The `GetAllBranchClassSubjects` query requires an argument of type `GetAllBranchClassSubjectsVariables`:
const getAllBranchClassSubjectsVars: GetAllBranchClassSubjectsVariables = {
  branchId: ..., 
};

// Call the `getAllBranchClassSubjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAllBranchClassSubjects(getAllBranchClassSubjectsVars);
// Variables can be defined inline as well.
const { data } = await getAllBranchClassSubjects({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAllBranchClassSubjects(dataConnect, getAllBranchClassSubjectsVars);

console.log(data.classSubjects);

// Or, you can use the `Promise` API.
getAllBranchClassSubjects(getAllBranchClassSubjectsVars).then((response) => {
  const data = response.data;
  console.log(data.classSubjects);
});
```

### Using `GetAllBranchClassSubjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAllBranchClassSubjectsRef, GetAllBranchClassSubjectsVariables } from '@vidyanexus/dataconnect';

// The `GetAllBranchClassSubjects` query requires an argument of type `GetAllBranchClassSubjectsVariables`:
const getAllBranchClassSubjectsVars: GetAllBranchClassSubjectsVariables = {
  branchId: ..., 
};

// Call the `getAllBranchClassSubjectsRef()` function to get a reference to the query.
const ref = getAllBranchClassSubjectsRef(getAllBranchClassSubjectsVars);
// Variables can be defined inline as well.
const ref = getAllBranchClassSubjectsRef({ branchId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAllBranchClassSubjectsRef(dataConnect, getAllBranchClassSubjectsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.classSubjects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.classSubjects);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `schoolerp` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateOrganization
You can execute the `CreateOrganization` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createOrganization(vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;

interface CreateOrganizationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
}
export const createOrganizationRef: CreateOrganizationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOrganization(dc: DataConnect, vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;

interface CreateOrganizationRef {
  ...
  (dc: DataConnect, vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
}
export const createOrganizationRef: CreateOrganizationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOrganizationRef:
```typescript
const name = createOrganizationRef.operationName;
console.log(name);
```

### Variables
The `CreateOrganization` mutation requires an argument of type `CreateOrganizationVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOrganizationVariables {
  name: string;
}
```
### Return Type
Recall that executing the `CreateOrganization` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOrganizationData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOrganizationData {
  organization_insert: Organization_Key;
}
```
### Using `CreateOrganization`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOrganization, CreateOrganizationVariables } from '@vidyanexus/dataconnect';

// The `CreateOrganization` mutation requires an argument of type `CreateOrganizationVariables`:
const createOrganizationVars: CreateOrganizationVariables = {
  name: ..., 
};

// Call the `createOrganization()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOrganization(createOrganizationVars);
// Variables can be defined inline as well.
const { data } = await createOrganization({ name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOrganization(dataConnect, createOrganizationVars);

console.log(data.organization_insert);

// Or, you can use the `Promise` API.
createOrganization(createOrganizationVars).then((response) => {
  const data = response.data;
  console.log(data.organization_insert);
});
```

### Using `CreateOrganization`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOrganizationRef, CreateOrganizationVariables } from '@vidyanexus/dataconnect';

// The `CreateOrganization` mutation requires an argument of type `CreateOrganizationVariables`:
const createOrganizationVars: CreateOrganizationVariables = {
  name: ..., 
};

// Call the `createOrganizationRef()` function to get a reference to the mutation.
const ref = createOrganizationRef(createOrganizationVars);
// Variables can be defined inline as well.
const ref = createOrganizationRef({ name: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOrganizationRef(dataConnect, createOrganizationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organization_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organization_insert);
});
```

## CreateBranch
You can execute the `CreateBranch` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createBranch(vars: CreateBranchVariables): MutationPromise<CreateBranchData, CreateBranchVariables>;

interface CreateBranchRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBranchVariables): MutationRef<CreateBranchData, CreateBranchVariables>;
}
export const createBranchRef: CreateBranchRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createBranch(dc: DataConnect, vars: CreateBranchVariables): MutationPromise<CreateBranchData, CreateBranchVariables>;

interface CreateBranchRef {
  ...
  (dc: DataConnect, vars: CreateBranchVariables): MutationRef<CreateBranchData, CreateBranchVariables>;
}
export const createBranchRef: CreateBranchRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createBranchRef:
```typescript
const name = createBranchRef.operationName;
console.log(name);
```

### Variables
The `CreateBranch` mutation requires an argument of type `CreateBranchVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateBranchVariables {
  organizationId: UUIDString;
  name: string;
  address?: string | null;
}
```
### Return Type
Recall that executing the `CreateBranch` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateBranchData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateBranchData {
  branch_insert: Branch_Key;
}
```
### Using `CreateBranch`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createBranch, CreateBranchVariables } from '@vidyanexus/dataconnect';

// The `CreateBranch` mutation requires an argument of type `CreateBranchVariables`:
const createBranchVars: CreateBranchVariables = {
  organizationId: ..., 
  name: ..., 
  address: ..., // optional
};

// Call the `createBranch()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createBranch(createBranchVars);
// Variables can be defined inline as well.
const { data } = await createBranch({ organizationId: ..., name: ..., address: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createBranch(dataConnect, createBranchVars);

console.log(data.branch_insert);

// Or, you can use the `Promise` API.
createBranch(createBranchVars).then((response) => {
  const data = response.data;
  console.log(data.branch_insert);
});
```

### Using `CreateBranch`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createBranchRef, CreateBranchVariables } from '@vidyanexus/dataconnect';

// The `CreateBranch` mutation requires an argument of type `CreateBranchVariables`:
const createBranchVars: CreateBranchVariables = {
  organizationId: ..., 
  name: ..., 
  address: ..., // optional
};

// Call the `createBranchRef()` function to get a reference to the mutation.
const ref = createBranchRef(createBranchVars);
// Variables can be defined inline as well.
const ref = createBranchRef({ organizationId: ..., name: ..., address: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createBranchRef(dataConnect, createBranchVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.branch_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.branch_insert);
});
```

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation requires an argument of type `CreateUserVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateUserVariables {
  firebaseUid: string;
  organizationId?: UUIDString | null;
  branchId?: UUIDString | null;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
}
```
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser, CreateUserVariables } from '@vidyanexus/dataconnect';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  firebaseUid: ..., 
  organizationId: ..., // optional
  branchId: ..., // optional
  name: ..., 
  email: ..., 
  phone: ..., // optional
  role: ..., 
};

// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser(createUserVars);
// Variables can be defined inline as well.
const { data } = await createUser({ firebaseUid: ..., organizationId: ..., branchId: ..., name: ..., email: ..., phone: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect, createUserVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser(createUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef, CreateUserVariables } from '@vidyanexus/dataconnect';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  firebaseUid: ..., 
  organizationId: ..., // optional
  branchId: ..., // optional
  name: ..., 
  email: ..., 
  phone: ..., // optional
  role: ..., 
};

// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef(createUserVars);
// Variables can be defined inline as well.
const ref = createUserRef({ firebaseUid: ..., organizationId: ..., branchId: ..., name: ..., email: ..., phone: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect, createUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## LinkCurrentParentAccount
You can execute the `LinkCurrentParentAccount` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
linkCurrentParentAccount(vars: LinkCurrentParentAccountVariables): MutationPromise<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;

interface LinkCurrentParentAccountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: LinkCurrentParentAccountVariables): MutationRef<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;
}
export const linkCurrentParentAccountRef: LinkCurrentParentAccountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
linkCurrentParentAccount(dc: DataConnect, vars: LinkCurrentParentAccountVariables): MutationPromise<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;

interface LinkCurrentParentAccountRef {
  ...
  (dc: DataConnect, vars: LinkCurrentParentAccountVariables): MutationRef<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;
}
export const linkCurrentParentAccountRef: LinkCurrentParentAccountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the linkCurrentParentAccountRef:
```typescript
const name = linkCurrentParentAccountRef.operationName;
console.log(name);
```

### Variables
The `LinkCurrentParentAccount` mutation requires an argument of type `LinkCurrentParentAccountVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface LinkCurrentParentAccountVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `LinkCurrentParentAccount` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `LinkCurrentParentAccountData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface LinkCurrentParentAccountData {
  user_update?: User_Key | null;
}
```
### Using `LinkCurrentParentAccount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, linkCurrentParentAccount, LinkCurrentParentAccountVariables } from '@vidyanexus/dataconnect';

// The `LinkCurrentParentAccount` mutation requires an argument of type `LinkCurrentParentAccountVariables`:
const linkCurrentParentAccountVars: LinkCurrentParentAccountVariables = {
  userId: ..., 
};

// Call the `linkCurrentParentAccount()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await linkCurrentParentAccount(linkCurrentParentAccountVars);
// Variables can be defined inline as well.
const { data } = await linkCurrentParentAccount({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await linkCurrentParentAccount(dataConnect, linkCurrentParentAccountVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
linkCurrentParentAccount(linkCurrentParentAccountVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `LinkCurrentParentAccount`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, linkCurrentParentAccountRef, LinkCurrentParentAccountVariables } from '@vidyanexus/dataconnect';

// The `LinkCurrentParentAccount` mutation requires an argument of type `LinkCurrentParentAccountVariables`:
const linkCurrentParentAccountVars: LinkCurrentParentAccountVariables = {
  userId: ..., 
};

// Call the `linkCurrentParentAccountRef()` function to get a reference to the mutation.
const ref = linkCurrentParentAccountRef(linkCurrentParentAccountVars);
// Variables can be defined inline as well.
const ref = linkCurrentParentAccountRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = linkCurrentParentAccountRef(dataConnect, linkCurrentParentAccountVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## CreateParentUserForCurrentAuth
You can execute the `CreateParentUserForCurrentAuth` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createParentUserForCurrentAuth(vars: CreateParentUserForCurrentAuthVariables): MutationPromise<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;

interface CreateParentUserForCurrentAuthRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateParentUserForCurrentAuthVariables): MutationRef<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;
}
export const createParentUserForCurrentAuthRef: CreateParentUserForCurrentAuthRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createParentUserForCurrentAuth(dc: DataConnect, vars: CreateParentUserForCurrentAuthVariables): MutationPromise<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;

interface CreateParentUserForCurrentAuthRef {
  ...
  (dc: DataConnect, vars: CreateParentUserForCurrentAuthVariables): MutationRef<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;
}
export const createParentUserForCurrentAuthRef: CreateParentUserForCurrentAuthRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createParentUserForCurrentAuthRef:
```typescript
const name = createParentUserForCurrentAuthRef.operationName;
console.log(name);
```

### Variables
The `CreateParentUserForCurrentAuth` mutation requires an argument of type `CreateParentUserForCurrentAuthVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateParentUserForCurrentAuthVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  email: string;
  phone?: string | null;
}
```
### Return Type
Recall that executing the `CreateParentUserForCurrentAuth` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateParentUserForCurrentAuthData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateParentUserForCurrentAuthData {
  user_insert: User_Key;
}
```
### Using `CreateParentUserForCurrentAuth`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createParentUserForCurrentAuth, CreateParentUserForCurrentAuthVariables } from '@vidyanexus/dataconnect';

// The `CreateParentUserForCurrentAuth` mutation requires an argument of type `CreateParentUserForCurrentAuthVariables`:
const createParentUserForCurrentAuthVars: CreateParentUserForCurrentAuthVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  email: ..., 
  phone: ..., // optional
};

// Call the `createParentUserForCurrentAuth()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createParentUserForCurrentAuth(createParentUserForCurrentAuthVars);
// Variables can be defined inline as well.
const { data } = await createParentUserForCurrentAuth({ organizationId: ..., branchId: ..., name: ..., email: ..., phone: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createParentUserForCurrentAuth(dataConnect, createParentUserForCurrentAuthVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createParentUserForCurrentAuth(createParentUserForCurrentAuthVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateParentUserForCurrentAuth`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createParentUserForCurrentAuthRef, CreateParentUserForCurrentAuthVariables } from '@vidyanexus/dataconnect';

// The `CreateParentUserForCurrentAuth` mutation requires an argument of type `CreateParentUserForCurrentAuthVariables`:
const createParentUserForCurrentAuthVars: CreateParentUserForCurrentAuthVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  email: ..., 
  phone: ..., // optional
};

// Call the `createParentUserForCurrentAuthRef()` function to get a reference to the mutation.
const ref = createParentUserForCurrentAuthRef(createParentUserForCurrentAuthVars);
// Variables can be defined inline as well.
const ref = createParentUserForCurrentAuthRef({ organizationId: ..., branchId: ..., name: ..., email: ..., phone: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createParentUserForCurrentAuthRef(dataConnect, createParentUserForCurrentAuthVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## CreateParentProfile
You can execute the `CreateParentProfile` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createParentProfile(vars: CreateParentProfileVariables): MutationPromise<CreateParentProfileData, CreateParentProfileVariables>;

interface CreateParentProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateParentProfileVariables): MutationRef<CreateParentProfileData, CreateParentProfileVariables>;
}
export const createParentProfileRef: CreateParentProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createParentProfile(dc: DataConnect, vars: CreateParentProfileVariables): MutationPromise<CreateParentProfileData, CreateParentProfileVariables>;

interface CreateParentProfileRef {
  ...
  (dc: DataConnect, vars: CreateParentProfileVariables): MutationRef<CreateParentProfileData, CreateParentProfileVariables>;
}
export const createParentProfileRef: CreateParentProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createParentProfileRef:
```typescript
const name = createParentProfileRef.operationName;
console.log(name);
```

### Variables
The `CreateParentProfile` mutation requires an argument of type `CreateParentProfileVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateParentProfileVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  name: string;
  phone?: string | null;
  email?: string | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateParentProfile` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateParentProfileData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateParentProfileData {
  parentProfile_insert: Parent_Key;
}
```
### Using `CreateParentProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createParentProfile, CreateParentProfileVariables } from '@vidyanexus/dataconnect';

// The `CreateParentProfile` mutation requires an argument of type `CreateParentProfileVariables`:
const createParentProfileVars: CreateParentProfileVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  name: ..., 
  phone: ..., // optional
  email: ..., // optional
  createdBy: ..., 
};

// Call the `createParentProfile()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createParentProfile(createParentProfileVars);
// Variables can be defined inline as well.
const { data } = await createParentProfile({ organizationId: ..., branchId: ..., userId: ..., name: ..., phone: ..., email: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createParentProfile(dataConnect, createParentProfileVars);

console.log(data.parentProfile_insert);

// Or, you can use the `Promise` API.
createParentProfile(createParentProfileVars).then((response) => {
  const data = response.data;
  console.log(data.parentProfile_insert);
});
```

### Using `CreateParentProfile`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createParentProfileRef, CreateParentProfileVariables } from '@vidyanexus/dataconnect';

// The `CreateParentProfile` mutation requires an argument of type `CreateParentProfileVariables`:
const createParentProfileVars: CreateParentProfileVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  name: ..., 
  phone: ..., // optional
  email: ..., // optional
  createdBy: ..., 
};

// Call the `createParentProfileRef()` function to get a reference to the mutation.
const ref = createParentProfileRef(createParentProfileVars);
// Variables can be defined inline as well.
const ref = createParentProfileRef({ organizationId: ..., branchId: ..., userId: ..., name: ..., phone: ..., email: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createParentProfileRef(dataConnect, createParentProfileVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.parentProfile_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.parentProfile_insert);
});
```

## CreateTeacherProfile
You can execute the `CreateTeacherProfile` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createTeacherProfile(vars: CreateTeacherProfileVariables): MutationPromise<CreateTeacherProfileData, CreateTeacherProfileVariables>;

interface CreateTeacherProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeacherProfileVariables): MutationRef<CreateTeacherProfileData, CreateTeacherProfileVariables>;
}
export const createTeacherProfileRef: CreateTeacherProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTeacherProfile(dc: DataConnect, vars: CreateTeacherProfileVariables): MutationPromise<CreateTeacherProfileData, CreateTeacherProfileVariables>;

interface CreateTeacherProfileRef {
  ...
  (dc: DataConnect, vars: CreateTeacherProfileVariables): MutationRef<CreateTeacherProfileData, CreateTeacherProfileVariables>;
}
export const createTeacherProfileRef: CreateTeacherProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTeacherProfileRef:
```typescript
const name = createTeacherProfileRef.operationName;
console.log(name);
```

### Variables
The `CreateTeacherProfile` mutation requires an argument of type `CreateTeacherProfileVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTeacherProfileVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  name: string;
  phone?: string | null;
  email?: string | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateTeacherProfile` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTeacherProfileData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTeacherProfileData {
  teacherProfile_insert: Teacher_Key;
}
```
### Using `CreateTeacherProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTeacherProfile, CreateTeacherProfileVariables } from '@vidyanexus/dataconnect';

// The `CreateTeacherProfile` mutation requires an argument of type `CreateTeacherProfileVariables`:
const createTeacherProfileVars: CreateTeacherProfileVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  name: ..., 
  phone: ..., // optional
  email: ..., // optional
  createdBy: ..., 
};

// Call the `createTeacherProfile()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTeacherProfile(createTeacherProfileVars);
// Variables can be defined inline as well.
const { data } = await createTeacherProfile({ organizationId: ..., branchId: ..., userId: ..., name: ..., phone: ..., email: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTeacherProfile(dataConnect, createTeacherProfileVars);

console.log(data.teacherProfile_insert);

// Or, you can use the `Promise` API.
createTeacherProfile(createTeacherProfileVars).then((response) => {
  const data = response.data;
  console.log(data.teacherProfile_insert);
});
```

### Using `CreateTeacherProfile`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTeacherProfileRef, CreateTeacherProfileVariables } from '@vidyanexus/dataconnect';

// The `CreateTeacherProfile` mutation requires an argument of type `CreateTeacherProfileVariables`:
const createTeacherProfileVars: CreateTeacherProfileVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  name: ..., 
  phone: ..., // optional
  email: ..., // optional
  createdBy: ..., 
};

// Call the `createTeacherProfileRef()` function to get a reference to the mutation.
const ref = createTeacherProfileRef(createTeacherProfileVars);
// Variables can be defined inline as well.
const ref = createTeacherProfileRef({ organizationId: ..., branchId: ..., userId: ..., name: ..., phone: ..., email: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTeacherProfileRef(dataConnect, createTeacherProfileVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teacherProfile_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teacherProfile_insert);
});
```

## LinkStudentParent
You can execute the `LinkStudentParent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
linkStudentParent(vars: LinkStudentParentVariables): MutationPromise<LinkStudentParentData, LinkStudentParentVariables>;

interface LinkStudentParentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: LinkStudentParentVariables): MutationRef<LinkStudentParentData, LinkStudentParentVariables>;
}
export const linkStudentParentRef: LinkStudentParentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
linkStudentParent(dc: DataConnect, vars: LinkStudentParentVariables): MutationPromise<LinkStudentParentData, LinkStudentParentVariables>;

interface LinkStudentParentRef {
  ...
  (dc: DataConnect, vars: LinkStudentParentVariables): MutationRef<LinkStudentParentData, LinkStudentParentVariables>;
}
export const linkStudentParentRef: LinkStudentParentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the linkStudentParentRef:
```typescript
const name = linkStudentParentRef.operationName;
console.log(name);
```

### Variables
The `LinkStudentParent` mutation requires an argument of type `LinkStudentParentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface LinkStudentParentVariables {
  studentId: UUIDString;
  parentId: UUIDString;
}
```
### Return Type
Recall that executing the `LinkStudentParent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `LinkStudentParentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface LinkStudentParentData {
  student_update?: Student_Key | null;
}
```
### Using `LinkStudentParent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, linkStudentParent, LinkStudentParentVariables } from '@vidyanexus/dataconnect';

// The `LinkStudentParent` mutation requires an argument of type `LinkStudentParentVariables`:
const linkStudentParentVars: LinkStudentParentVariables = {
  studentId: ..., 
  parentId: ..., 
};

// Call the `linkStudentParent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await linkStudentParent(linkStudentParentVars);
// Variables can be defined inline as well.
const { data } = await linkStudentParent({ studentId: ..., parentId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await linkStudentParent(dataConnect, linkStudentParentVars);

console.log(data.student_update);

// Or, you can use the `Promise` API.
linkStudentParent(linkStudentParentVars).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

### Using `LinkStudentParent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, linkStudentParentRef, LinkStudentParentVariables } from '@vidyanexus/dataconnect';

// The `LinkStudentParent` mutation requires an argument of type `LinkStudentParentVariables`:
const linkStudentParentVars: LinkStudentParentVariables = {
  studentId: ..., 
  parentId: ..., 
};

// Call the `linkStudentParentRef()` function to get a reference to the mutation.
const ref = linkStudentParentRef(linkStudentParentVars);
// Variables can be defined inline as well.
const ref = linkStudentParentRef({ studentId: ..., parentId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = linkStudentParentRef(dataConnect, linkStudentParentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

## CreateAcademicYear
You can execute the `CreateAcademicYear` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createAcademicYear(vars: CreateAcademicYearVariables): MutationPromise<CreateAcademicYearData, CreateAcademicYearVariables>;

interface CreateAcademicYearRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAcademicYearVariables): MutationRef<CreateAcademicYearData, CreateAcademicYearVariables>;
}
export const createAcademicYearRef: CreateAcademicYearRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAcademicYear(dc: DataConnect, vars: CreateAcademicYearVariables): MutationPromise<CreateAcademicYearData, CreateAcademicYearVariables>;

interface CreateAcademicYearRef {
  ...
  (dc: DataConnect, vars: CreateAcademicYearVariables): MutationRef<CreateAcademicYearData, CreateAcademicYearVariables>;
}
export const createAcademicYearRef: CreateAcademicYearRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAcademicYearRef:
```typescript
const name = createAcademicYearRef.operationName;
console.log(name);
```

### Variables
The `CreateAcademicYear` mutation requires an argument of type `CreateAcademicYearVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAcademicYearVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  startDate: DateString;
  endDate: DateString;
  isActive: boolean;
}
```
### Return Type
Recall that executing the `CreateAcademicYear` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAcademicYearData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAcademicYearData {
  academicYear_insert: AcademicYear_Key;
}
```
### Using `CreateAcademicYear`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAcademicYear, CreateAcademicYearVariables } from '@vidyanexus/dataconnect';

// The `CreateAcademicYear` mutation requires an argument of type `CreateAcademicYearVariables`:
const createAcademicYearVars: CreateAcademicYearVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  startDate: ..., 
  endDate: ..., 
  isActive: ..., 
};

// Call the `createAcademicYear()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAcademicYear(createAcademicYearVars);
// Variables can be defined inline as well.
const { data } = await createAcademicYear({ organizationId: ..., branchId: ..., name: ..., startDate: ..., endDate: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAcademicYear(dataConnect, createAcademicYearVars);

console.log(data.academicYear_insert);

// Or, you can use the `Promise` API.
createAcademicYear(createAcademicYearVars).then((response) => {
  const data = response.data;
  console.log(data.academicYear_insert);
});
```

### Using `CreateAcademicYear`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAcademicYearRef, CreateAcademicYearVariables } from '@vidyanexus/dataconnect';

// The `CreateAcademicYear` mutation requires an argument of type `CreateAcademicYearVariables`:
const createAcademicYearVars: CreateAcademicYearVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  startDate: ..., 
  endDate: ..., 
  isActive: ..., 
};

// Call the `createAcademicYearRef()` function to get a reference to the mutation.
const ref = createAcademicYearRef(createAcademicYearVars);
// Variables can be defined inline as well.
const ref = createAcademicYearRef({ organizationId: ..., branchId: ..., name: ..., startDate: ..., endDate: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAcademicYearRef(dataConnect, createAcademicYearVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.academicYear_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYear_insert);
});
```

## CreateClass
You can execute the `CreateClass` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createClass(vars: CreateClassVariables): MutationPromise<CreateClassData, CreateClassVariables>;

interface CreateClassRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateClassVariables): MutationRef<CreateClassData, CreateClassVariables>;
}
export const createClassRef: CreateClassRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createClass(dc: DataConnect, vars: CreateClassVariables): MutationPromise<CreateClassData, CreateClassVariables>;

interface CreateClassRef {
  ...
  (dc: DataConnect, vars: CreateClassVariables): MutationRef<CreateClassData, CreateClassVariables>;
}
export const createClassRef: CreateClassRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createClassRef:
```typescript
const name = createClassRef.operationName;
console.log(name);
```

### Variables
The `CreateClass` mutation requires an argument of type `CreateClassVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateClassVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  grade: number;
  section: string;
  classTeacherId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateClass` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateClassData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateClassData {
  class_insert: SchoolClass_Key;
}
```
### Using `CreateClass`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createClass, CreateClassVariables } from '@vidyanexus/dataconnect';

// The `CreateClass` mutation requires an argument of type `CreateClassVariables`:
const createClassVars: CreateClassVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  grade: ..., 
  section: ..., 
  classTeacherId: ..., // optional
};

// Call the `createClass()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createClass(createClassVars);
// Variables can be defined inline as well.
const { data } = await createClass({ organizationId: ..., branchId: ..., academicYearId: ..., grade: ..., section: ..., classTeacherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createClass(dataConnect, createClassVars);

console.log(data.class_insert);

// Or, you can use the `Promise` API.
createClass(createClassVars).then((response) => {
  const data = response.data;
  console.log(data.class_insert);
});
```

### Using `CreateClass`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createClassRef, CreateClassVariables } from '@vidyanexus/dataconnect';

// The `CreateClass` mutation requires an argument of type `CreateClassVariables`:
const createClassVars: CreateClassVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  grade: ..., 
  section: ..., 
  classTeacherId: ..., // optional
};

// Call the `createClassRef()` function to get a reference to the mutation.
const ref = createClassRef(createClassVars);
// Variables can be defined inline as well.
const ref = createClassRef({ organizationId: ..., branchId: ..., academicYearId: ..., grade: ..., section: ..., classTeacherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createClassRef(dataConnect, createClassVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.class_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.class_insert);
});
```

## AssignClassTeacher
You can execute the `AssignClassTeacher` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
assignClassTeacher(vars: AssignClassTeacherVariables): MutationPromise<AssignClassTeacherData, AssignClassTeacherVariables>;

interface AssignClassTeacherRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignClassTeacherVariables): MutationRef<AssignClassTeacherData, AssignClassTeacherVariables>;
}
export const assignClassTeacherRef: AssignClassTeacherRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
assignClassTeacher(dc: DataConnect, vars: AssignClassTeacherVariables): MutationPromise<AssignClassTeacherData, AssignClassTeacherVariables>;

interface AssignClassTeacherRef {
  ...
  (dc: DataConnect, vars: AssignClassTeacherVariables): MutationRef<AssignClassTeacherData, AssignClassTeacherVariables>;
}
export const assignClassTeacherRef: AssignClassTeacherRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the assignClassTeacherRef:
```typescript
const name = assignClassTeacherRef.operationName;
console.log(name);
```

### Variables
The `AssignClassTeacher` mutation requires an argument of type `AssignClassTeacherVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AssignClassTeacherVariables {
  classId: UUIDString;
  classTeacherId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `AssignClassTeacher` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AssignClassTeacherData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AssignClassTeacherData {
  class_update?: SchoolClass_Key | null;
}
```
### Using `AssignClassTeacher`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, assignClassTeacher, AssignClassTeacherVariables } from '@vidyanexus/dataconnect';

// The `AssignClassTeacher` mutation requires an argument of type `AssignClassTeacherVariables`:
const assignClassTeacherVars: AssignClassTeacherVariables = {
  classId: ..., 
  classTeacherId: ..., // optional
};

// Call the `assignClassTeacher()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await assignClassTeacher(assignClassTeacherVars);
// Variables can be defined inline as well.
const { data } = await assignClassTeacher({ classId: ..., classTeacherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await assignClassTeacher(dataConnect, assignClassTeacherVars);

console.log(data.class_update);

// Or, you can use the `Promise` API.
assignClassTeacher(assignClassTeacherVars).then((response) => {
  const data = response.data;
  console.log(data.class_update);
});
```

### Using `AssignClassTeacher`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, assignClassTeacherRef, AssignClassTeacherVariables } from '@vidyanexus/dataconnect';

// The `AssignClassTeacher` mutation requires an argument of type `AssignClassTeacherVariables`:
const assignClassTeacherVars: AssignClassTeacherVariables = {
  classId: ..., 
  classTeacherId: ..., // optional
};

// Call the `assignClassTeacherRef()` function to get a reference to the mutation.
const ref = assignClassTeacherRef(assignClassTeacherVars);
// Variables can be defined inline as well.
const ref = assignClassTeacherRef({ classId: ..., classTeacherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = assignClassTeacherRef(dataConnect, assignClassTeacherVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.class_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.class_update);
});
```

## DeleteClass
You can execute the `DeleteClass` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteClass(vars: DeleteClassVariables): MutationPromise<DeleteClassData, DeleteClassVariables>;

interface DeleteClassRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteClassVariables): MutationRef<DeleteClassData, DeleteClassVariables>;
}
export const deleteClassRef: DeleteClassRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteClass(dc: DataConnect, vars: DeleteClassVariables): MutationPromise<DeleteClassData, DeleteClassVariables>;

interface DeleteClassRef {
  ...
  (dc: DataConnect, vars: DeleteClassVariables): MutationRef<DeleteClassData, DeleteClassVariables>;
}
export const deleteClassRef: DeleteClassRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteClassRef:
```typescript
const name = deleteClassRef.operationName;
console.log(name);
```

### Variables
The `DeleteClass` mutation requires an argument of type `DeleteClassVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteClassVariables {
  classId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteClass` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteClassData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteClassData {
  class_delete?: SchoolClass_Key | null;
}
```
### Using `DeleteClass`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteClass, DeleteClassVariables } from '@vidyanexus/dataconnect';

// The `DeleteClass` mutation requires an argument of type `DeleteClassVariables`:
const deleteClassVars: DeleteClassVariables = {
  classId: ..., 
};

// Call the `deleteClass()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteClass(deleteClassVars);
// Variables can be defined inline as well.
const { data } = await deleteClass({ classId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteClass(dataConnect, deleteClassVars);

console.log(data.class_delete);

// Or, you can use the `Promise` API.
deleteClass(deleteClassVars).then((response) => {
  const data = response.data;
  console.log(data.class_delete);
});
```

### Using `DeleteClass`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteClassRef, DeleteClassVariables } from '@vidyanexus/dataconnect';

// The `DeleteClass` mutation requires an argument of type `DeleteClassVariables`:
const deleteClassVars: DeleteClassVariables = {
  classId: ..., 
};

// Call the `deleteClassRef()` function to get a reference to the mutation.
const ref = deleteClassRef(deleteClassVars);
// Variables can be defined inline as well.
const ref = deleteClassRef({ classId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteClassRef(dataConnect, deleteClassVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.class_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.class_delete);
});
```

## CreateSubject
You can execute the `CreateSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createSubject(vars: CreateSubjectVariables): MutationPromise<CreateSubjectData, CreateSubjectVariables>;

interface CreateSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSubjectVariables): MutationRef<CreateSubjectData, CreateSubjectVariables>;
}
export const createSubjectRef: CreateSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSubject(dc: DataConnect, vars: CreateSubjectVariables): MutationPromise<CreateSubjectData, CreateSubjectVariables>;

interface CreateSubjectRef {
  ...
  (dc: DataConnect, vars: CreateSubjectVariables): MutationRef<CreateSubjectData, CreateSubjectVariables>;
}
export const createSubjectRef: CreateSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSubjectRef:
```typescript
const name = createSubjectRef.operationName;
console.log(name);
```

### Variables
The `CreateSubject` mutation requires an argument of type `CreateSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
}
```
### Return Type
Recall that executing the `CreateSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSubjectData {
  subject_insert: Subject_Key;
}
```
### Using `CreateSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSubject, CreateSubjectVariables } from '@vidyanexus/dataconnect';

// The `CreateSubject` mutation requires an argument of type `CreateSubjectVariables`:
const createSubjectVars: CreateSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
};

// Call the `createSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSubject(createSubjectVars);
// Variables can be defined inline as well.
const { data } = await createSubject({ organizationId: ..., branchId: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSubject(dataConnect, createSubjectVars);

console.log(data.subject_insert);

// Or, you can use the `Promise` API.
createSubject(createSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.subject_insert);
});
```

### Using `CreateSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSubjectRef, CreateSubjectVariables } from '@vidyanexus/dataconnect';

// The `CreateSubject` mutation requires an argument of type `CreateSubjectVariables`:
const createSubjectVars: CreateSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
};

// Call the `createSubjectRef()` function to get a reference to the mutation.
const ref = createSubjectRef(createSubjectVars);
// Variables can be defined inline as well.
const ref = createSubjectRef({ organizationId: ..., branchId: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSubjectRef(dataConnect, createSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.subject_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.subject_insert);
});
```

## CreateClassSubject
You can execute the `CreateClassSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createClassSubject(vars: CreateClassSubjectVariables): MutationPromise<CreateClassSubjectData, CreateClassSubjectVariables>;

interface CreateClassSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateClassSubjectVariables): MutationRef<CreateClassSubjectData, CreateClassSubjectVariables>;
}
export const createClassSubjectRef: CreateClassSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createClassSubject(dc: DataConnect, vars: CreateClassSubjectVariables): MutationPromise<CreateClassSubjectData, CreateClassSubjectVariables>;

interface CreateClassSubjectRef {
  ...
  (dc: DataConnect, vars: CreateClassSubjectVariables): MutationRef<CreateClassSubjectData, CreateClassSubjectVariables>;
}
export const createClassSubjectRef: CreateClassSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createClassSubjectRef:
```typescript
const name = createClassSubjectRef.operationName;
console.log(name);
```

### Variables
The `CreateClassSubject` mutation requires an argument of type `CreateClassSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateClassSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  subjectName: string;
  teacherId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateClassSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateClassSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateClassSubjectData {
  classSubject_insert: ClassSubject_Key;
}
```
### Using `CreateClassSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createClassSubject, CreateClassSubjectVariables } from '@vidyanexus/dataconnect';

// The `CreateClassSubject` mutation requires an argument of type `CreateClassSubjectVariables`:
const createClassSubjectVars: CreateClassSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  subjectName: ..., 
  teacherId: ..., // optional
};

// Call the `createClassSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createClassSubject(createClassSubjectVars);
// Variables can be defined inline as well.
const { data } = await createClassSubject({ organizationId: ..., branchId: ..., classId: ..., subjectName: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createClassSubject(dataConnect, createClassSubjectVars);

console.log(data.classSubject_insert);

// Or, you can use the `Promise` API.
createClassSubject(createClassSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.classSubject_insert);
});
```

### Using `CreateClassSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createClassSubjectRef, CreateClassSubjectVariables } from '@vidyanexus/dataconnect';

// The `CreateClassSubject` mutation requires an argument of type `CreateClassSubjectVariables`:
const createClassSubjectVars: CreateClassSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  subjectName: ..., 
  teacherId: ..., // optional
};

// Call the `createClassSubjectRef()` function to get a reference to the mutation.
const ref = createClassSubjectRef(createClassSubjectVars);
// Variables can be defined inline as well.
const ref = createClassSubjectRef({ organizationId: ..., branchId: ..., classId: ..., subjectName: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createClassSubjectRef(dataConnect, createClassSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classSubject_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classSubject_insert);
});
```

## RenameClassSubject
You can execute the `RenameClassSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
renameClassSubject(vars: RenameClassSubjectVariables): MutationPromise<RenameClassSubjectData, RenameClassSubjectVariables>;

interface RenameClassSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RenameClassSubjectVariables): MutationRef<RenameClassSubjectData, RenameClassSubjectVariables>;
}
export const renameClassSubjectRef: RenameClassSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
renameClassSubject(dc: DataConnect, vars: RenameClassSubjectVariables): MutationPromise<RenameClassSubjectData, RenameClassSubjectVariables>;

interface RenameClassSubjectRef {
  ...
  (dc: DataConnect, vars: RenameClassSubjectVariables): MutationRef<RenameClassSubjectData, RenameClassSubjectVariables>;
}
export const renameClassSubjectRef: RenameClassSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the renameClassSubjectRef:
```typescript
const name = renameClassSubjectRef.operationName;
console.log(name);
```

### Variables
The `RenameClassSubject` mutation requires an argument of type `RenameClassSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RenameClassSubjectVariables {
  classSubjectId: UUIDString;
  subjectName: string;
}
```
### Return Type
Recall that executing the `RenameClassSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RenameClassSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RenameClassSubjectData {
  classSubject_update?: ClassSubject_Key | null;
}
```
### Using `RenameClassSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, renameClassSubject, RenameClassSubjectVariables } from '@vidyanexus/dataconnect';

// The `RenameClassSubject` mutation requires an argument of type `RenameClassSubjectVariables`:
const renameClassSubjectVars: RenameClassSubjectVariables = {
  classSubjectId: ..., 
  subjectName: ..., 
};

// Call the `renameClassSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await renameClassSubject(renameClassSubjectVars);
// Variables can be defined inline as well.
const { data } = await renameClassSubject({ classSubjectId: ..., subjectName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await renameClassSubject(dataConnect, renameClassSubjectVars);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
renameClassSubject(renameClassSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

### Using `RenameClassSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, renameClassSubjectRef, RenameClassSubjectVariables } from '@vidyanexus/dataconnect';

// The `RenameClassSubject` mutation requires an argument of type `RenameClassSubjectVariables`:
const renameClassSubjectVars: RenameClassSubjectVariables = {
  classSubjectId: ..., 
  subjectName: ..., 
};

// Call the `renameClassSubjectRef()` function to get a reference to the mutation.
const ref = renameClassSubjectRef(renameClassSubjectVars);
// Variables can be defined inline as well.
const ref = renameClassSubjectRef({ classSubjectId: ..., subjectName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = renameClassSubjectRef(dataConnect, renameClassSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

## AssignClassSubjectTeacher
You can execute the `AssignClassSubjectTeacher` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
assignClassSubjectTeacher(vars: AssignClassSubjectTeacherVariables): MutationPromise<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;

interface AssignClassSubjectTeacherRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignClassSubjectTeacherVariables): MutationRef<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;
}
export const assignClassSubjectTeacherRef: AssignClassSubjectTeacherRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
assignClassSubjectTeacher(dc: DataConnect, vars: AssignClassSubjectTeacherVariables): MutationPromise<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;

interface AssignClassSubjectTeacherRef {
  ...
  (dc: DataConnect, vars: AssignClassSubjectTeacherVariables): MutationRef<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;
}
export const assignClassSubjectTeacherRef: AssignClassSubjectTeacherRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the assignClassSubjectTeacherRef:
```typescript
const name = assignClassSubjectTeacherRef.operationName;
console.log(name);
```

### Variables
The `AssignClassSubjectTeacher` mutation requires an argument of type `AssignClassSubjectTeacherVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AssignClassSubjectTeacherVariables {
  classSubjectId: UUIDString;
  teacherId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `AssignClassSubjectTeacher` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AssignClassSubjectTeacherData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AssignClassSubjectTeacherData {
  classSubject_update?: ClassSubject_Key | null;
}
```
### Using `AssignClassSubjectTeacher`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, assignClassSubjectTeacher, AssignClassSubjectTeacherVariables } from '@vidyanexus/dataconnect';

// The `AssignClassSubjectTeacher` mutation requires an argument of type `AssignClassSubjectTeacherVariables`:
const assignClassSubjectTeacherVars: AssignClassSubjectTeacherVariables = {
  classSubjectId: ..., 
  teacherId: ..., // optional
};

// Call the `assignClassSubjectTeacher()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await assignClassSubjectTeacher(assignClassSubjectTeacherVars);
// Variables can be defined inline as well.
const { data } = await assignClassSubjectTeacher({ classSubjectId: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await assignClassSubjectTeacher(dataConnect, assignClassSubjectTeacherVars);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
assignClassSubjectTeacher(assignClassSubjectTeacherVars).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

### Using `AssignClassSubjectTeacher`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, assignClassSubjectTeacherRef, AssignClassSubjectTeacherVariables } from '@vidyanexus/dataconnect';

// The `AssignClassSubjectTeacher` mutation requires an argument of type `AssignClassSubjectTeacherVariables`:
const assignClassSubjectTeacherVars: AssignClassSubjectTeacherVariables = {
  classSubjectId: ..., 
  teacherId: ..., // optional
};

// Call the `assignClassSubjectTeacherRef()` function to get a reference to the mutation.
const ref = assignClassSubjectTeacherRef(assignClassSubjectTeacherVars);
// Variables can be defined inline as well.
const ref = assignClassSubjectTeacherRef({ classSubjectId: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = assignClassSubjectTeacherRef(dataConnect, assignClassSubjectTeacherVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

## RemoveClassSubject
You can execute the `RemoveClassSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
removeClassSubject(vars: RemoveClassSubjectVariables): MutationPromise<RemoveClassSubjectData, RemoveClassSubjectVariables>;

interface RemoveClassSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveClassSubjectVariables): MutationRef<RemoveClassSubjectData, RemoveClassSubjectVariables>;
}
export const removeClassSubjectRef: RemoveClassSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
removeClassSubject(dc: DataConnect, vars: RemoveClassSubjectVariables): MutationPromise<RemoveClassSubjectData, RemoveClassSubjectVariables>;

interface RemoveClassSubjectRef {
  ...
  (dc: DataConnect, vars: RemoveClassSubjectVariables): MutationRef<RemoveClassSubjectData, RemoveClassSubjectVariables>;
}
export const removeClassSubjectRef: RemoveClassSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the removeClassSubjectRef:
```typescript
const name = removeClassSubjectRef.operationName;
console.log(name);
```

### Variables
The `RemoveClassSubject` mutation requires an argument of type `RemoveClassSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RemoveClassSubjectVariables {
  classSubjectId: UUIDString;
}
```
### Return Type
Recall that executing the `RemoveClassSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RemoveClassSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RemoveClassSubjectData {
  classSubject_update?: ClassSubject_Key | null;
}
```
### Using `RemoveClassSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, removeClassSubject, RemoveClassSubjectVariables } from '@vidyanexus/dataconnect';

// The `RemoveClassSubject` mutation requires an argument of type `RemoveClassSubjectVariables`:
const removeClassSubjectVars: RemoveClassSubjectVariables = {
  classSubjectId: ..., 
};

// Call the `removeClassSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await removeClassSubject(removeClassSubjectVars);
// Variables can be defined inline as well.
const { data } = await removeClassSubject({ classSubjectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await removeClassSubject(dataConnect, removeClassSubjectVars);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
removeClassSubject(removeClassSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

### Using `RemoveClassSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, removeClassSubjectRef, RemoveClassSubjectVariables } from '@vidyanexus/dataconnect';

// The `RemoveClassSubject` mutation requires an argument of type `RemoveClassSubjectVariables`:
const removeClassSubjectVars: RemoveClassSubjectVariables = {
  classSubjectId: ..., 
};

// Call the `removeClassSubjectRef()` function to get a reference to the mutation.
const ref = removeClassSubjectRef(removeClassSubjectVars);
// Variables can be defined inline as well.
const ref = removeClassSubjectRef({ classSubjectId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = removeClassSubjectRef(dataConnect, removeClassSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

## UpdateClassSubjectState
You can execute the `UpdateClassSubjectState` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateClassSubjectState(vars: UpdateClassSubjectStateVariables): MutationPromise<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;

interface UpdateClassSubjectStateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateClassSubjectStateVariables): MutationRef<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;
}
export const updateClassSubjectStateRef: UpdateClassSubjectStateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateClassSubjectState(dc: DataConnect, vars: UpdateClassSubjectStateVariables): MutationPromise<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;

interface UpdateClassSubjectStateRef {
  ...
  (dc: DataConnect, vars: UpdateClassSubjectStateVariables): MutationRef<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;
}
export const updateClassSubjectStateRef: UpdateClassSubjectStateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateClassSubjectStateRef:
```typescript
const name = updateClassSubjectStateRef.operationName;
console.log(name);
```

### Variables
The `UpdateClassSubjectState` mutation requires an argument of type `UpdateClassSubjectStateVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateClassSubjectStateVariables {
  classSubjectId: UUIDString;
  subjectName: string;
  teacherId?: UUIDString | null;
  isActive: boolean;
}
```
### Return Type
Recall that executing the `UpdateClassSubjectState` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateClassSubjectStateData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateClassSubjectStateData {
  classSubject_update?: ClassSubject_Key | null;
}
```
### Using `UpdateClassSubjectState`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateClassSubjectState, UpdateClassSubjectStateVariables } from '@vidyanexus/dataconnect';

// The `UpdateClassSubjectState` mutation requires an argument of type `UpdateClassSubjectStateVariables`:
const updateClassSubjectStateVars: UpdateClassSubjectStateVariables = {
  classSubjectId: ..., 
  subjectName: ..., 
  teacherId: ..., // optional
  isActive: ..., 
};

// Call the `updateClassSubjectState()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateClassSubjectState(updateClassSubjectStateVars);
// Variables can be defined inline as well.
const { data } = await updateClassSubjectState({ classSubjectId: ..., subjectName: ..., teacherId: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateClassSubjectState(dataConnect, updateClassSubjectStateVars);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
updateClassSubjectState(updateClassSubjectStateVars).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

### Using `UpdateClassSubjectState`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateClassSubjectStateRef, UpdateClassSubjectStateVariables } from '@vidyanexus/dataconnect';

// The `UpdateClassSubjectState` mutation requires an argument of type `UpdateClassSubjectStateVariables`:
const updateClassSubjectStateVars: UpdateClassSubjectStateVariables = {
  classSubjectId: ..., 
  subjectName: ..., 
  teacherId: ..., // optional
  isActive: ..., 
};

// Call the `updateClassSubjectStateRef()` function to get a reference to the mutation.
const ref = updateClassSubjectStateRef(updateClassSubjectStateVars);
// Variables can be defined inline as well.
const ref = updateClassSubjectStateRef({ classSubjectId: ..., subjectName: ..., teacherId: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateClassSubjectStateRef(dataConnect, updateClassSubjectStateVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classSubject_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classSubject_update);
});
```

## CreateLanguageOption
You can execute the `CreateLanguageOption` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createLanguageOption(vars: CreateLanguageOptionVariables): MutationPromise<CreateLanguageOptionData, CreateLanguageOptionVariables>;

interface CreateLanguageOptionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLanguageOptionVariables): MutationRef<CreateLanguageOptionData, CreateLanguageOptionVariables>;
}
export const createLanguageOptionRef: CreateLanguageOptionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createLanguageOption(dc: DataConnect, vars: CreateLanguageOptionVariables): MutationPromise<CreateLanguageOptionData, CreateLanguageOptionVariables>;

interface CreateLanguageOptionRef {
  ...
  (dc: DataConnect, vars: CreateLanguageOptionVariables): MutationRef<CreateLanguageOptionData, CreateLanguageOptionVariables>;
}
export const createLanguageOptionRef: CreateLanguageOptionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createLanguageOptionRef:
```typescript
const name = createLanguageOptionRef.operationName;
console.log(name);
```

### Variables
The `CreateLanguageOption` mutation requires an argument of type `CreateLanguageOptionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateLanguageOptionVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  code?: string | null;
  displayOrder?: number;
}
```
### Return Type
Recall that executing the `CreateLanguageOption` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateLanguageOptionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateLanguageOptionData {
  languageOption_insert: LanguageOption_Key;
}
```
### Using `CreateLanguageOption`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createLanguageOption, CreateLanguageOptionVariables } from '@vidyanexus/dataconnect';

// The `CreateLanguageOption` mutation requires an argument of type `CreateLanguageOptionVariables`:
const createLanguageOptionVars: CreateLanguageOptionVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  code: ..., // optional
  displayOrder: ..., // optional
};

// Call the `createLanguageOption()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createLanguageOption(createLanguageOptionVars);
// Variables can be defined inline as well.
const { data } = await createLanguageOption({ organizationId: ..., branchId: ..., name: ..., code: ..., displayOrder: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createLanguageOption(dataConnect, createLanguageOptionVars);

console.log(data.languageOption_insert);

// Or, you can use the `Promise` API.
createLanguageOption(createLanguageOptionVars).then((response) => {
  const data = response.data;
  console.log(data.languageOption_insert);
});
```

### Using `CreateLanguageOption`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createLanguageOptionRef, CreateLanguageOptionVariables } from '@vidyanexus/dataconnect';

// The `CreateLanguageOption` mutation requires an argument of type `CreateLanguageOptionVariables`:
const createLanguageOptionVars: CreateLanguageOptionVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  code: ..., // optional
  displayOrder: ..., // optional
};

// Call the `createLanguageOptionRef()` function to get a reference to the mutation.
const ref = createLanguageOptionRef(createLanguageOptionVars);
// Variables can be defined inline as well.
const ref = createLanguageOptionRef({ organizationId: ..., branchId: ..., name: ..., code: ..., displayOrder: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createLanguageOptionRef(dataConnect, createLanguageOptionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.languageOption_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.languageOption_insert);
});
```

## UpdateLanguageOption
You can execute the `UpdateLanguageOption` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateLanguageOption(vars: UpdateLanguageOptionVariables): MutationPromise<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;

interface UpdateLanguageOptionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLanguageOptionVariables): MutationRef<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;
}
export const updateLanguageOptionRef: UpdateLanguageOptionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateLanguageOption(dc: DataConnect, vars: UpdateLanguageOptionVariables): MutationPromise<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;

interface UpdateLanguageOptionRef {
  ...
  (dc: DataConnect, vars: UpdateLanguageOptionVariables): MutationRef<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;
}
export const updateLanguageOptionRef: UpdateLanguageOptionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateLanguageOptionRef:
```typescript
const name = updateLanguageOptionRef.operationName;
console.log(name);
```

### Variables
The `UpdateLanguageOption` mutation requires an argument of type `UpdateLanguageOptionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateLanguageOptionVariables {
  languageOptionId: UUIDString;
  name: string;
  code?: string | null;
  displayOrder?: number;
  isActive?: boolean;
}
```
### Return Type
Recall that executing the `UpdateLanguageOption` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateLanguageOptionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateLanguageOptionData {
  languageOption_update?: LanguageOption_Key | null;
}
```
### Using `UpdateLanguageOption`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateLanguageOption, UpdateLanguageOptionVariables } from '@vidyanexus/dataconnect';

// The `UpdateLanguageOption` mutation requires an argument of type `UpdateLanguageOptionVariables`:
const updateLanguageOptionVars: UpdateLanguageOptionVariables = {
  languageOptionId: ..., 
  name: ..., 
  code: ..., // optional
  displayOrder: ..., // optional
  isActive: ..., // optional
};

// Call the `updateLanguageOption()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateLanguageOption(updateLanguageOptionVars);
// Variables can be defined inline as well.
const { data } = await updateLanguageOption({ languageOptionId: ..., name: ..., code: ..., displayOrder: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateLanguageOption(dataConnect, updateLanguageOptionVars);

console.log(data.languageOption_update);

// Or, you can use the `Promise` API.
updateLanguageOption(updateLanguageOptionVars).then((response) => {
  const data = response.data;
  console.log(data.languageOption_update);
});
```

### Using `UpdateLanguageOption`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateLanguageOptionRef, UpdateLanguageOptionVariables } from '@vidyanexus/dataconnect';

// The `UpdateLanguageOption` mutation requires an argument of type `UpdateLanguageOptionVariables`:
const updateLanguageOptionVars: UpdateLanguageOptionVariables = {
  languageOptionId: ..., 
  name: ..., 
  code: ..., // optional
  displayOrder: ..., // optional
  isActive: ..., // optional
};

// Call the `updateLanguageOptionRef()` function to get a reference to the mutation.
const ref = updateLanguageOptionRef(updateLanguageOptionVars);
// Variables can be defined inline as well.
const ref = updateLanguageOptionRef({ languageOptionId: ..., name: ..., code: ..., displayOrder: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateLanguageOptionRef(dataConnect, updateLanguageOptionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.languageOption_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.languageOption_update);
});
```

## CreateGradeLanguageRule
You can execute the `CreateGradeLanguageRule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createGradeLanguageRule(vars: CreateGradeLanguageRuleVariables): MutationPromise<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;

interface CreateGradeLanguageRuleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGradeLanguageRuleVariables): MutationRef<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;
}
export const createGradeLanguageRuleRef: CreateGradeLanguageRuleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGradeLanguageRule(dc: DataConnect, vars: CreateGradeLanguageRuleVariables): MutationPromise<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;

interface CreateGradeLanguageRuleRef {
  ...
  (dc: DataConnect, vars: CreateGradeLanguageRuleVariables): MutationRef<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;
}
export const createGradeLanguageRuleRef: CreateGradeLanguageRuleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGradeLanguageRuleRef:
```typescript
const name = createGradeLanguageRuleRef.operationName;
console.log(name);
```

### Variables
The `CreateGradeLanguageRule` mutation requires an argument of type `CreateGradeLanguageRuleVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGradeLanguageRuleVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  grade: number;
  studentChoiceEnabled?: boolean;
  firstLanguageRequired?: boolean;
  secondLanguageRequired?: boolean;
  thirdLanguageEnabled?: boolean;
  thirdLanguageRequired?: boolean;
}
```
### Return Type
Recall that executing the `CreateGradeLanguageRule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGradeLanguageRuleData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGradeLanguageRuleData {
  gradeLanguageRule_insert: GradeLanguageRule_Key;
}
```
### Using `CreateGradeLanguageRule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGradeLanguageRule, CreateGradeLanguageRuleVariables } from '@vidyanexus/dataconnect';

// The `CreateGradeLanguageRule` mutation requires an argument of type `CreateGradeLanguageRuleVariables`:
const createGradeLanguageRuleVars: CreateGradeLanguageRuleVariables = {
  organizationId: ..., 
  branchId: ..., 
  grade: ..., 
  studentChoiceEnabled: ..., // optional
  firstLanguageRequired: ..., // optional
  secondLanguageRequired: ..., // optional
  thirdLanguageEnabled: ..., // optional
  thirdLanguageRequired: ..., // optional
};

// Call the `createGradeLanguageRule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGradeLanguageRule(createGradeLanguageRuleVars);
// Variables can be defined inline as well.
const { data } = await createGradeLanguageRule({ organizationId: ..., branchId: ..., grade: ..., studentChoiceEnabled: ..., firstLanguageRequired: ..., secondLanguageRequired: ..., thirdLanguageEnabled: ..., thirdLanguageRequired: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGradeLanguageRule(dataConnect, createGradeLanguageRuleVars);

console.log(data.gradeLanguageRule_insert);

// Or, you can use the `Promise` API.
createGradeLanguageRule(createGradeLanguageRuleVars).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRule_insert);
});
```

### Using `CreateGradeLanguageRule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGradeLanguageRuleRef, CreateGradeLanguageRuleVariables } from '@vidyanexus/dataconnect';

// The `CreateGradeLanguageRule` mutation requires an argument of type `CreateGradeLanguageRuleVariables`:
const createGradeLanguageRuleVars: CreateGradeLanguageRuleVariables = {
  organizationId: ..., 
  branchId: ..., 
  grade: ..., 
  studentChoiceEnabled: ..., // optional
  firstLanguageRequired: ..., // optional
  secondLanguageRequired: ..., // optional
  thirdLanguageEnabled: ..., // optional
  thirdLanguageRequired: ..., // optional
};

// Call the `createGradeLanguageRuleRef()` function to get a reference to the mutation.
const ref = createGradeLanguageRuleRef(createGradeLanguageRuleVars);
// Variables can be defined inline as well.
const ref = createGradeLanguageRuleRef({ organizationId: ..., branchId: ..., grade: ..., studentChoiceEnabled: ..., firstLanguageRequired: ..., secondLanguageRequired: ..., thirdLanguageEnabled: ..., thirdLanguageRequired: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGradeLanguageRuleRef(dataConnect, createGradeLanguageRuleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.gradeLanguageRule_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRule_insert);
});
```

## UpdateGradeLanguageRule
You can execute the `UpdateGradeLanguageRule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateGradeLanguageRule(vars: UpdateGradeLanguageRuleVariables): MutationPromise<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;

interface UpdateGradeLanguageRuleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateGradeLanguageRuleVariables): MutationRef<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;
}
export const updateGradeLanguageRuleRef: UpdateGradeLanguageRuleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateGradeLanguageRule(dc: DataConnect, vars: UpdateGradeLanguageRuleVariables): MutationPromise<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;

interface UpdateGradeLanguageRuleRef {
  ...
  (dc: DataConnect, vars: UpdateGradeLanguageRuleVariables): MutationRef<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;
}
export const updateGradeLanguageRuleRef: UpdateGradeLanguageRuleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateGradeLanguageRuleRef:
```typescript
const name = updateGradeLanguageRuleRef.operationName;
console.log(name);
```

### Variables
The `UpdateGradeLanguageRule` mutation requires an argument of type `UpdateGradeLanguageRuleVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateGradeLanguageRuleVariables {
  gradeLanguageRuleId: UUIDString;
  studentChoiceEnabled?: boolean;
  firstLanguageRequired?: boolean;
  secondLanguageRequired?: boolean;
  thirdLanguageEnabled?: boolean;
  thirdLanguageRequired?: boolean;
}
```
### Return Type
Recall that executing the `UpdateGradeLanguageRule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateGradeLanguageRuleData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateGradeLanguageRuleData {
  gradeLanguageRule_update?: GradeLanguageRule_Key | null;
}
```
### Using `UpdateGradeLanguageRule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateGradeLanguageRule, UpdateGradeLanguageRuleVariables } from '@vidyanexus/dataconnect';

// The `UpdateGradeLanguageRule` mutation requires an argument of type `UpdateGradeLanguageRuleVariables`:
const updateGradeLanguageRuleVars: UpdateGradeLanguageRuleVariables = {
  gradeLanguageRuleId: ..., 
  studentChoiceEnabled: ..., // optional
  firstLanguageRequired: ..., // optional
  secondLanguageRequired: ..., // optional
  thirdLanguageEnabled: ..., // optional
  thirdLanguageRequired: ..., // optional
};

// Call the `updateGradeLanguageRule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateGradeLanguageRule(updateGradeLanguageRuleVars);
// Variables can be defined inline as well.
const { data } = await updateGradeLanguageRule({ gradeLanguageRuleId: ..., studentChoiceEnabled: ..., firstLanguageRequired: ..., secondLanguageRequired: ..., thirdLanguageEnabled: ..., thirdLanguageRequired: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateGradeLanguageRule(dataConnect, updateGradeLanguageRuleVars);

console.log(data.gradeLanguageRule_update);

// Or, you can use the `Promise` API.
updateGradeLanguageRule(updateGradeLanguageRuleVars).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRule_update);
});
```

### Using `UpdateGradeLanguageRule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateGradeLanguageRuleRef, UpdateGradeLanguageRuleVariables } from '@vidyanexus/dataconnect';

// The `UpdateGradeLanguageRule` mutation requires an argument of type `UpdateGradeLanguageRuleVariables`:
const updateGradeLanguageRuleVars: UpdateGradeLanguageRuleVariables = {
  gradeLanguageRuleId: ..., 
  studentChoiceEnabled: ..., // optional
  firstLanguageRequired: ..., // optional
  secondLanguageRequired: ..., // optional
  thirdLanguageEnabled: ..., // optional
  thirdLanguageRequired: ..., // optional
};

// Call the `updateGradeLanguageRuleRef()` function to get a reference to the mutation.
const ref = updateGradeLanguageRuleRef(updateGradeLanguageRuleVars);
// Variables can be defined inline as well.
const ref = updateGradeLanguageRuleRef({ gradeLanguageRuleId: ..., studentChoiceEnabled: ..., firstLanguageRequired: ..., secondLanguageRequired: ..., thirdLanguageEnabled: ..., thirdLanguageRequired: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateGradeLanguageRuleRef(dataConnect, updateGradeLanguageRuleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.gradeLanguageRule_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRule_update);
});
```

## CreateGradeLanguageRuleOption
You can execute the `CreateGradeLanguageRuleOption` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createGradeLanguageRuleOption(vars: CreateGradeLanguageRuleOptionVariables): MutationPromise<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;

interface CreateGradeLanguageRuleOptionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGradeLanguageRuleOptionVariables): MutationRef<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;
}
export const createGradeLanguageRuleOptionRef: CreateGradeLanguageRuleOptionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGradeLanguageRuleOption(dc: DataConnect, vars: CreateGradeLanguageRuleOptionVariables): MutationPromise<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;

interface CreateGradeLanguageRuleOptionRef {
  ...
  (dc: DataConnect, vars: CreateGradeLanguageRuleOptionVariables): MutationRef<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;
}
export const createGradeLanguageRuleOptionRef: CreateGradeLanguageRuleOptionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGradeLanguageRuleOptionRef:
```typescript
const name = createGradeLanguageRuleOptionRef.operationName;
console.log(name);
```

### Variables
The `CreateGradeLanguageRuleOption` mutation requires an argument of type `CreateGradeLanguageRuleOptionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGradeLanguageRuleOptionVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  gradeLanguageRuleId: UUIDString;
  languageOptionId: UUIDString;
  languageSlot: string;
  isDefault?: boolean;
}
```
### Return Type
Recall that executing the `CreateGradeLanguageRuleOption` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGradeLanguageRuleOptionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGradeLanguageRuleOptionData {
  gradeLanguageRuleOption_insert: GradeLanguageRuleOption_Key;
}
```
### Using `CreateGradeLanguageRuleOption`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGradeLanguageRuleOption, CreateGradeLanguageRuleOptionVariables } from '@vidyanexus/dataconnect';

// The `CreateGradeLanguageRuleOption` mutation requires an argument of type `CreateGradeLanguageRuleOptionVariables`:
const createGradeLanguageRuleOptionVars: CreateGradeLanguageRuleOptionVariables = {
  organizationId: ..., 
  branchId: ..., 
  gradeLanguageRuleId: ..., 
  languageOptionId: ..., 
  languageSlot: ..., 
  isDefault: ..., // optional
};

// Call the `createGradeLanguageRuleOption()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGradeLanguageRuleOption(createGradeLanguageRuleOptionVars);
// Variables can be defined inline as well.
const { data } = await createGradeLanguageRuleOption({ organizationId: ..., branchId: ..., gradeLanguageRuleId: ..., languageOptionId: ..., languageSlot: ..., isDefault: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGradeLanguageRuleOption(dataConnect, createGradeLanguageRuleOptionVars);

console.log(data.gradeLanguageRuleOption_insert);

// Or, you can use the `Promise` API.
createGradeLanguageRuleOption(createGradeLanguageRuleOptionVars).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRuleOption_insert);
});
```

### Using `CreateGradeLanguageRuleOption`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGradeLanguageRuleOptionRef, CreateGradeLanguageRuleOptionVariables } from '@vidyanexus/dataconnect';

// The `CreateGradeLanguageRuleOption` mutation requires an argument of type `CreateGradeLanguageRuleOptionVariables`:
const createGradeLanguageRuleOptionVars: CreateGradeLanguageRuleOptionVariables = {
  organizationId: ..., 
  branchId: ..., 
  gradeLanguageRuleId: ..., 
  languageOptionId: ..., 
  languageSlot: ..., 
  isDefault: ..., // optional
};

// Call the `createGradeLanguageRuleOptionRef()` function to get a reference to the mutation.
const ref = createGradeLanguageRuleOptionRef(createGradeLanguageRuleOptionVars);
// Variables can be defined inline as well.
const ref = createGradeLanguageRuleOptionRef({ organizationId: ..., branchId: ..., gradeLanguageRuleId: ..., languageOptionId: ..., languageSlot: ..., isDefault: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGradeLanguageRuleOptionRef(dataConnect, createGradeLanguageRuleOptionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.gradeLanguageRuleOption_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRuleOption_insert);
});
```

## DeleteGradeLanguageRuleOption
You can execute the `DeleteGradeLanguageRuleOption` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteGradeLanguageRuleOption(vars: DeleteGradeLanguageRuleOptionVariables): MutationPromise<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;

interface DeleteGradeLanguageRuleOptionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGradeLanguageRuleOptionVariables): MutationRef<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;
}
export const deleteGradeLanguageRuleOptionRef: DeleteGradeLanguageRuleOptionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteGradeLanguageRuleOption(dc: DataConnect, vars: DeleteGradeLanguageRuleOptionVariables): MutationPromise<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;

interface DeleteGradeLanguageRuleOptionRef {
  ...
  (dc: DataConnect, vars: DeleteGradeLanguageRuleOptionVariables): MutationRef<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;
}
export const deleteGradeLanguageRuleOptionRef: DeleteGradeLanguageRuleOptionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteGradeLanguageRuleOptionRef:
```typescript
const name = deleteGradeLanguageRuleOptionRef.operationName;
console.log(name);
```

### Variables
The `DeleteGradeLanguageRuleOption` mutation requires an argument of type `DeleteGradeLanguageRuleOptionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteGradeLanguageRuleOptionVariables {
  gradeLanguageRuleOptionId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteGradeLanguageRuleOption` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteGradeLanguageRuleOptionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteGradeLanguageRuleOptionData {
  gradeLanguageRuleOption_delete?: GradeLanguageRuleOption_Key | null;
}
```
### Using `DeleteGradeLanguageRuleOption`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteGradeLanguageRuleOption, DeleteGradeLanguageRuleOptionVariables } from '@vidyanexus/dataconnect';

// The `DeleteGradeLanguageRuleOption` mutation requires an argument of type `DeleteGradeLanguageRuleOptionVariables`:
const deleteGradeLanguageRuleOptionVars: DeleteGradeLanguageRuleOptionVariables = {
  gradeLanguageRuleOptionId: ..., 
};

// Call the `deleteGradeLanguageRuleOption()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteGradeLanguageRuleOption(deleteGradeLanguageRuleOptionVars);
// Variables can be defined inline as well.
const { data } = await deleteGradeLanguageRuleOption({ gradeLanguageRuleOptionId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteGradeLanguageRuleOption(dataConnect, deleteGradeLanguageRuleOptionVars);

console.log(data.gradeLanguageRuleOption_delete);

// Or, you can use the `Promise` API.
deleteGradeLanguageRuleOption(deleteGradeLanguageRuleOptionVars).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRuleOption_delete);
});
```

### Using `DeleteGradeLanguageRuleOption`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteGradeLanguageRuleOptionRef, DeleteGradeLanguageRuleOptionVariables } from '@vidyanexus/dataconnect';

// The `DeleteGradeLanguageRuleOption` mutation requires an argument of type `DeleteGradeLanguageRuleOptionVariables`:
const deleteGradeLanguageRuleOptionVars: DeleteGradeLanguageRuleOptionVariables = {
  gradeLanguageRuleOptionId: ..., 
};

// Call the `deleteGradeLanguageRuleOptionRef()` function to get a reference to the mutation.
const ref = deleteGradeLanguageRuleOptionRef(deleteGradeLanguageRuleOptionVars);
// Variables can be defined inline as well.
const ref = deleteGradeLanguageRuleOptionRef({ gradeLanguageRuleOptionId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteGradeLanguageRuleOptionRef(dataConnect, deleteGradeLanguageRuleOptionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.gradeLanguageRuleOption_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.gradeLanguageRuleOption_delete);
});
```

## CreateTeacherSubject
You can execute the `CreateTeacherSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createTeacherSubject(vars: CreateTeacherSubjectVariables): MutationPromise<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;

interface CreateTeacherSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeacherSubjectVariables): MutationRef<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;
}
export const createTeacherSubjectRef: CreateTeacherSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTeacherSubject(dc: DataConnect, vars: CreateTeacherSubjectVariables): MutationPromise<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;

interface CreateTeacherSubjectRef {
  ...
  (dc: DataConnect, vars: CreateTeacherSubjectVariables): MutationRef<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;
}
export const createTeacherSubjectRef: CreateTeacherSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTeacherSubjectRef:
```typescript
const name = createTeacherSubjectRef.operationName;
console.log(name);
```

### Variables
The `CreateTeacherSubject` mutation requires an argument of type `CreateTeacherSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTeacherSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  teacherId: UUIDString;
  classId: UUIDString;
  classSubjectId: UUIDString;
  subjectName: string;
}
```
### Return Type
Recall that executing the `CreateTeacherSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTeacherSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTeacherSubjectData {
  teacherSubject_insert: TeacherSubject_Key;
}
```
### Using `CreateTeacherSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTeacherSubject, CreateTeacherSubjectVariables } from '@vidyanexus/dataconnect';

// The `CreateTeacherSubject` mutation requires an argument of type `CreateTeacherSubjectVariables`:
const createTeacherSubjectVars: CreateTeacherSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  teacherId: ..., 
  classId: ..., 
  classSubjectId: ..., 
  subjectName: ..., 
};

// Call the `createTeacherSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTeacherSubject(createTeacherSubjectVars);
// Variables can be defined inline as well.
const { data } = await createTeacherSubject({ organizationId: ..., branchId: ..., teacherId: ..., classId: ..., classSubjectId: ..., subjectName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTeacherSubject(dataConnect, createTeacherSubjectVars);

console.log(data.teacherSubject_insert);

// Or, you can use the `Promise` API.
createTeacherSubject(createTeacherSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.teacherSubject_insert);
});
```

### Using `CreateTeacherSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTeacherSubjectRef, CreateTeacherSubjectVariables } from '@vidyanexus/dataconnect';

// The `CreateTeacherSubject` mutation requires an argument of type `CreateTeacherSubjectVariables`:
const createTeacherSubjectVars: CreateTeacherSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  teacherId: ..., 
  classId: ..., 
  classSubjectId: ..., 
  subjectName: ..., 
};

// Call the `createTeacherSubjectRef()` function to get a reference to the mutation.
const ref = createTeacherSubjectRef(createTeacherSubjectVars);
// Variables can be defined inline as well.
const ref = createTeacherSubjectRef({ organizationId: ..., branchId: ..., teacherId: ..., classId: ..., classSubjectId: ..., subjectName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTeacherSubjectRef(dataConnect, createTeacherSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teacherSubject_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teacherSubject_insert);
});
```

## AssignTeacherSubject
You can execute the `AssignTeacherSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
assignTeacherSubject(vars: AssignTeacherSubjectVariables): MutationPromise<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;

interface AssignTeacherSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignTeacherSubjectVariables): MutationRef<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;
}
export const assignTeacherSubjectRef: AssignTeacherSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
assignTeacherSubject(dc: DataConnect, vars: AssignTeacherSubjectVariables): MutationPromise<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;

interface AssignTeacherSubjectRef {
  ...
  (dc: DataConnect, vars: AssignTeacherSubjectVariables): MutationRef<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;
}
export const assignTeacherSubjectRef: AssignTeacherSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the assignTeacherSubjectRef:
```typescript
const name = assignTeacherSubjectRef.operationName;
console.log(name);
```

### Variables
The `AssignTeacherSubject` mutation requires an argument of type `AssignTeacherSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AssignTeacherSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  teacherId: UUIDString;
  subjectId: UUIDString;
}
```
### Return Type
Recall that executing the `AssignTeacherSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AssignTeacherSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AssignTeacherSubjectData {
  teacherSubjectAssignment_insert: TeacherSubjectAssignment_Key;
}
```
### Using `AssignTeacherSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, assignTeacherSubject, AssignTeacherSubjectVariables } from '@vidyanexus/dataconnect';

// The `AssignTeacherSubject` mutation requires an argument of type `AssignTeacherSubjectVariables`:
const assignTeacherSubjectVars: AssignTeacherSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  teacherId: ..., 
  subjectId: ..., 
};

// Call the `assignTeacherSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await assignTeacherSubject(assignTeacherSubjectVars);
// Variables can be defined inline as well.
const { data } = await assignTeacherSubject({ organizationId: ..., branchId: ..., teacherId: ..., subjectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await assignTeacherSubject(dataConnect, assignTeacherSubjectVars);

console.log(data.teacherSubjectAssignment_insert);

// Or, you can use the `Promise` API.
assignTeacherSubject(assignTeacherSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.teacherSubjectAssignment_insert);
});
```

### Using `AssignTeacherSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, assignTeacherSubjectRef, AssignTeacherSubjectVariables } from '@vidyanexus/dataconnect';

// The `AssignTeacherSubject` mutation requires an argument of type `AssignTeacherSubjectVariables`:
const assignTeacherSubjectVars: AssignTeacherSubjectVariables = {
  organizationId: ..., 
  branchId: ..., 
  teacherId: ..., 
  subjectId: ..., 
};

// Call the `assignTeacherSubjectRef()` function to get a reference to the mutation.
const ref = assignTeacherSubjectRef(assignTeacherSubjectVars);
// Variables can be defined inline as well.
const ref = assignTeacherSubjectRef({ organizationId: ..., branchId: ..., teacherId: ..., subjectId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = assignTeacherSubjectRef(dataConnect, assignTeacherSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teacherSubjectAssignment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teacherSubjectAssignment_insert);
});
```

## RemoveTeacherSubject
You can execute the `RemoveTeacherSubject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
removeTeacherSubject(vars: RemoveTeacherSubjectVariables): MutationPromise<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;

interface RemoveTeacherSubjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveTeacherSubjectVariables): MutationRef<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;
}
export const removeTeacherSubjectRef: RemoveTeacherSubjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
removeTeacherSubject(dc: DataConnect, vars: RemoveTeacherSubjectVariables): MutationPromise<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;

interface RemoveTeacherSubjectRef {
  ...
  (dc: DataConnect, vars: RemoveTeacherSubjectVariables): MutationRef<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;
}
export const removeTeacherSubjectRef: RemoveTeacherSubjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the removeTeacherSubjectRef:
```typescript
const name = removeTeacherSubjectRef.operationName;
console.log(name);
```

### Variables
The `RemoveTeacherSubject` mutation requires an argument of type `RemoveTeacherSubjectVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RemoveTeacherSubjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `RemoveTeacherSubject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RemoveTeacherSubjectData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RemoveTeacherSubjectData {
  teacherSubjectAssignment_delete?: TeacherSubjectAssignment_Key | null;
}
```
### Using `RemoveTeacherSubject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, removeTeacherSubject, RemoveTeacherSubjectVariables } from '@vidyanexus/dataconnect';

// The `RemoveTeacherSubject` mutation requires an argument of type `RemoveTeacherSubjectVariables`:
const removeTeacherSubjectVars: RemoveTeacherSubjectVariables = {
  id: ..., 
};

// Call the `removeTeacherSubject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await removeTeacherSubject(removeTeacherSubjectVars);
// Variables can be defined inline as well.
const { data } = await removeTeacherSubject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await removeTeacherSubject(dataConnect, removeTeacherSubjectVars);

console.log(data.teacherSubjectAssignment_delete);

// Or, you can use the `Promise` API.
removeTeacherSubject(removeTeacherSubjectVars).then((response) => {
  const data = response.data;
  console.log(data.teacherSubjectAssignment_delete);
});
```

### Using `RemoveTeacherSubject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, removeTeacherSubjectRef, RemoveTeacherSubjectVariables } from '@vidyanexus/dataconnect';

// The `RemoveTeacherSubject` mutation requires an argument of type `RemoveTeacherSubjectVariables`:
const removeTeacherSubjectVars: RemoveTeacherSubjectVariables = {
  id: ..., 
};

// Call the `removeTeacherSubjectRef()` function to get a reference to the mutation.
const ref = removeTeacherSubjectRef(removeTeacherSubjectVars);
// Variables can be defined inline as well.
const ref = removeTeacherSubjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = removeTeacherSubjectRef(dataConnect, removeTeacherSubjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teacherSubjectAssignment_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teacherSubjectAssignment_delete);
});
```

## AssignTeacherClass
You can execute the `AssignTeacherClass` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
assignTeacherClass(vars: AssignTeacherClassVariables): MutationPromise<AssignTeacherClassData, AssignTeacherClassVariables>;

interface AssignTeacherClassRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignTeacherClassVariables): MutationRef<AssignTeacherClassData, AssignTeacherClassVariables>;
}
export const assignTeacherClassRef: AssignTeacherClassRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
assignTeacherClass(dc: DataConnect, vars: AssignTeacherClassVariables): MutationPromise<AssignTeacherClassData, AssignTeacherClassVariables>;

interface AssignTeacherClassRef {
  ...
  (dc: DataConnect, vars: AssignTeacherClassVariables): MutationRef<AssignTeacherClassData, AssignTeacherClassVariables>;
}
export const assignTeacherClassRef: AssignTeacherClassRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the assignTeacherClassRef:
```typescript
const name = assignTeacherClassRef.operationName;
console.log(name);
```

### Variables
The `AssignTeacherClass` mutation requires an argument of type `AssignTeacherClassVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AssignTeacherClassVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  teacherId: UUIDString;
  classId: UUIDString;
}
```
### Return Type
Recall that executing the `AssignTeacherClass` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AssignTeacherClassData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AssignTeacherClassData {
  teacherClassAssignment_insert: TeacherClassAssignment_Key;
}
```
### Using `AssignTeacherClass`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, assignTeacherClass, AssignTeacherClassVariables } from '@vidyanexus/dataconnect';

// The `AssignTeacherClass` mutation requires an argument of type `AssignTeacherClassVariables`:
const assignTeacherClassVars: AssignTeacherClassVariables = {
  organizationId: ..., 
  branchId: ..., 
  teacherId: ..., 
  classId: ..., 
};

// Call the `assignTeacherClass()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await assignTeacherClass(assignTeacherClassVars);
// Variables can be defined inline as well.
const { data } = await assignTeacherClass({ organizationId: ..., branchId: ..., teacherId: ..., classId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await assignTeacherClass(dataConnect, assignTeacherClassVars);

console.log(data.teacherClassAssignment_insert);

// Or, you can use the `Promise` API.
assignTeacherClass(assignTeacherClassVars).then((response) => {
  const data = response.data;
  console.log(data.teacherClassAssignment_insert);
});
```

### Using `AssignTeacherClass`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, assignTeacherClassRef, AssignTeacherClassVariables } from '@vidyanexus/dataconnect';

// The `AssignTeacherClass` mutation requires an argument of type `AssignTeacherClassVariables`:
const assignTeacherClassVars: AssignTeacherClassVariables = {
  organizationId: ..., 
  branchId: ..., 
  teacherId: ..., 
  classId: ..., 
};

// Call the `assignTeacherClassRef()` function to get a reference to the mutation.
const ref = assignTeacherClassRef(assignTeacherClassVars);
// Variables can be defined inline as well.
const ref = assignTeacherClassRef({ organizationId: ..., branchId: ..., teacherId: ..., classId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = assignTeacherClassRef(dataConnect, assignTeacherClassVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teacherClassAssignment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teacherClassAssignment_insert);
});
```

## CreateFeeConfig
You can execute the `CreateFeeConfig` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeConfig(vars: CreateFeeConfigVariables): MutationPromise<CreateFeeConfigData, CreateFeeConfigVariables>;

interface CreateFeeConfigRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeConfigVariables): MutationRef<CreateFeeConfigData, CreateFeeConfigVariables>;
}
export const createFeeConfigRef: CreateFeeConfigRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeConfig(dc: DataConnect, vars: CreateFeeConfigVariables): MutationPromise<CreateFeeConfigData, CreateFeeConfigVariables>;

interface CreateFeeConfigRef {
  ...
  (dc: DataConnect, vars: CreateFeeConfigVariables): MutationRef<CreateFeeConfigData, CreateFeeConfigVariables>;
}
export const createFeeConfigRef: CreateFeeConfigRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeConfigRef:
```typescript
const name = createFeeConfigRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeConfig` mutation requires an argument of type `CreateFeeConfigVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeConfigVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  amount: number;
  frequency: string;
}
```
### Return Type
Recall that executing the `CreateFeeConfig` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeConfigData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeConfigData {
  feeConfig_insert: FeeConfig_Key;
}
```
### Using `CreateFeeConfig`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeConfig, CreateFeeConfigVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeConfig` mutation requires an argument of type `CreateFeeConfigVariables`:
const createFeeConfigVars: CreateFeeConfigVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  amount: ..., 
  frequency: ..., 
};

// Call the `createFeeConfig()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeConfig(createFeeConfigVars);
// Variables can be defined inline as well.
const { data } = await createFeeConfig({ organizationId: ..., branchId: ..., name: ..., amount: ..., frequency: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeConfig(dataConnect, createFeeConfigVars);

console.log(data.feeConfig_insert);

// Or, you can use the `Promise` API.
createFeeConfig(createFeeConfigVars).then((response) => {
  const data = response.data;
  console.log(data.feeConfig_insert);
});
```

### Using `CreateFeeConfig`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeConfigRef, CreateFeeConfigVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeConfig` mutation requires an argument of type `CreateFeeConfigVariables`:
const createFeeConfigVars: CreateFeeConfigVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  amount: ..., 
  frequency: ..., 
};

// Call the `createFeeConfigRef()` function to get a reference to the mutation.
const ref = createFeeConfigRef(createFeeConfigVars);
// Variables can be defined inline as well.
const ref = createFeeConfigRef({ organizationId: ..., branchId: ..., name: ..., amount: ..., frequency: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeConfigRef(dataConnect, createFeeConfigVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeConfig_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeConfig_insert);
});
```

## CreateFeeStructure
You can execute the `CreateFeeStructure` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeStructure(vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;

interface CreateFeeStructureRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
}
export const createFeeStructureRef: CreateFeeStructureRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeStructure(dc: DataConnect, vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;

interface CreateFeeStructureRef {
  ...
  (dc: DataConnect, vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
}
export const createFeeStructureRef: CreateFeeStructureRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeStructureRef:
```typescript
const name = createFeeStructureRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeStructure` mutation requires an argument of type `CreateFeeStructureVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeStructureVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  academicYearId?: UUIDString | null;
  isActive?: boolean;
}
```
### Return Type
Recall that executing the `CreateFeeStructure` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeStructureData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeStructureData {
  feeStructure_insert: FeeStructure_Key;
}
```
### Using `CreateFeeStructure`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeStructure, CreateFeeStructureVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeStructure` mutation requires an argument of type `CreateFeeStructureVariables`:
const createFeeStructureVars: CreateFeeStructureVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  academicYearId: ..., // optional
  isActive: ..., // optional
};

// Call the `createFeeStructure()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeStructure(createFeeStructureVars);
// Variables can be defined inline as well.
const { data } = await createFeeStructure({ organizationId: ..., branchId: ..., name: ..., academicYearId: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeStructure(dataConnect, createFeeStructureVars);

console.log(data.feeStructure_insert);

// Or, you can use the `Promise` API.
createFeeStructure(createFeeStructureVars).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_insert);
});
```

### Using `CreateFeeStructure`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeStructureRef, CreateFeeStructureVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeStructure` mutation requires an argument of type `CreateFeeStructureVariables`:
const createFeeStructureVars: CreateFeeStructureVariables = {
  organizationId: ..., 
  branchId: ..., 
  name: ..., 
  academicYearId: ..., // optional
  isActive: ..., // optional
};

// Call the `createFeeStructureRef()` function to get a reference to the mutation.
const ref = createFeeStructureRef(createFeeStructureVars);
// Variables can be defined inline as well.
const ref = createFeeStructureRef({ organizationId: ..., branchId: ..., name: ..., academicYearId: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeStructureRef(dataConnect, createFeeStructureVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeStructure_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_insert);
});
```

## CreateFeeComponent
You can execute the `CreateFeeComponent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeComponent(vars: CreateFeeComponentVariables): MutationPromise<CreateFeeComponentData, CreateFeeComponentVariables>;

interface CreateFeeComponentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeComponentVariables): MutationRef<CreateFeeComponentData, CreateFeeComponentVariables>;
}
export const createFeeComponentRef: CreateFeeComponentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeComponent(dc: DataConnect, vars: CreateFeeComponentVariables): MutationPromise<CreateFeeComponentData, CreateFeeComponentVariables>;

interface CreateFeeComponentRef {
  ...
  (dc: DataConnect, vars: CreateFeeComponentVariables): MutationRef<CreateFeeComponentData, CreateFeeComponentVariables>;
}
export const createFeeComponentRef: CreateFeeComponentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeComponentRef:
```typescript
const name = createFeeComponentRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeComponent` mutation requires an argument of type `CreateFeeComponentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeComponentVariables {
  feeStructureId: UUIDString;
  name: string;
  type: string;
  frequency: string;
}
```
### Return Type
Recall that executing the `CreateFeeComponent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeComponentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeComponentData {
  feeComponent_insert: FeeComponent_Key;
}
```
### Using `CreateFeeComponent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeComponent, CreateFeeComponentVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeComponent` mutation requires an argument of type `CreateFeeComponentVariables`:
const createFeeComponentVars: CreateFeeComponentVariables = {
  feeStructureId: ..., 
  name: ..., 
  type: ..., 
  frequency: ..., 
};

// Call the `createFeeComponent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeComponent(createFeeComponentVars);
// Variables can be defined inline as well.
const { data } = await createFeeComponent({ feeStructureId: ..., name: ..., type: ..., frequency: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeComponent(dataConnect, createFeeComponentVars);

console.log(data.feeComponent_insert);

// Or, you can use the `Promise` API.
createFeeComponent(createFeeComponentVars).then((response) => {
  const data = response.data;
  console.log(data.feeComponent_insert);
});
```

### Using `CreateFeeComponent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeComponentRef, CreateFeeComponentVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeComponent` mutation requires an argument of type `CreateFeeComponentVariables`:
const createFeeComponentVars: CreateFeeComponentVariables = {
  feeStructureId: ..., 
  name: ..., 
  type: ..., 
  frequency: ..., 
};

// Call the `createFeeComponentRef()` function to get a reference to the mutation.
const ref = createFeeComponentRef(createFeeComponentVars);
// Variables can be defined inline as well.
const ref = createFeeComponentRef({ feeStructureId: ..., name: ..., type: ..., frequency: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeComponentRef(dataConnect, createFeeComponentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeComponent_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeComponent_insert);
});
```

## CreateFeeGradeMapping
You can execute the `CreateFeeGradeMapping` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeGradeMapping(vars: CreateFeeGradeMappingVariables): MutationPromise<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;

interface CreateFeeGradeMappingRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeGradeMappingVariables): MutationRef<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;
}
export const createFeeGradeMappingRef: CreateFeeGradeMappingRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeGradeMapping(dc: DataConnect, vars: CreateFeeGradeMappingVariables): MutationPromise<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;

interface CreateFeeGradeMappingRef {
  ...
  (dc: DataConnect, vars: CreateFeeGradeMappingVariables): MutationRef<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;
}
export const createFeeGradeMappingRef: CreateFeeGradeMappingRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeGradeMappingRef:
```typescript
const name = createFeeGradeMappingRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeGradeMapping` mutation requires an argument of type `CreateFeeGradeMappingVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeGradeMappingVariables {
  feeStructureId: UUIDString;
  gradeFrom: number;
  gradeTo: number;
  totalAmount: number;
}
```
### Return Type
Recall that executing the `CreateFeeGradeMapping` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeGradeMappingData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeGradeMappingData {
  feeGradeMapping_insert: FeeGradeMapping_Key;
}
```
### Using `CreateFeeGradeMapping`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeGradeMapping, CreateFeeGradeMappingVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeGradeMapping` mutation requires an argument of type `CreateFeeGradeMappingVariables`:
const createFeeGradeMappingVars: CreateFeeGradeMappingVariables = {
  feeStructureId: ..., 
  gradeFrom: ..., 
  gradeTo: ..., 
  totalAmount: ..., 
};

// Call the `createFeeGradeMapping()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeGradeMapping(createFeeGradeMappingVars);
// Variables can be defined inline as well.
const { data } = await createFeeGradeMapping({ feeStructureId: ..., gradeFrom: ..., gradeTo: ..., totalAmount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeGradeMapping(dataConnect, createFeeGradeMappingVars);

console.log(data.feeGradeMapping_insert);

// Or, you can use the `Promise` API.
createFeeGradeMapping(createFeeGradeMappingVars).then((response) => {
  const data = response.data;
  console.log(data.feeGradeMapping_insert);
});
```

### Using `CreateFeeGradeMapping`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeGradeMappingRef, CreateFeeGradeMappingVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeGradeMapping` mutation requires an argument of type `CreateFeeGradeMappingVariables`:
const createFeeGradeMappingVars: CreateFeeGradeMappingVariables = {
  feeStructureId: ..., 
  gradeFrom: ..., 
  gradeTo: ..., 
  totalAmount: ..., 
};

// Call the `createFeeGradeMappingRef()` function to get a reference to the mutation.
const ref = createFeeGradeMappingRef(createFeeGradeMappingVars);
// Variables can be defined inline as well.
const ref = createFeeGradeMappingRef({ feeStructureId: ..., gradeFrom: ..., gradeTo: ..., totalAmount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeGradeMappingRef(dataConnect, createFeeGradeMappingVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeGradeMapping_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeGradeMapping_insert);
});
```

## CreateFeeInstallment
You can execute the `CreateFeeInstallment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeInstallment(vars: CreateFeeInstallmentVariables): MutationPromise<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;

interface CreateFeeInstallmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeInstallmentVariables): MutationRef<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;
}
export const createFeeInstallmentRef: CreateFeeInstallmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeInstallment(dc: DataConnect, vars: CreateFeeInstallmentVariables): MutationPromise<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;

interface CreateFeeInstallmentRef {
  ...
  (dc: DataConnect, vars: CreateFeeInstallmentVariables): MutationRef<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;
}
export const createFeeInstallmentRef: CreateFeeInstallmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeInstallmentRef:
```typescript
const name = createFeeInstallmentRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeInstallment` mutation requires an argument of type `CreateFeeInstallmentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeInstallmentVariables {
  feeStructureId: UUIDString;
  name: string;
  amount: number;
  dueDate: DateString;
}
```
### Return Type
Recall that executing the `CreateFeeInstallment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeInstallmentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeInstallmentData {
  feeInstallment_insert: FeeInstallment_Key;
}
```
### Using `CreateFeeInstallment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeInstallment, CreateFeeInstallmentVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeInstallment` mutation requires an argument of type `CreateFeeInstallmentVariables`:
const createFeeInstallmentVars: CreateFeeInstallmentVariables = {
  feeStructureId: ..., 
  name: ..., 
  amount: ..., 
  dueDate: ..., 
};

// Call the `createFeeInstallment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeInstallment(createFeeInstallmentVars);
// Variables can be defined inline as well.
const { data } = await createFeeInstallment({ feeStructureId: ..., name: ..., amount: ..., dueDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeInstallment(dataConnect, createFeeInstallmentVars);

console.log(data.feeInstallment_insert);

// Or, you can use the `Promise` API.
createFeeInstallment(createFeeInstallmentVars).then((response) => {
  const data = response.data;
  console.log(data.feeInstallment_insert);
});
```

### Using `CreateFeeInstallment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeInstallmentRef, CreateFeeInstallmentVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeInstallment` mutation requires an argument of type `CreateFeeInstallmentVariables`:
const createFeeInstallmentVars: CreateFeeInstallmentVariables = {
  feeStructureId: ..., 
  name: ..., 
  amount: ..., 
  dueDate: ..., 
};

// Call the `createFeeInstallmentRef()` function to get a reference to the mutation.
const ref = createFeeInstallmentRef(createFeeInstallmentVars);
// Variables can be defined inline as well.
const ref = createFeeInstallmentRef({ feeStructureId: ..., name: ..., amount: ..., dueDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeInstallmentRef(dataConnect, createFeeInstallmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeInstallment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeInstallment_insert);
});
```

## CreateFeeDiscount
You can execute the `CreateFeeDiscount` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeDiscount(vars: CreateFeeDiscountVariables): MutationPromise<CreateFeeDiscountData, CreateFeeDiscountVariables>;

interface CreateFeeDiscountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeDiscountVariables): MutationRef<CreateFeeDiscountData, CreateFeeDiscountVariables>;
}
export const createFeeDiscountRef: CreateFeeDiscountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeDiscount(dc: DataConnect, vars: CreateFeeDiscountVariables): MutationPromise<CreateFeeDiscountData, CreateFeeDiscountVariables>;

interface CreateFeeDiscountRef {
  ...
  (dc: DataConnect, vars: CreateFeeDiscountVariables): MutationRef<CreateFeeDiscountData, CreateFeeDiscountVariables>;
}
export const createFeeDiscountRef: CreateFeeDiscountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeDiscountRef:
```typescript
const name = createFeeDiscountRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeDiscount` mutation requires an argument of type `CreateFeeDiscountVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeDiscountVariables {
  studentId: UUIDString;
  feeStructureId: UUIDString;
  feeComponentId?: UUIDString | null;
  discountType: string;
  value: number;
  reason: string;
  appliesTo: string;
}
```
### Return Type
Recall that executing the `CreateFeeDiscount` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeDiscountData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeDiscountData {
  feeDiscount_insert: FeeDiscount_Key;
}
```
### Using `CreateFeeDiscount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeDiscount, CreateFeeDiscountVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeDiscount` mutation requires an argument of type `CreateFeeDiscountVariables`:
const createFeeDiscountVars: CreateFeeDiscountVariables = {
  studentId: ..., 
  feeStructureId: ..., 
  feeComponentId: ..., // optional
  discountType: ..., 
  value: ..., 
  reason: ..., 
  appliesTo: ..., 
};

// Call the `createFeeDiscount()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeDiscount(createFeeDiscountVars);
// Variables can be defined inline as well.
const { data } = await createFeeDiscount({ studentId: ..., feeStructureId: ..., feeComponentId: ..., discountType: ..., value: ..., reason: ..., appliesTo: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeDiscount(dataConnect, createFeeDiscountVars);

console.log(data.feeDiscount_insert);

// Or, you can use the `Promise` API.
createFeeDiscount(createFeeDiscountVars).then((response) => {
  const data = response.data;
  console.log(data.feeDiscount_insert);
});
```

### Using `CreateFeeDiscount`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeDiscountRef, CreateFeeDiscountVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeDiscount` mutation requires an argument of type `CreateFeeDiscountVariables`:
const createFeeDiscountVars: CreateFeeDiscountVariables = {
  studentId: ..., 
  feeStructureId: ..., 
  feeComponentId: ..., // optional
  discountType: ..., 
  value: ..., 
  reason: ..., 
  appliesTo: ..., 
};

// Call the `createFeeDiscountRef()` function to get a reference to the mutation.
const ref = createFeeDiscountRef(createFeeDiscountVars);
// Variables can be defined inline as well.
const ref = createFeeDiscountRef({ studentId: ..., feeStructureId: ..., feeComponentId: ..., discountType: ..., value: ..., reason: ..., appliesTo: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeDiscountRef(dataConnect, createFeeDiscountVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeDiscount_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeDiscount_insert);
});
```

## CreateStudentFeeAssignment
You can execute the `CreateStudentFeeAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createStudentFeeAssignment(vars: CreateStudentFeeAssignmentVariables): MutationPromise<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;

interface CreateStudentFeeAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudentFeeAssignmentVariables): MutationRef<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;
}
export const createStudentFeeAssignmentRef: CreateStudentFeeAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createStudentFeeAssignment(dc: DataConnect, vars: CreateStudentFeeAssignmentVariables): MutationPromise<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;

interface CreateStudentFeeAssignmentRef {
  ...
  (dc: DataConnect, vars: CreateStudentFeeAssignmentVariables): MutationRef<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;
}
export const createStudentFeeAssignmentRef: CreateStudentFeeAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createStudentFeeAssignmentRef:
```typescript
const name = createStudentFeeAssignmentRef.operationName;
console.log(name);
```

### Variables
The `CreateStudentFeeAssignment` mutation requires an argument of type `CreateStudentFeeAssignmentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateStudentFeeAssignmentVariables {
  studentId: UUIDString;
  feeStructureId: UUIDString;
  totalAmount: number;
  assignedDate: DateString;
}
```
### Return Type
Recall that executing the `CreateStudentFeeAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateStudentFeeAssignmentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateStudentFeeAssignmentData {
  studentFeeAssignment_insert: StudentFeeAssignment_Key;
}
```
### Using `CreateStudentFeeAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createStudentFeeAssignment, CreateStudentFeeAssignmentVariables } from '@vidyanexus/dataconnect';

// The `CreateStudentFeeAssignment` mutation requires an argument of type `CreateStudentFeeAssignmentVariables`:
const createStudentFeeAssignmentVars: CreateStudentFeeAssignmentVariables = {
  studentId: ..., 
  feeStructureId: ..., 
  totalAmount: ..., 
  assignedDate: ..., 
};

// Call the `createStudentFeeAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createStudentFeeAssignment(createStudentFeeAssignmentVars);
// Variables can be defined inline as well.
const { data } = await createStudentFeeAssignment({ studentId: ..., feeStructureId: ..., totalAmount: ..., assignedDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createStudentFeeAssignment(dataConnect, createStudentFeeAssignmentVars);

console.log(data.studentFeeAssignment_insert);

// Or, you can use the `Promise` API.
createStudentFeeAssignment(createStudentFeeAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.studentFeeAssignment_insert);
});
```

### Using `CreateStudentFeeAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createStudentFeeAssignmentRef, CreateStudentFeeAssignmentVariables } from '@vidyanexus/dataconnect';

// The `CreateStudentFeeAssignment` mutation requires an argument of type `CreateStudentFeeAssignmentVariables`:
const createStudentFeeAssignmentVars: CreateStudentFeeAssignmentVariables = {
  studentId: ..., 
  feeStructureId: ..., 
  totalAmount: ..., 
  assignedDate: ..., 
};

// Call the `createStudentFeeAssignmentRef()` function to get a reference to the mutation.
const ref = createStudentFeeAssignmentRef(createStudentFeeAssignmentVars);
// Variables can be defined inline as well.
const ref = createStudentFeeAssignmentRef({ studentId: ..., feeStructureId: ..., totalAmount: ..., assignedDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createStudentFeeAssignmentRef(dataConnect, createStudentFeeAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.studentFeeAssignment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.studentFeeAssignment_insert);
});
```

## CreateBranchFeeSetting
You can execute the `CreateBranchFeeSetting` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createBranchFeeSetting(vars: CreateBranchFeeSettingVariables): MutationPromise<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;

interface CreateBranchFeeSettingRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBranchFeeSettingVariables): MutationRef<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;
}
export const createBranchFeeSettingRef: CreateBranchFeeSettingRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createBranchFeeSetting(dc: DataConnect, vars: CreateBranchFeeSettingVariables): MutationPromise<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;

interface CreateBranchFeeSettingRef {
  ...
  (dc: DataConnect, vars: CreateBranchFeeSettingVariables): MutationRef<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;
}
export const createBranchFeeSettingRef: CreateBranchFeeSettingRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createBranchFeeSettingRef:
```typescript
const name = createBranchFeeSettingRef.operationName;
console.log(name);
```

### Variables
The `CreateBranchFeeSetting` mutation requires an argument of type `CreateBranchFeeSettingVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateBranchFeeSettingVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  reminderOnlyMode?: boolean;
  closeRequiresPaid?: boolean;
}
```
### Return Type
Recall that executing the `CreateBranchFeeSetting` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateBranchFeeSettingData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateBranchFeeSettingData {
  branchFeeSetting_insert: BranchFeeSetting_Key;
}
```
### Using `CreateBranchFeeSetting`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createBranchFeeSetting, CreateBranchFeeSettingVariables } from '@vidyanexus/dataconnect';

// The `CreateBranchFeeSetting` mutation requires an argument of type `CreateBranchFeeSettingVariables`:
const createBranchFeeSettingVars: CreateBranchFeeSettingVariables = {
  organizationId: ..., 
  branchId: ..., 
  reminderOnlyMode: ..., // optional
  closeRequiresPaid: ..., // optional
};

// Call the `createBranchFeeSetting()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createBranchFeeSetting(createBranchFeeSettingVars);
// Variables can be defined inline as well.
const { data } = await createBranchFeeSetting({ organizationId: ..., branchId: ..., reminderOnlyMode: ..., closeRequiresPaid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createBranchFeeSetting(dataConnect, createBranchFeeSettingVars);

console.log(data.branchFeeSetting_insert);

// Or, you can use the `Promise` API.
createBranchFeeSetting(createBranchFeeSettingVars).then((response) => {
  const data = response.data;
  console.log(data.branchFeeSetting_insert);
});
```

### Using `CreateBranchFeeSetting`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createBranchFeeSettingRef, CreateBranchFeeSettingVariables } from '@vidyanexus/dataconnect';

// The `CreateBranchFeeSetting` mutation requires an argument of type `CreateBranchFeeSettingVariables`:
const createBranchFeeSettingVars: CreateBranchFeeSettingVariables = {
  organizationId: ..., 
  branchId: ..., 
  reminderOnlyMode: ..., // optional
  closeRequiresPaid: ..., // optional
};

// Call the `createBranchFeeSettingRef()` function to get a reference to the mutation.
const ref = createBranchFeeSettingRef(createBranchFeeSettingVars);
// Variables can be defined inline as well.
const ref = createBranchFeeSettingRef({ organizationId: ..., branchId: ..., reminderOnlyMode: ..., closeRequiresPaid: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createBranchFeeSettingRef(dataConnect, createBranchFeeSettingVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.branchFeeSetting_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.branchFeeSetting_insert);
});
```

## UpdateBranchFeeSetting
You can execute the `UpdateBranchFeeSetting` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateBranchFeeSetting(vars: UpdateBranchFeeSettingVariables): MutationPromise<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;

interface UpdateBranchFeeSettingRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateBranchFeeSettingVariables): MutationRef<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;
}
export const updateBranchFeeSettingRef: UpdateBranchFeeSettingRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateBranchFeeSetting(dc: DataConnect, vars: UpdateBranchFeeSettingVariables): MutationPromise<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;

interface UpdateBranchFeeSettingRef {
  ...
  (dc: DataConnect, vars: UpdateBranchFeeSettingVariables): MutationRef<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;
}
export const updateBranchFeeSettingRef: UpdateBranchFeeSettingRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateBranchFeeSettingRef:
```typescript
const name = updateBranchFeeSettingRef.operationName;
console.log(name);
```

### Variables
The `UpdateBranchFeeSetting` mutation requires an argument of type `UpdateBranchFeeSettingVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateBranchFeeSettingVariables {
  branchFeeSettingId: UUIDString;
  reminderOnlyMode?: boolean;
  closeRequiresPaid?: boolean;
}
```
### Return Type
Recall that executing the `UpdateBranchFeeSetting` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateBranchFeeSettingData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateBranchFeeSettingData {
  branchFeeSetting_update?: BranchFeeSetting_Key | null;
}
```
### Using `UpdateBranchFeeSetting`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateBranchFeeSetting, UpdateBranchFeeSettingVariables } from '@vidyanexus/dataconnect';

// The `UpdateBranchFeeSetting` mutation requires an argument of type `UpdateBranchFeeSettingVariables`:
const updateBranchFeeSettingVars: UpdateBranchFeeSettingVariables = {
  branchFeeSettingId: ..., 
  reminderOnlyMode: ..., // optional
  closeRequiresPaid: ..., // optional
};

// Call the `updateBranchFeeSetting()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateBranchFeeSetting(updateBranchFeeSettingVars);
// Variables can be defined inline as well.
const { data } = await updateBranchFeeSetting({ branchFeeSettingId: ..., reminderOnlyMode: ..., closeRequiresPaid: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateBranchFeeSetting(dataConnect, updateBranchFeeSettingVars);

console.log(data.branchFeeSetting_update);

// Or, you can use the `Promise` API.
updateBranchFeeSetting(updateBranchFeeSettingVars).then((response) => {
  const data = response.data;
  console.log(data.branchFeeSetting_update);
});
```

### Using `UpdateBranchFeeSetting`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateBranchFeeSettingRef, UpdateBranchFeeSettingVariables } from '@vidyanexus/dataconnect';

// The `UpdateBranchFeeSetting` mutation requires an argument of type `UpdateBranchFeeSettingVariables`:
const updateBranchFeeSettingVars: UpdateBranchFeeSettingVariables = {
  branchFeeSettingId: ..., 
  reminderOnlyMode: ..., // optional
  closeRequiresPaid: ..., // optional
};

// Call the `updateBranchFeeSettingRef()` function to get a reference to the mutation.
const ref = updateBranchFeeSettingRef(updateBranchFeeSettingVars);
// Variables can be defined inline as well.
const ref = updateBranchFeeSettingRef({ branchFeeSettingId: ..., reminderOnlyMode: ..., closeRequiresPaid: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateBranchFeeSettingRef(dataConnect, updateBranchFeeSettingVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.branchFeeSetting_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.branchFeeSetting_update);
});
```

## CreateNonAcademicFeeItem
You can execute the `CreateNonAcademicFeeItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createNonAcademicFeeItem(vars: CreateNonAcademicFeeItemVariables): MutationPromise<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;

interface CreateNonAcademicFeeItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNonAcademicFeeItemVariables): MutationRef<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;
}
export const createNonAcademicFeeItemRef: CreateNonAcademicFeeItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNonAcademicFeeItem(dc: DataConnect, vars: CreateNonAcademicFeeItemVariables): MutationPromise<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;

interface CreateNonAcademicFeeItemRef {
  ...
  (dc: DataConnect, vars: CreateNonAcademicFeeItemVariables): MutationRef<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;
}
export const createNonAcademicFeeItemRef: CreateNonAcademicFeeItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNonAcademicFeeItemRef:
```typescript
const name = createNonAcademicFeeItemRef.operationName;
console.log(name);
```

### Variables
The `CreateNonAcademicFeeItem` mutation requires an argument of type `CreateNonAcademicFeeItemVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNonAcademicFeeItemVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  amount: number;
  dueDate: DateString;
  category: string;
  description?: string | null;
}
```
### Return Type
Recall that executing the `CreateNonAcademicFeeItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNonAcademicFeeItemData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNonAcademicFeeItemData {
  nonAcademicFeeItem_insert: NonAcademicFeeItem_Key;
}
```
### Using `CreateNonAcademicFeeItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNonAcademicFeeItem, CreateNonAcademicFeeItemVariables } from '@vidyanexus/dataconnect';

// The `CreateNonAcademicFeeItem` mutation requires an argument of type `CreateNonAcademicFeeItemVariables`:
const createNonAcademicFeeItemVars: CreateNonAcademicFeeItemVariables = {
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  amount: ..., 
  dueDate: ..., 
  category: ..., 
  description: ..., // optional
};

// Call the `createNonAcademicFeeItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNonAcademicFeeItem(createNonAcademicFeeItemVars);
// Variables can be defined inline as well.
const { data } = await createNonAcademicFeeItem({ organizationId: ..., branchId: ..., title: ..., amount: ..., dueDate: ..., category: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNonAcademicFeeItem(dataConnect, createNonAcademicFeeItemVars);

console.log(data.nonAcademicFeeItem_insert);

// Or, you can use the `Promise` API.
createNonAcademicFeeItem(createNonAcademicFeeItemVars).then((response) => {
  const data = response.data;
  console.log(data.nonAcademicFeeItem_insert);
});
```

### Using `CreateNonAcademicFeeItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNonAcademicFeeItemRef, CreateNonAcademicFeeItemVariables } from '@vidyanexus/dataconnect';

// The `CreateNonAcademicFeeItem` mutation requires an argument of type `CreateNonAcademicFeeItemVariables`:
const createNonAcademicFeeItemVars: CreateNonAcademicFeeItemVariables = {
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  amount: ..., 
  dueDate: ..., 
  category: ..., 
  description: ..., // optional
};

// Call the `createNonAcademicFeeItemRef()` function to get a reference to the mutation.
const ref = createNonAcademicFeeItemRef(createNonAcademicFeeItemVars);
// Variables can be defined inline as well.
const ref = createNonAcademicFeeItemRef({ organizationId: ..., branchId: ..., title: ..., amount: ..., dueDate: ..., category: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNonAcademicFeeItemRef(dataConnect, createNonAcademicFeeItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.nonAcademicFeeItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.nonAcademicFeeItem_insert);
});
```

## CreateNonAcademicFeeAssignment
You can execute the `CreateNonAcademicFeeAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createNonAcademicFeeAssignment(vars: CreateNonAcademicFeeAssignmentVariables): MutationPromise<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;

interface CreateNonAcademicFeeAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNonAcademicFeeAssignmentVariables): MutationRef<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;
}
export const createNonAcademicFeeAssignmentRef: CreateNonAcademicFeeAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNonAcademicFeeAssignment(dc: DataConnect, vars: CreateNonAcademicFeeAssignmentVariables): MutationPromise<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;

interface CreateNonAcademicFeeAssignmentRef {
  ...
  (dc: DataConnect, vars: CreateNonAcademicFeeAssignmentVariables): MutationRef<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;
}
export const createNonAcademicFeeAssignmentRef: CreateNonAcademicFeeAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNonAcademicFeeAssignmentRef:
```typescript
const name = createNonAcademicFeeAssignmentRef.operationName;
console.log(name);
```

### Variables
The `CreateNonAcademicFeeAssignment` mutation requires an argument of type `CreateNonAcademicFeeAssignmentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNonAcademicFeeAssignmentVariables {
  studentId: UUIDString;
  nonAcademicFeeItemId: UUIDString;
  totalAmount: number;
  assignedDate: DateString;
  status?: string;
  statusNote?: string | null;
}
```
### Return Type
Recall that executing the `CreateNonAcademicFeeAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNonAcademicFeeAssignmentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNonAcademicFeeAssignmentData {
  nonAcademicFeeAssignment_insert: NonAcademicFeeAssignment_Key;
}
```
### Using `CreateNonAcademicFeeAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNonAcademicFeeAssignment, CreateNonAcademicFeeAssignmentVariables } from '@vidyanexus/dataconnect';

// The `CreateNonAcademicFeeAssignment` mutation requires an argument of type `CreateNonAcademicFeeAssignmentVariables`:
const createNonAcademicFeeAssignmentVars: CreateNonAcademicFeeAssignmentVariables = {
  studentId: ..., 
  nonAcademicFeeItemId: ..., 
  totalAmount: ..., 
  assignedDate: ..., 
  status: ..., // optional
  statusNote: ..., // optional
};

// Call the `createNonAcademicFeeAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNonAcademicFeeAssignment(createNonAcademicFeeAssignmentVars);
// Variables can be defined inline as well.
const { data } = await createNonAcademicFeeAssignment({ studentId: ..., nonAcademicFeeItemId: ..., totalAmount: ..., assignedDate: ..., status: ..., statusNote: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNonAcademicFeeAssignment(dataConnect, createNonAcademicFeeAssignmentVars);

console.log(data.nonAcademicFeeAssignment_insert);

// Or, you can use the `Promise` API.
createNonAcademicFeeAssignment(createNonAcademicFeeAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.nonAcademicFeeAssignment_insert);
});
```

### Using `CreateNonAcademicFeeAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNonAcademicFeeAssignmentRef, CreateNonAcademicFeeAssignmentVariables } from '@vidyanexus/dataconnect';

// The `CreateNonAcademicFeeAssignment` mutation requires an argument of type `CreateNonAcademicFeeAssignmentVariables`:
const createNonAcademicFeeAssignmentVars: CreateNonAcademicFeeAssignmentVariables = {
  studentId: ..., 
  nonAcademicFeeItemId: ..., 
  totalAmount: ..., 
  assignedDate: ..., 
  status: ..., // optional
  statusNote: ..., // optional
};

// Call the `createNonAcademicFeeAssignmentRef()` function to get a reference to the mutation.
const ref = createNonAcademicFeeAssignmentRef(createNonAcademicFeeAssignmentVars);
// Variables can be defined inline as well.
const ref = createNonAcademicFeeAssignmentRef({ studentId: ..., nonAcademicFeeItemId: ..., totalAmount: ..., assignedDate: ..., status: ..., statusNote: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNonAcademicFeeAssignmentRef(dataConnect, createNonAcademicFeeAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.nonAcademicFeeAssignment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.nonAcademicFeeAssignment_insert);
});
```

## UpdateNonAcademicFeeAssignmentStatus
You can execute the `UpdateNonAcademicFeeAssignmentStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateNonAcademicFeeAssignmentStatus(vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationPromise<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;

interface UpdateNonAcademicFeeAssignmentStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationRef<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;
}
export const updateNonAcademicFeeAssignmentStatusRef: UpdateNonAcademicFeeAssignmentStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateNonAcademicFeeAssignmentStatus(dc: DataConnect, vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationPromise<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;

interface UpdateNonAcademicFeeAssignmentStatusRef {
  ...
  (dc: DataConnect, vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationRef<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;
}
export const updateNonAcademicFeeAssignmentStatusRef: UpdateNonAcademicFeeAssignmentStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateNonAcademicFeeAssignmentStatusRef:
```typescript
const name = updateNonAcademicFeeAssignmentStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateNonAcademicFeeAssignmentStatus` mutation requires an argument of type `UpdateNonAcademicFeeAssignmentStatusVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateNonAcademicFeeAssignmentStatusVariables {
  nonAcademicFeeAssignmentId: UUIDString;
  status: string;
  paidDate?: DateString | null;
  statusNote?: string | null;
  closedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateNonAcademicFeeAssignmentStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateNonAcademicFeeAssignmentStatusData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateNonAcademicFeeAssignmentStatusData {
  nonAcademicFeeAssignment_update?: NonAcademicFeeAssignment_Key | null;
}
```
### Using `UpdateNonAcademicFeeAssignmentStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateNonAcademicFeeAssignmentStatus, UpdateNonAcademicFeeAssignmentStatusVariables } from '@vidyanexus/dataconnect';

// The `UpdateNonAcademicFeeAssignmentStatus` mutation requires an argument of type `UpdateNonAcademicFeeAssignmentStatusVariables`:
const updateNonAcademicFeeAssignmentStatusVars: UpdateNonAcademicFeeAssignmentStatusVariables = {
  nonAcademicFeeAssignmentId: ..., 
  status: ..., 
  paidDate: ..., // optional
  statusNote: ..., // optional
  closedAt: ..., // optional
};

// Call the `updateNonAcademicFeeAssignmentStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateNonAcademicFeeAssignmentStatus(updateNonAcademicFeeAssignmentStatusVars);
// Variables can be defined inline as well.
const { data } = await updateNonAcademicFeeAssignmentStatus({ nonAcademicFeeAssignmentId: ..., status: ..., paidDate: ..., statusNote: ..., closedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateNonAcademicFeeAssignmentStatus(dataConnect, updateNonAcademicFeeAssignmentStatusVars);

console.log(data.nonAcademicFeeAssignment_update);

// Or, you can use the `Promise` API.
updateNonAcademicFeeAssignmentStatus(updateNonAcademicFeeAssignmentStatusVars).then((response) => {
  const data = response.data;
  console.log(data.nonAcademicFeeAssignment_update);
});
```

### Using `UpdateNonAcademicFeeAssignmentStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateNonAcademicFeeAssignmentStatusRef, UpdateNonAcademicFeeAssignmentStatusVariables } from '@vidyanexus/dataconnect';

// The `UpdateNonAcademicFeeAssignmentStatus` mutation requires an argument of type `UpdateNonAcademicFeeAssignmentStatusVariables`:
const updateNonAcademicFeeAssignmentStatusVars: UpdateNonAcademicFeeAssignmentStatusVariables = {
  nonAcademicFeeAssignmentId: ..., 
  status: ..., 
  paidDate: ..., // optional
  statusNote: ..., // optional
  closedAt: ..., // optional
};

// Call the `updateNonAcademicFeeAssignmentStatusRef()` function to get a reference to the mutation.
const ref = updateNonAcademicFeeAssignmentStatusRef(updateNonAcademicFeeAssignmentStatusVars);
// Variables can be defined inline as well.
const ref = updateNonAcademicFeeAssignmentStatusRef({ nonAcademicFeeAssignmentId: ..., status: ..., paidDate: ..., statusNote: ..., closedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateNonAcademicFeeAssignmentStatusRef(dataConnect, updateNonAcademicFeeAssignmentStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.nonAcademicFeeAssignment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.nonAcademicFeeAssignment_update);
});
```

## RecordFeePayment
You can execute the `RecordFeePayment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
recordFeePayment(vars: RecordFeePaymentVariables): MutationPromise<RecordFeePaymentData, RecordFeePaymentVariables>;

interface RecordFeePaymentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordFeePaymentVariables): MutationRef<RecordFeePaymentData, RecordFeePaymentVariables>;
}
export const recordFeePaymentRef: RecordFeePaymentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordFeePayment(dc: DataConnect, vars: RecordFeePaymentVariables): MutationPromise<RecordFeePaymentData, RecordFeePaymentVariables>;

interface RecordFeePaymentRef {
  ...
  (dc: DataConnect, vars: RecordFeePaymentVariables): MutationRef<RecordFeePaymentData, RecordFeePaymentVariables>;
}
export const recordFeePaymentRef: RecordFeePaymentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordFeePaymentRef:
```typescript
const name = recordFeePaymentRef.operationName;
console.log(name);
```

### Variables
The `RecordFeePayment` mutation requires an argument of type `RecordFeePaymentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RecordFeePaymentVariables {
  studentId: UUIDString;
  amountPaid: number;
  paymentDate: DateString;
  paymentMode: string;
  reference?: string | null;
}
```
### Return Type
Recall that executing the `RecordFeePayment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordFeePaymentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordFeePaymentData {
  feePayment_insert: FeePayment_Key;
}
```
### Using `RecordFeePayment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordFeePayment, RecordFeePaymentVariables } from '@vidyanexus/dataconnect';

// The `RecordFeePayment` mutation requires an argument of type `RecordFeePaymentVariables`:
const recordFeePaymentVars: RecordFeePaymentVariables = {
  studentId: ..., 
  amountPaid: ..., 
  paymentDate: ..., 
  paymentMode: ..., 
  reference: ..., // optional
};

// Call the `recordFeePayment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordFeePayment(recordFeePaymentVars);
// Variables can be defined inline as well.
const { data } = await recordFeePayment({ studentId: ..., amountPaid: ..., paymentDate: ..., paymentMode: ..., reference: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordFeePayment(dataConnect, recordFeePaymentVars);

console.log(data.feePayment_insert);

// Or, you can use the `Promise` API.
recordFeePayment(recordFeePaymentVars).then((response) => {
  const data = response.data;
  console.log(data.feePayment_insert);
});
```

### Using `RecordFeePayment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordFeePaymentRef, RecordFeePaymentVariables } from '@vidyanexus/dataconnect';

// The `RecordFeePayment` mutation requires an argument of type `RecordFeePaymentVariables`:
const recordFeePaymentVars: RecordFeePaymentVariables = {
  studentId: ..., 
  amountPaid: ..., 
  paymentDate: ..., 
  paymentMode: ..., 
  reference: ..., // optional
};

// Call the `recordFeePaymentRef()` function to get a reference to the mutation.
const ref = recordFeePaymentRef(recordFeePaymentVars);
// Variables can be defined inline as well.
const ref = recordFeePaymentRef({ studentId: ..., amountPaid: ..., paymentDate: ..., paymentMode: ..., reference: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordFeePaymentRef(dataConnect, recordFeePaymentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feePayment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feePayment_insert);
});
```

## RecordFeePaymentWithReceipt
You can execute the `RecordFeePaymentWithReceipt` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
recordFeePaymentWithReceipt(vars: RecordFeePaymentWithReceiptVariables): MutationPromise<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;

interface RecordFeePaymentWithReceiptRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordFeePaymentWithReceiptVariables): MutationRef<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;
}
export const recordFeePaymentWithReceiptRef: RecordFeePaymentWithReceiptRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordFeePaymentWithReceipt(dc: DataConnect, vars: RecordFeePaymentWithReceiptVariables): MutationPromise<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;

interface RecordFeePaymentWithReceiptRef {
  ...
  (dc: DataConnect, vars: RecordFeePaymentWithReceiptVariables): MutationRef<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;
}
export const recordFeePaymentWithReceiptRef: RecordFeePaymentWithReceiptRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordFeePaymentWithReceiptRef:
```typescript
const name = recordFeePaymentWithReceiptRef.operationName;
console.log(name);
```

### Variables
The `RecordFeePaymentWithReceipt` mutation requires an argument of type `RecordFeePaymentWithReceiptVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RecordFeePaymentWithReceiptVariables {
  paymentId: UUIDString;
  receiptId: UUIDString;
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  amountPaid: number;
  paymentDate: DateString;
  paymentMode: string;
  reference?: string | null;
  receiptNumber: string;
  feeTitle: string;
  feeCategory: string;
  subtotalAmount: number;
  discountAmount?: number;
  balanceAfterPayment?: number;
  paymentReference?: string | null;
  receiptMetadata?: string | null;
  issuedBy: UUIDString;
  gatewayProvider?: string;
  gatewayOrderId?: string | null;
  gatewayPaymentId?: string | null;
  gatewaySignature?: string | null;
  gatewayExternalReference?: string | null;
  gatewayExpectedAmount: number;
  gatewayReceivedAmount?: number | null;
  gatewayCurrency?: string;
  gatewayStatus?: string;
  gatewayRawPayload?: string | null;
}
```
### Return Type
Recall that executing the `RecordFeePaymentWithReceipt` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordFeePaymentWithReceiptData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordFeePaymentWithReceiptData {
  feePayment_insert: FeePayment_Key;
  feeReceipt_insert: FeeReceipt_Key;
  paymentGatewayReconciliation_insert: PaymentGatewayReconciliation_Key;
}
```
### Using `RecordFeePaymentWithReceipt`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordFeePaymentWithReceipt, RecordFeePaymentWithReceiptVariables } from '@vidyanexus/dataconnect';

// The `RecordFeePaymentWithReceipt` mutation requires an argument of type `RecordFeePaymentWithReceiptVariables`:
const recordFeePaymentWithReceiptVars: RecordFeePaymentWithReceiptVariables = {
  paymentId: ..., 
  receiptId: ..., 
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  amountPaid: ..., 
  paymentDate: ..., 
  paymentMode: ..., 
  reference: ..., // optional
  receiptNumber: ..., 
  feeTitle: ..., 
  feeCategory: ..., 
  subtotalAmount: ..., 
  discountAmount: ..., // optional
  balanceAfterPayment: ..., // optional
  paymentReference: ..., // optional
  receiptMetadata: ..., // optional
  issuedBy: ..., 
  gatewayProvider: ..., // optional
  gatewayOrderId: ..., // optional
  gatewayPaymentId: ..., // optional
  gatewaySignature: ..., // optional
  gatewayExternalReference: ..., // optional
  gatewayExpectedAmount: ..., 
  gatewayReceivedAmount: ..., // optional
  gatewayCurrency: ..., // optional
  gatewayStatus: ..., // optional
  gatewayRawPayload: ..., // optional
};

// Call the `recordFeePaymentWithReceipt()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordFeePaymentWithReceipt(recordFeePaymentWithReceiptVars);
// Variables can be defined inline as well.
const { data } = await recordFeePaymentWithReceipt({ paymentId: ..., receiptId: ..., organizationId: ..., branchId: ..., studentId: ..., amountPaid: ..., paymentDate: ..., paymentMode: ..., reference: ..., receiptNumber: ..., feeTitle: ..., feeCategory: ..., subtotalAmount: ..., discountAmount: ..., balanceAfterPayment: ..., paymentReference: ..., receiptMetadata: ..., issuedBy: ..., gatewayProvider: ..., gatewayOrderId: ..., gatewayPaymentId: ..., gatewaySignature: ..., gatewayExternalReference: ..., gatewayExpectedAmount: ..., gatewayReceivedAmount: ..., gatewayCurrency: ..., gatewayStatus: ..., gatewayRawPayload: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordFeePaymentWithReceipt(dataConnect, recordFeePaymentWithReceiptVars);

console.log(data.feePayment_insert);
console.log(data.feeReceipt_insert);
console.log(data.paymentGatewayReconciliation_insert);

// Or, you can use the `Promise` API.
recordFeePaymentWithReceipt(recordFeePaymentWithReceiptVars).then((response) => {
  const data = response.data;
  console.log(data.feePayment_insert);
  console.log(data.feeReceipt_insert);
  console.log(data.paymentGatewayReconciliation_insert);
});
```

### Using `RecordFeePaymentWithReceipt`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordFeePaymentWithReceiptRef, RecordFeePaymentWithReceiptVariables } from '@vidyanexus/dataconnect';

// The `RecordFeePaymentWithReceipt` mutation requires an argument of type `RecordFeePaymentWithReceiptVariables`:
const recordFeePaymentWithReceiptVars: RecordFeePaymentWithReceiptVariables = {
  paymentId: ..., 
  receiptId: ..., 
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  amountPaid: ..., 
  paymentDate: ..., 
  paymentMode: ..., 
  reference: ..., // optional
  receiptNumber: ..., 
  feeTitle: ..., 
  feeCategory: ..., 
  subtotalAmount: ..., 
  discountAmount: ..., // optional
  balanceAfterPayment: ..., // optional
  paymentReference: ..., // optional
  receiptMetadata: ..., // optional
  issuedBy: ..., 
  gatewayProvider: ..., // optional
  gatewayOrderId: ..., // optional
  gatewayPaymentId: ..., // optional
  gatewaySignature: ..., // optional
  gatewayExternalReference: ..., // optional
  gatewayExpectedAmount: ..., 
  gatewayReceivedAmount: ..., // optional
  gatewayCurrency: ..., // optional
  gatewayStatus: ..., // optional
  gatewayRawPayload: ..., // optional
};

// Call the `recordFeePaymentWithReceiptRef()` function to get a reference to the mutation.
const ref = recordFeePaymentWithReceiptRef(recordFeePaymentWithReceiptVars);
// Variables can be defined inline as well.
const ref = recordFeePaymentWithReceiptRef({ paymentId: ..., receiptId: ..., organizationId: ..., branchId: ..., studentId: ..., amountPaid: ..., paymentDate: ..., paymentMode: ..., reference: ..., receiptNumber: ..., feeTitle: ..., feeCategory: ..., subtotalAmount: ..., discountAmount: ..., balanceAfterPayment: ..., paymentReference: ..., receiptMetadata: ..., issuedBy: ..., gatewayProvider: ..., gatewayOrderId: ..., gatewayPaymentId: ..., gatewaySignature: ..., gatewayExternalReference: ..., gatewayExpectedAmount: ..., gatewayReceivedAmount: ..., gatewayCurrency: ..., gatewayStatus: ..., gatewayRawPayload: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordFeePaymentWithReceiptRef(dataConnect, recordFeePaymentWithReceiptVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feePayment_insert);
console.log(data.feeReceipt_insert);
console.log(data.paymentGatewayReconciliation_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feePayment_insert);
  console.log(data.feeReceipt_insert);
  console.log(data.paymentGatewayReconciliation_insert);
});
```

## MarkFeeReceiptDownloaded
You can execute the `MarkFeeReceiptDownloaded` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
markFeeReceiptDownloaded(vars: MarkFeeReceiptDownloadedVariables): MutationPromise<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;

interface MarkFeeReceiptDownloadedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkFeeReceiptDownloadedVariables): MutationRef<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;
}
export const markFeeReceiptDownloadedRef: MarkFeeReceiptDownloadedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markFeeReceiptDownloaded(dc: DataConnect, vars: MarkFeeReceiptDownloadedVariables): MutationPromise<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;

interface MarkFeeReceiptDownloadedRef {
  ...
  (dc: DataConnect, vars: MarkFeeReceiptDownloadedVariables): MutationRef<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;
}
export const markFeeReceiptDownloadedRef: MarkFeeReceiptDownloadedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markFeeReceiptDownloadedRef:
```typescript
const name = markFeeReceiptDownloadedRef.operationName;
console.log(name);
```

### Variables
The `MarkFeeReceiptDownloaded` mutation requires an argument of type `MarkFeeReceiptDownloadedVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkFeeReceiptDownloadedVariables {
  feeReceiptId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkFeeReceiptDownloaded` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkFeeReceiptDownloadedData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkFeeReceiptDownloadedData {
  feeReceipt_update?: FeeReceipt_Key | null;
}
```
### Using `MarkFeeReceiptDownloaded`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markFeeReceiptDownloaded, MarkFeeReceiptDownloadedVariables } from '@vidyanexus/dataconnect';

// The `MarkFeeReceiptDownloaded` mutation requires an argument of type `MarkFeeReceiptDownloadedVariables`:
const markFeeReceiptDownloadedVars: MarkFeeReceiptDownloadedVariables = {
  feeReceiptId: ..., 
};

// Call the `markFeeReceiptDownloaded()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markFeeReceiptDownloaded(markFeeReceiptDownloadedVars);
// Variables can be defined inline as well.
const { data } = await markFeeReceiptDownloaded({ feeReceiptId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markFeeReceiptDownloaded(dataConnect, markFeeReceiptDownloadedVars);

console.log(data.feeReceipt_update);

// Or, you can use the `Promise` API.
markFeeReceiptDownloaded(markFeeReceiptDownloadedVars).then((response) => {
  const data = response.data;
  console.log(data.feeReceipt_update);
});
```

### Using `MarkFeeReceiptDownloaded`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markFeeReceiptDownloadedRef, MarkFeeReceiptDownloadedVariables } from '@vidyanexus/dataconnect';

// The `MarkFeeReceiptDownloaded` mutation requires an argument of type `MarkFeeReceiptDownloadedVariables`:
const markFeeReceiptDownloadedVars: MarkFeeReceiptDownloadedVariables = {
  feeReceiptId: ..., 
};

// Call the `markFeeReceiptDownloadedRef()` function to get a reference to the mutation.
const ref = markFeeReceiptDownloadedRef(markFeeReceiptDownloadedVars);
// Variables can be defined inline as well.
const ref = markFeeReceiptDownloadedRef({ feeReceiptId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markFeeReceiptDownloadedRef(dataConnect, markFeeReceiptDownloadedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeReceipt_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeReceipt_update);
});
```

## UpdatePaymentGatewayReconciliation
You can execute the `UpdatePaymentGatewayReconciliation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updatePaymentGatewayReconciliation(vars: UpdatePaymentGatewayReconciliationVariables): MutationPromise<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;

interface UpdatePaymentGatewayReconciliationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePaymentGatewayReconciliationVariables): MutationRef<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;
}
export const updatePaymentGatewayReconciliationRef: UpdatePaymentGatewayReconciliationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePaymentGatewayReconciliation(dc: DataConnect, vars: UpdatePaymentGatewayReconciliationVariables): MutationPromise<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;

interface UpdatePaymentGatewayReconciliationRef {
  ...
  (dc: DataConnect, vars: UpdatePaymentGatewayReconciliationVariables): MutationRef<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;
}
export const updatePaymentGatewayReconciliationRef: UpdatePaymentGatewayReconciliationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePaymentGatewayReconciliationRef:
```typescript
const name = updatePaymentGatewayReconciliationRef.operationName;
console.log(name);
```

### Variables
The `UpdatePaymentGatewayReconciliation` mutation requires an argument of type `UpdatePaymentGatewayReconciliationVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdatePaymentGatewayReconciliationVariables {
  paymentGatewayReconciliationId: UUIDString;
  providerOrderId?: string | null;
  providerPaymentId?: string | null;
  providerSignature?: string | null;
  externalReference?: string | null;
  receivedAmount?: number | null;
  status: string;
  rawPayload?: string | null;
  reconciledBy?: UUIDString | null;
  reconciledAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdatePaymentGatewayReconciliation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePaymentGatewayReconciliationData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePaymentGatewayReconciliationData {
  paymentGatewayReconciliation_update?: PaymentGatewayReconciliation_Key | null;
}
```
### Using `UpdatePaymentGatewayReconciliation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePaymentGatewayReconciliation, UpdatePaymentGatewayReconciliationVariables } from '@vidyanexus/dataconnect';

// The `UpdatePaymentGatewayReconciliation` mutation requires an argument of type `UpdatePaymentGatewayReconciliationVariables`:
const updatePaymentGatewayReconciliationVars: UpdatePaymentGatewayReconciliationVariables = {
  paymentGatewayReconciliationId: ..., 
  providerOrderId: ..., // optional
  providerPaymentId: ..., // optional
  providerSignature: ..., // optional
  externalReference: ..., // optional
  receivedAmount: ..., // optional
  status: ..., 
  rawPayload: ..., // optional
  reconciledBy: ..., // optional
  reconciledAt: ..., // optional
};

// Call the `updatePaymentGatewayReconciliation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePaymentGatewayReconciliation(updatePaymentGatewayReconciliationVars);
// Variables can be defined inline as well.
const { data } = await updatePaymentGatewayReconciliation({ paymentGatewayReconciliationId: ..., providerOrderId: ..., providerPaymentId: ..., providerSignature: ..., externalReference: ..., receivedAmount: ..., status: ..., rawPayload: ..., reconciledBy: ..., reconciledAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePaymentGatewayReconciliation(dataConnect, updatePaymentGatewayReconciliationVars);

console.log(data.paymentGatewayReconciliation_update);

// Or, you can use the `Promise` API.
updatePaymentGatewayReconciliation(updatePaymentGatewayReconciliationVars).then((response) => {
  const data = response.data;
  console.log(data.paymentGatewayReconciliation_update);
});
```

### Using `UpdatePaymentGatewayReconciliation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePaymentGatewayReconciliationRef, UpdatePaymentGatewayReconciliationVariables } from '@vidyanexus/dataconnect';

// The `UpdatePaymentGatewayReconciliation` mutation requires an argument of type `UpdatePaymentGatewayReconciliationVariables`:
const updatePaymentGatewayReconciliationVars: UpdatePaymentGatewayReconciliationVariables = {
  paymentGatewayReconciliationId: ..., 
  providerOrderId: ..., // optional
  providerPaymentId: ..., // optional
  providerSignature: ..., // optional
  externalReference: ..., // optional
  receivedAmount: ..., // optional
  status: ..., 
  rawPayload: ..., // optional
  reconciledBy: ..., // optional
  reconciledAt: ..., // optional
};

// Call the `updatePaymentGatewayReconciliationRef()` function to get a reference to the mutation.
const ref = updatePaymentGatewayReconciliationRef(updatePaymentGatewayReconciliationVars);
// Variables can be defined inline as well.
const ref = updatePaymentGatewayReconciliationRef({ paymentGatewayReconciliationId: ..., providerOrderId: ..., providerPaymentId: ..., providerSignature: ..., externalReference: ..., receivedAmount: ..., status: ..., rawPayload: ..., reconciledBy: ..., reconciledAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePaymentGatewayReconciliationRef(dataConnect, updatePaymentGatewayReconciliationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.paymentGatewayReconciliation_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.paymentGatewayReconciliation_update);
});
```

## CreateFeeReminder
You can execute the `CreateFeeReminder` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeeReminder(vars: CreateFeeReminderVariables): MutationPromise<CreateFeeReminderData, CreateFeeReminderVariables>;

interface CreateFeeReminderRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeReminderVariables): MutationRef<CreateFeeReminderData, CreateFeeReminderVariables>;
}
export const createFeeReminderRef: CreateFeeReminderRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeReminder(dc: DataConnect, vars: CreateFeeReminderVariables): MutationPromise<CreateFeeReminderData, CreateFeeReminderVariables>;

interface CreateFeeReminderRef {
  ...
  (dc: DataConnect, vars: CreateFeeReminderVariables): MutationRef<CreateFeeReminderData, CreateFeeReminderVariables>;
}
export const createFeeReminderRef: CreateFeeReminderRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeReminderRef:
```typescript
const name = createFeeReminderRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeReminder` mutation requires an argument of type `CreateFeeReminderVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeReminderVariables {
  studentId: UUIDString;
  message: string;
  status: string;
  category?: string;
}
```
### Return Type
Recall that executing the `CreateFeeReminder` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeReminderData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeReminderData {
  feeReminder_insert: FeeReminder_Key;
}
```
### Using `CreateFeeReminder`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeReminder, CreateFeeReminderVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeReminder` mutation requires an argument of type `CreateFeeReminderVariables`:
const createFeeReminderVars: CreateFeeReminderVariables = {
  studentId: ..., 
  message: ..., 
  status: ..., 
  category: ..., // optional
};

// Call the `createFeeReminder()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeReminder(createFeeReminderVars);
// Variables can be defined inline as well.
const { data } = await createFeeReminder({ studentId: ..., message: ..., status: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeReminder(dataConnect, createFeeReminderVars);

console.log(data.feeReminder_insert);

// Or, you can use the `Promise` API.
createFeeReminder(createFeeReminderVars).then((response) => {
  const data = response.data;
  console.log(data.feeReminder_insert);
});
```

### Using `CreateFeeReminder`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeReminderRef, CreateFeeReminderVariables } from '@vidyanexus/dataconnect';

// The `CreateFeeReminder` mutation requires an argument of type `CreateFeeReminderVariables`:
const createFeeReminderVars: CreateFeeReminderVariables = {
  studentId: ..., 
  message: ..., 
  status: ..., 
  category: ..., // optional
};

// Call the `createFeeReminderRef()` function to get a reference to the mutation.
const ref = createFeeReminderRef(createFeeReminderVars);
// Variables can be defined inline as well.
const ref = createFeeReminderRef({ studentId: ..., message: ..., status: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeReminderRef(dataConnect, createFeeReminderVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeReminder_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeReminder_insert);
});
```

## CreateEvent
You can execute the `CreateEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createEvent(vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface CreateEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
}
export const createEventRef: CreateEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createEvent(dc: DataConnect, vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface CreateEventRef {
  ...
  (dc: DataConnect, vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
}
export const createEventRef: CreateEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createEventRef:
```typescript
const name = createEventRef.operationName;
console.log(name);
```

### Variables
The `CreateEvent` mutation requires an argument of type `CreateEventVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateEventVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  description?: string | null;
  eventDate: DateString;
}
```
### Return Type
Recall that executing the `CreateEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateEventData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateEventData {
  event_insert: Event_Key;
}
```
### Using `CreateEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createEvent, CreateEventVariables } from '@vidyanexus/dataconnect';

// The `CreateEvent` mutation requires an argument of type `CreateEventVariables`:
const createEventVars: CreateEventVariables = {
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  description: ..., // optional
  eventDate: ..., 
};

// Call the `createEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createEvent(createEventVars);
// Variables can be defined inline as well.
const { data } = await createEvent({ organizationId: ..., branchId: ..., title: ..., description: ..., eventDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createEvent(dataConnect, createEventVars);

console.log(data.event_insert);

// Or, you can use the `Promise` API.
createEvent(createEventVars).then((response) => {
  const data = response.data;
  console.log(data.event_insert);
});
```

### Using `CreateEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createEventRef, CreateEventVariables } from '@vidyanexus/dataconnect';

// The `CreateEvent` mutation requires an argument of type `CreateEventVariables`:
const createEventVars: CreateEventVariables = {
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  description: ..., // optional
  eventDate: ..., 
};

// Call the `createEventRef()` function to get a reference to the mutation.
const ref = createEventRef(createEventVars);
// Variables can be defined inline as well.
const ref = createEventRef({ organizationId: ..., branchId: ..., title: ..., description: ..., eventDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createEventRef(dataConnect, createEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.event_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.event_insert);
});
```

## UpdateEvent
You can execute the `UpdateEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateEvent(vars: UpdateEventVariables): MutationPromise<UpdateEventData, UpdateEventVariables>;

interface UpdateEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEventVariables): MutationRef<UpdateEventData, UpdateEventVariables>;
}
export const updateEventRef: UpdateEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateEvent(dc: DataConnect, vars: UpdateEventVariables): MutationPromise<UpdateEventData, UpdateEventVariables>;

interface UpdateEventRef {
  ...
  (dc: DataConnect, vars: UpdateEventVariables): MutationRef<UpdateEventData, UpdateEventVariables>;
}
export const updateEventRef: UpdateEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateEventRef:
```typescript
const name = updateEventRef.operationName;
console.log(name);
```

### Variables
The `UpdateEvent` mutation requires an argument of type `UpdateEventVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateEventVariables {
  eventId: UUIDString;
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  description?: string | null;
  eventDate: DateString;
}
```
### Return Type
Recall that executing the `UpdateEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateEventData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateEventData {
  event_update?: Event_Key | null;
}
```
### Using `UpdateEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateEvent, UpdateEventVariables } from '@vidyanexus/dataconnect';

// The `UpdateEvent` mutation requires an argument of type `UpdateEventVariables`:
const updateEventVars: UpdateEventVariables = {
  eventId: ..., 
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  description: ..., // optional
  eventDate: ..., 
};

// Call the `updateEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateEvent(updateEventVars);
// Variables can be defined inline as well.
const { data } = await updateEvent({ eventId: ..., organizationId: ..., branchId: ..., title: ..., description: ..., eventDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateEvent(dataConnect, updateEventVars);

console.log(data.event_update);

// Or, you can use the `Promise` API.
updateEvent(updateEventVars).then((response) => {
  const data = response.data;
  console.log(data.event_update);
});
```

### Using `UpdateEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateEventRef, UpdateEventVariables } from '@vidyanexus/dataconnect';

// The `UpdateEvent` mutation requires an argument of type `UpdateEventVariables`:
const updateEventVars: UpdateEventVariables = {
  eventId: ..., 
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  description: ..., // optional
  eventDate: ..., 
};

// Call the `updateEventRef()` function to get a reference to the mutation.
const ref = updateEventRef(updateEventVars);
// Variables can be defined inline as well.
const ref = updateEventRef({ eventId: ..., organizationId: ..., branchId: ..., title: ..., description: ..., eventDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateEventRef(dataConnect, updateEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.event_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.event_update);
});
```

## CreateStudent
You can execute the `CreateStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createStudent(vars: CreateStudentVariables): MutationPromise<CreateStudentData, CreateStudentVariables>;

interface CreateStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudentVariables): MutationRef<CreateStudentData, CreateStudentVariables>;
}
export const createStudentRef: CreateStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createStudent(dc: DataConnect, vars: CreateStudentVariables): MutationPromise<CreateStudentData, CreateStudentVariables>;

interface CreateStudentRef {
  ...
  (dc: DataConnect, vars: CreateStudentVariables): MutationRef<CreateStudentData, CreateStudentVariables>;
}
export const createStudentRef: CreateStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createStudentRef:
```typescript
const name = createStudentRef.operationName;
console.log(name);
```

### Variables
The `CreateStudent` mutation requires an argument of type `CreateStudentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  parentId?: UUIDString | null;
  name: string;
  dob?: DateString | null;
  gender?: string;
  category?: string | null;
  admissionNumber?: string;
  fatherName?: string;
  motherName?: string;
  parentPhone?: string;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string;
}
```
### Return Type
Recall that executing the `CreateStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateStudentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateStudentData {
  student_insert: Student_Key;
}
```
### Using `CreateStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createStudent, CreateStudentVariables } from '@vidyanexus/dataconnect';

// The `CreateStudent` mutation requires an argument of type `CreateStudentVariables`:
const createStudentVars: CreateStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  parentId: ..., // optional
  name: ..., 
  dob: ..., // optional
  gender: ..., // optional
  category: ..., // optional
  admissionNumber: ..., // optional
  fatherName: ..., // optional
  motherName: ..., // optional
  parentPhone: ..., // optional
  parentEmail: ..., // optional
  aadhaarNumber: ..., // optional
  religion: ..., // optional
  transferCertificateId: ..., // optional
  previousSchool: ..., // optional
  parentHighestQualification: ..., // optional
};

// Call the `createStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createStudent(createStudentVars);
// Variables can be defined inline as well.
const { data } = await createStudent({ organizationId: ..., branchId: ..., classId: ..., parentId: ..., name: ..., dob: ..., gender: ..., category: ..., admissionNumber: ..., fatherName: ..., motherName: ..., parentPhone: ..., parentEmail: ..., aadhaarNumber: ..., religion: ..., transferCertificateId: ..., previousSchool: ..., parentHighestQualification: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createStudent(dataConnect, createStudentVars);

console.log(data.student_insert);

// Or, you can use the `Promise` API.
createStudent(createStudentVars).then((response) => {
  const data = response.data;
  console.log(data.student_insert);
});
```

### Using `CreateStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createStudentRef, CreateStudentVariables } from '@vidyanexus/dataconnect';

// The `CreateStudent` mutation requires an argument of type `CreateStudentVariables`:
const createStudentVars: CreateStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  parentId: ..., // optional
  name: ..., 
  dob: ..., // optional
  gender: ..., // optional
  category: ..., // optional
  admissionNumber: ..., // optional
  fatherName: ..., // optional
  motherName: ..., // optional
  parentPhone: ..., // optional
  parentEmail: ..., // optional
  aadhaarNumber: ..., // optional
  religion: ..., // optional
  transferCertificateId: ..., // optional
  previousSchool: ..., // optional
  parentHighestQualification: ..., // optional
};

// Call the `createStudentRef()` function to get a reference to the mutation.
const ref = createStudentRef(createStudentVars);
// Variables can be defined inline as well.
const ref = createStudentRef({ organizationId: ..., branchId: ..., classId: ..., parentId: ..., name: ..., dob: ..., gender: ..., category: ..., admissionNumber: ..., fatherName: ..., motherName: ..., parentPhone: ..., parentEmail: ..., aadhaarNumber: ..., religion: ..., transferCertificateId: ..., previousSchool: ..., parentHighestQualification: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createStudentRef(dataConnect, createStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_insert);
});
```

## UpdateStudent
You can execute the `UpdateStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateStudent(vars: UpdateStudentVariables): MutationPromise<UpdateStudentData, UpdateStudentVariables>;

interface UpdateStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudentVariables): MutationRef<UpdateStudentData, UpdateStudentVariables>;
}
export const updateStudentRef: UpdateStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateStudent(dc: DataConnect, vars: UpdateStudentVariables): MutationPromise<UpdateStudentData, UpdateStudentVariables>;

interface UpdateStudentRef {
  ...
  (dc: DataConnect, vars: UpdateStudentVariables): MutationRef<UpdateStudentData, UpdateStudentVariables>;
}
export const updateStudentRef: UpdateStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateStudentRef:
```typescript
const name = updateStudentRef.operationName;
console.log(name);
```

### Variables
The `UpdateStudent` mutation requires an argument of type `UpdateStudentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateStudentVariables {
  studentId: UUIDString;
  classId: UUIDString;
  parentId?: UUIDString | null;
  name: string;
  dob?: DateString | null;
  gender?: string;
  category?: string | null;
  admissionNumber?: string;
  fatherName?: string;
  motherName?: string;
  parentPhone?: string;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string;
}
```
### Return Type
Recall that executing the `UpdateStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateStudentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateStudentData {
  student_update?: Student_Key | null;
}
```
### Using `UpdateStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateStudent, UpdateStudentVariables } from '@vidyanexus/dataconnect';

// The `UpdateStudent` mutation requires an argument of type `UpdateStudentVariables`:
const updateStudentVars: UpdateStudentVariables = {
  studentId: ..., 
  classId: ..., 
  parentId: ..., // optional
  name: ..., 
  dob: ..., // optional
  gender: ..., // optional
  category: ..., // optional
  admissionNumber: ..., // optional
  fatherName: ..., // optional
  motherName: ..., // optional
  parentPhone: ..., // optional
  parentEmail: ..., // optional
  aadhaarNumber: ..., // optional
  religion: ..., // optional
  transferCertificateId: ..., // optional
  previousSchool: ..., // optional
  parentHighestQualification: ..., // optional
};

// Call the `updateStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateStudent(updateStudentVars);
// Variables can be defined inline as well.
const { data } = await updateStudent({ studentId: ..., classId: ..., parentId: ..., name: ..., dob: ..., gender: ..., category: ..., admissionNumber: ..., fatherName: ..., motherName: ..., parentPhone: ..., parentEmail: ..., aadhaarNumber: ..., religion: ..., transferCertificateId: ..., previousSchool: ..., parentHighestQualification: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateStudent(dataConnect, updateStudentVars);

console.log(data.student_update);

// Or, you can use the `Promise` API.
updateStudent(updateStudentVars).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

### Using `UpdateStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateStudentRef, UpdateStudentVariables } from '@vidyanexus/dataconnect';

// The `UpdateStudent` mutation requires an argument of type `UpdateStudentVariables`:
const updateStudentVars: UpdateStudentVariables = {
  studentId: ..., 
  classId: ..., 
  parentId: ..., // optional
  name: ..., 
  dob: ..., // optional
  gender: ..., // optional
  category: ..., // optional
  admissionNumber: ..., // optional
  fatherName: ..., // optional
  motherName: ..., // optional
  parentPhone: ..., // optional
  parentEmail: ..., // optional
  aadhaarNumber: ..., // optional
  religion: ..., // optional
  transferCertificateId: ..., // optional
  previousSchool: ..., // optional
  parentHighestQualification: ..., // optional
};

// Call the `updateStudentRef()` function to get a reference to the mutation.
const ref = updateStudentRef(updateStudentVars);
// Variables can be defined inline as well.
const ref = updateStudentRef({ studentId: ..., classId: ..., parentId: ..., name: ..., dob: ..., gender: ..., category: ..., admissionNumber: ..., fatherName: ..., motherName: ..., parentPhone: ..., parentEmail: ..., aadhaarNumber: ..., religion: ..., transferCertificateId: ..., previousSchool: ..., parentHighestQualification: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateStudentRef(dataConnect, updateStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

## CreateStudentLanguageSelection
You can execute the `CreateStudentLanguageSelection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createStudentLanguageSelection(vars: CreateStudentLanguageSelectionVariables): MutationPromise<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;

interface CreateStudentLanguageSelectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudentLanguageSelectionVariables): MutationRef<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;
}
export const createStudentLanguageSelectionRef: CreateStudentLanguageSelectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createStudentLanguageSelection(dc: DataConnect, vars: CreateStudentLanguageSelectionVariables): MutationPromise<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;

interface CreateStudentLanguageSelectionRef {
  ...
  (dc: DataConnect, vars: CreateStudentLanguageSelectionVariables): MutationRef<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;
}
export const createStudentLanguageSelectionRef: CreateStudentLanguageSelectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createStudentLanguageSelectionRef:
```typescript
const name = createStudentLanguageSelectionRef.operationName;
console.log(name);
```

### Variables
The `CreateStudentLanguageSelection` mutation requires an argument of type `CreateStudentLanguageSelectionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateStudentLanguageSelectionVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  languageOptionId: UUIDString;
  languageSlot: string;
  classSubjectId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateStudentLanguageSelection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateStudentLanguageSelectionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateStudentLanguageSelectionData {
  studentLanguageSelection_insert: StudentLanguageSelection_Key;
}
```
### Using `CreateStudentLanguageSelection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createStudentLanguageSelection, CreateStudentLanguageSelectionVariables } from '@vidyanexus/dataconnect';

// The `CreateStudentLanguageSelection` mutation requires an argument of type `CreateStudentLanguageSelectionVariables`:
const createStudentLanguageSelectionVars: CreateStudentLanguageSelectionVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  languageOptionId: ..., 
  languageSlot: ..., 
  classSubjectId: ..., // optional
};

// Call the `createStudentLanguageSelection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createStudentLanguageSelection(createStudentLanguageSelectionVars);
// Variables can be defined inline as well.
const { data } = await createStudentLanguageSelection({ organizationId: ..., branchId: ..., studentId: ..., languageOptionId: ..., languageSlot: ..., classSubjectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createStudentLanguageSelection(dataConnect, createStudentLanguageSelectionVars);

console.log(data.studentLanguageSelection_insert);

// Or, you can use the `Promise` API.
createStudentLanguageSelection(createStudentLanguageSelectionVars).then((response) => {
  const data = response.data;
  console.log(data.studentLanguageSelection_insert);
});
```

### Using `CreateStudentLanguageSelection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createStudentLanguageSelectionRef, CreateStudentLanguageSelectionVariables } from '@vidyanexus/dataconnect';

// The `CreateStudentLanguageSelection` mutation requires an argument of type `CreateStudentLanguageSelectionVariables`:
const createStudentLanguageSelectionVars: CreateStudentLanguageSelectionVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  languageOptionId: ..., 
  languageSlot: ..., 
  classSubjectId: ..., // optional
};

// Call the `createStudentLanguageSelectionRef()` function to get a reference to the mutation.
const ref = createStudentLanguageSelectionRef(createStudentLanguageSelectionVars);
// Variables can be defined inline as well.
const ref = createStudentLanguageSelectionRef({ organizationId: ..., branchId: ..., studentId: ..., languageOptionId: ..., languageSlot: ..., classSubjectId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createStudentLanguageSelectionRef(dataConnect, createStudentLanguageSelectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.studentLanguageSelection_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.studentLanguageSelection_insert);
});
```

## UpdateStudentLanguageSelection
You can execute the `UpdateStudentLanguageSelection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateStudentLanguageSelection(vars: UpdateStudentLanguageSelectionVariables): MutationPromise<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;

interface UpdateStudentLanguageSelectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudentLanguageSelectionVariables): MutationRef<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;
}
export const updateStudentLanguageSelectionRef: UpdateStudentLanguageSelectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateStudentLanguageSelection(dc: DataConnect, vars: UpdateStudentLanguageSelectionVariables): MutationPromise<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;

interface UpdateStudentLanguageSelectionRef {
  ...
  (dc: DataConnect, vars: UpdateStudentLanguageSelectionVariables): MutationRef<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;
}
export const updateStudentLanguageSelectionRef: UpdateStudentLanguageSelectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateStudentLanguageSelectionRef:
```typescript
const name = updateStudentLanguageSelectionRef.operationName;
console.log(name);
```

### Variables
The `UpdateStudentLanguageSelection` mutation requires an argument of type `UpdateStudentLanguageSelectionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateStudentLanguageSelectionVariables {
  studentLanguageSelectionId: UUIDString;
  languageOptionId: UUIDString;
  classSubjectId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `UpdateStudentLanguageSelection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateStudentLanguageSelectionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateStudentLanguageSelectionData {
  studentLanguageSelection_update?: StudentLanguageSelection_Key | null;
}
```
### Using `UpdateStudentLanguageSelection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateStudentLanguageSelection, UpdateStudentLanguageSelectionVariables } from '@vidyanexus/dataconnect';

// The `UpdateStudentLanguageSelection` mutation requires an argument of type `UpdateStudentLanguageSelectionVariables`:
const updateStudentLanguageSelectionVars: UpdateStudentLanguageSelectionVariables = {
  studentLanguageSelectionId: ..., 
  languageOptionId: ..., 
  classSubjectId: ..., // optional
};

// Call the `updateStudentLanguageSelection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateStudentLanguageSelection(updateStudentLanguageSelectionVars);
// Variables can be defined inline as well.
const { data } = await updateStudentLanguageSelection({ studentLanguageSelectionId: ..., languageOptionId: ..., classSubjectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateStudentLanguageSelection(dataConnect, updateStudentLanguageSelectionVars);

console.log(data.studentLanguageSelection_update);

// Or, you can use the `Promise` API.
updateStudentLanguageSelection(updateStudentLanguageSelectionVars).then((response) => {
  const data = response.data;
  console.log(data.studentLanguageSelection_update);
});
```

### Using `UpdateStudentLanguageSelection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateStudentLanguageSelectionRef, UpdateStudentLanguageSelectionVariables } from '@vidyanexus/dataconnect';

// The `UpdateStudentLanguageSelection` mutation requires an argument of type `UpdateStudentLanguageSelectionVariables`:
const updateStudentLanguageSelectionVars: UpdateStudentLanguageSelectionVariables = {
  studentLanguageSelectionId: ..., 
  languageOptionId: ..., 
  classSubjectId: ..., // optional
};

// Call the `updateStudentLanguageSelectionRef()` function to get a reference to the mutation.
const ref = updateStudentLanguageSelectionRef(updateStudentLanguageSelectionVars);
// Variables can be defined inline as well.
const ref = updateStudentLanguageSelectionRef({ studentLanguageSelectionId: ..., languageOptionId: ..., classSubjectId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateStudentLanguageSelectionRef(dataConnect, updateStudentLanguageSelectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.studentLanguageSelection_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.studentLanguageSelection_update);
});
```

## DeleteStudentLanguageSelection
You can execute the `DeleteStudentLanguageSelection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteStudentLanguageSelection(vars: DeleteStudentLanguageSelectionVariables): MutationPromise<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;

interface DeleteStudentLanguageSelectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteStudentLanguageSelectionVariables): MutationRef<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;
}
export const deleteStudentLanguageSelectionRef: DeleteStudentLanguageSelectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteStudentLanguageSelection(dc: DataConnect, vars: DeleteStudentLanguageSelectionVariables): MutationPromise<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;

interface DeleteStudentLanguageSelectionRef {
  ...
  (dc: DataConnect, vars: DeleteStudentLanguageSelectionVariables): MutationRef<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;
}
export const deleteStudentLanguageSelectionRef: DeleteStudentLanguageSelectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteStudentLanguageSelectionRef:
```typescript
const name = deleteStudentLanguageSelectionRef.operationName;
console.log(name);
```

### Variables
The `DeleteStudentLanguageSelection` mutation requires an argument of type `DeleteStudentLanguageSelectionVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteStudentLanguageSelectionVariables {
  studentLanguageSelectionId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteStudentLanguageSelection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteStudentLanguageSelectionData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteStudentLanguageSelectionData {
  studentLanguageSelection_delete?: StudentLanguageSelection_Key | null;
}
```
### Using `DeleteStudentLanguageSelection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteStudentLanguageSelection, DeleteStudentLanguageSelectionVariables } from '@vidyanexus/dataconnect';

// The `DeleteStudentLanguageSelection` mutation requires an argument of type `DeleteStudentLanguageSelectionVariables`:
const deleteStudentLanguageSelectionVars: DeleteStudentLanguageSelectionVariables = {
  studentLanguageSelectionId: ..., 
};

// Call the `deleteStudentLanguageSelection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteStudentLanguageSelection(deleteStudentLanguageSelectionVars);
// Variables can be defined inline as well.
const { data } = await deleteStudentLanguageSelection({ studentLanguageSelectionId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteStudentLanguageSelection(dataConnect, deleteStudentLanguageSelectionVars);

console.log(data.studentLanguageSelection_delete);

// Or, you can use the `Promise` API.
deleteStudentLanguageSelection(deleteStudentLanguageSelectionVars).then((response) => {
  const data = response.data;
  console.log(data.studentLanguageSelection_delete);
});
```

### Using `DeleteStudentLanguageSelection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteStudentLanguageSelectionRef, DeleteStudentLanguageSelectionVariables } from '@vidyanexus/dataconnect';

// The `DeleteStudentLanguageSelection` mutation requires an argument of type `DeleteStudentLanguageSelectionVariables`:
const deleteStudentLanguageSelectionVars: DeleteStudentLanguageSelectionVariables = {
  studentLanguageSelectionId: ..., 
};

// Call the `deleteStudentLanguageSelectionRef()` function to get a reference to the mutation.
const ref = deleteStudentLanguageSelectionRef(deleteStudentLanguageSelectionVars);
// Variables can be defined inline as well.
const ref = deleteStudentLanguageSelectionRef({ studentLanguageSelectionId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteStudentLanguageSelectionRef(dataConnect, deleteStudentLanguageSelectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.studentLanguageSelection_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.studentLanguageSelection_delete);
});
```

## PromoteStudent
You can execute the `PromoteStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
promoteStudent(vars: PromoteStudentVariables): MutationPromise<PromoteStudentData, PromoteStudentVariables>;

interface PromoteStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: PromoteStudentVariables): MutationRef<PromoteStudentData, PromoteStudentVariables>;
}
export const promoteStudentRef: PromoteStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
promoteStudent(dc: DataConnect, vars: PromoteStudentVariables): MutationPromise<PromoteStudentData, PromoteStudentVariables>;

interface PromoteStudentRef {
  ...
  (dc: DataConnect, vars: PromoteStudentVariables): MutationRef<PromoteStudentData, PromoteStudentVariables>;
}
export const promoteStudentRef: PromoteStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the promoteStudentRef:
```typescript
const name = promoteStudentRef.operationName;
console.log(name);
```

### Variables
The `PromoteStudent` mutation requires an argument of type `PromoteStudentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface PromoteStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  sourceClassId: UUIDString;
  targetClassId: UUIDString;
  targetAcademicYearId: UUIDString;
  actionDate: DateString;
  createdBy: UUIDString;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `PromoteStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `PromoteStudentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface PromoteStudentData {
  student_update?: Student_Key | null;
  studentAcademicRecord_insert: StudentAcademicRecord_Key;
}
```
### Using `PromoteStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, promoteStudent, PromoteStudentVariables } from '@vidyanexus/dataconnect';

// The `PromoteStudent` mutation requires an argument of type `PromoteStudentVariables`:
const promoteStudentVars: PromoteStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  sourceClassId: ..., 
  targetClassId: ..., 
  targetAcademicYearId: ..., 
  actionDate: ..., 
  createdBy: ..., 
  notes: ..., // optional
};

// Call the `promoteStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await promoteStudent(promoteStudentVars);
// Variables can be defined inline as well.
const { data } = await promoteStudent({ organizationId: ..., branchId: ..., studentId: ..., sourceClassId: ..., targetClassId: ..., targetAcademicYearId: ..., actionDate: ..., createdBy: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await promoteStudent(dataConnect, promoteStudentVars);

console.log(data.student_update);
console.log(data.studentAcademicRecord_insert);

// Or, you can use the `Promise` API.
promoteStudent(promoteStudentVars).then((response) => {
  const data = response.data;
  console.log(data.student_update);
  console.log(data.studentAcademicRecord_insert);
});
```

### Using `PromoteStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, promoteStudentRef, PromoteStudentVariables } from '@vidyanexus/dataconnect';

// The `PromoteStudent` mutation requires an argument of type `PromoteStudentVariables`:
const promoteStudentVars: PromoteStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  sourceClassId: ..., 
  targetClassId: ..., 
  targetAcademicYearId: ..., 
  actionDate: ..., 
  createdBy: ..., 
  notes: ..., // optional
};

// Call the `promoteStudentRef()` function to get a reference to the mutation.
const ref = promoteStudentRef(promoteStudentVars);
// Variables can be defined inline as well.
const ref = promoteStudentRef({ organizationId: ..., branchId: ..., studentId: ..., sourceClassId: ..., targetClassId: ..., targetAcademicYearId: ..., actionDate: ..., createdBy: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = promoteStudentRef(dataConnect, promoteStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);
console.log(data.studentAcademicRecord_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
  console.log(data.studentAcademicRecord_insert);
});
```

## TransferStudent
You can execute the `TransferStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
transferStudent(vars: TransferStudentVariables): MutationPromise<TransferStudentData, TransferStudentVariables>;

interface TransferStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: TransferStudentVariables): MutationRef<TransferStudentData, TransferStudentVariables>;
}
export const transferStudentRef: TransferStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
transferStudent(dc: DataConnect, vars: TransferStudentVariables): MutationPromise<TransferStudentData, TransferStudentVariables>;

interface TransferStudentRef {
  ...
  (dc: DataConnect, vars: TransferStudentVariables): MutationRef<TransferStudentData, TransferStudentVariables>;
}
export const transferStudentRef: TransferStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the transferStudentRef:
```typescript
const name = transferStudentRef.operationName;
console.log(name);
```

### Variables
The `TransferStudent` mutation requires an argument of type `TransferStudentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface TransferStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  sourceClassId: UUIDString;
  academicYearId: UUIDString;
  actionDate: DateString;
  createdBy: UUIDString;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `TransferStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `TransferStudentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface TransferStudentData {
  student_update?: Student_Key | null;
  studentAcademicRecord_insert: StudentAcademicRecord_Key;
}
```
### Using `TransferStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, transferStudent, TransferStudentVariables } from '@vidyanexus/dataconnect';

// The `TransferStudent` mutation requires an argument of type `TransferStudentVariables`:
const transferStudentVars: TransferStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  sourceClassId: ..., 
  academicYearId: ..., 
  actionDate: ..., 
  createdBy: ..., 
  notes: ..., // optional
};

// Call the `transferStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await transferStudent(transferStudentVars);
// Variables can be defined inline as well.
const { data } = await transferStudent({ organizationId: ..., branchId: ..., studentId: ..., sourceClassId: ..., academicYearId: ..., actionDate: ..., createdBy: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await transferStudent(dataConnect, transferStudentVars);

console.log(data.student_update);
console.log(data.studentAcademicRecord_insert);

// Or, you can use the `Promise` API.
transferStudent(transferStudentVars).then((response) => {
  const data = response.data;
  console.log(data.student_update);
  console.log(data.studentAcademicRecord_insert);
});
```

### Using `TransferStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, transferStudentRef, TransferStudentVariables } from '@vidyanexus/dataconnect';

// The `TransferStudent` mutation requires an argument of type `TransferStudentVariables`:
const transferStudentVars: TransferStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  sourceClassId: ..., 
  academicYearId: ..., 
  actionDate: ..., 
  createdBy: ..., 
  notes: ..., // optional
};

// Call the `transferStudentRef()` function to get a reference to the mutation.
const ref = transferStudentRef(transferStudentVars);
// Variables can be defined inline as well.
const ref = transferStudentRef({ organizationId: ..., branchId: ..., studentId: ..., sourceClassId: ..., academicYearId: ..., actionDate: ..., createdBy: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = transferStudentRef(dataConnect, transferStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);
console.log(data.studentAcademicRecord_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
  console.log(data.studentAcademicRecord_insert);
});
```

## PassoutStudent
You can execute the `PassoutStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
passoutStudent(vars: PassoutStudentVariables): MutationPromise<PassoutStudentData, PassoutStudentVariables>;

interface PassoutStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: PassoutStudentVariables): MutationRef<PassoutStudentData, PassoutStudentVariables>;
}
export const passoutStudentRef: PassoutStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
passoutStudent(dc: DataConnect, vars: PassoutStudentVariables): MutationPromise<PassoutStudentData, PassoutStudentVariables>;

interface PassoutStudentRef {
  ...
  (dc: DataConnect, vars: PassoutStudentVariables): MutationRef<PassoutStudentData, PassoutStudentVariables>;
}
export const passoutStudentRef: PassoutStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the passoutStudentRef:
```typescript
const name = passoutStudentRef.operationName;
console.log(name);
```

### Variables
The `PassoutStudent` mutation requires an argument of type `PassoutStudentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface PassoutStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  sourceClassId: UUIDString;
  academicYearId: UUIDString;
  actionDate: DateString;
  createdBy: UUIDString;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `PassoutStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `PassoutStudentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface PassoutStudentData {
  student_update?: Student_Key | null;
  studentAcademicRecord_insert: StudentAcademicRecord_Key;
}
```
### Using `PassoutStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, passoutStudent, PassoutStudentVariables } from '@vidyanexus/dataconnect';

// The `PassoutStudent` mutation requires an argument of type `PassoutStudentVariables`:
const passoutStudentVars: PassoutStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  sourceClassId: ..., 
  academicYearId: ..., 
  actionDate: ..., 
  createdBy: ..., 
  notes: ..., // optional
};

// Call the `passoutStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await passoutStudent(passoutStudentVars);
// Variables can be defined inline as well.
const { data } = await passoutStudent({ organizationId: ..., branchId: ..., studentId: ..., sourceClassId: ..., academicYearId: ..., actionDate: ..., createdBy: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await passoutStudent(dataConnect, passoutStudentVars);

console.log(data.student_update);
console.log(data.studentAcademicRecord_insert);

// Or, you can use the `Promise` API.
passoutStudent(passoutStudentVars).then((response) => {
  const data = response.data;
  console.log(data.student_update);
  console.log(data.studentAcademicRecord_insert);
});
```

### Using `PassoutStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, passoutStudentRef, PassoutStudentVariables } from '@vidyanexus/dataconnect';

// The `PassoutStudent` mutation requires an argument of type `PassoutStudentVariables`:
const passoutStudentVars: PassoutStudentVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  sourceClassId: ..., 
  academicYearId: ..., 
  actionDate: ..., 
  createdBy: ..., 
  notes: ..., // optional
};

// Call the `passoutStudentRef()` function to get a reference to the mutation.
const ref = passoutStudentRef(passoutStudentVars);
// Variables can be defined inline as well.
const ref = passoutStudentRef({ organizationId: ..., branchId: ..., studentId: ..., sourceClassId: ..., academicYearId: ..., actionDate: ..., createdBy: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = passoutStudentRef(dataConnect, passoutStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);
console.log(data.studentAcademicRecord_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
  console.log(data.studentAcademicRecord_insert);
});
```

## AddHoliday
You can execute the `AddHoliday` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
addHoliday(vars: AddHolidayVariables): MutationPromise<AddHolidayData, AddHolidayVariables>;

interface AddHolidayRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddHolidayVariables): MutationRef<AddHolidayData, AddHolidayVariables>;
}
export const addHolidayRef: AddHolidayRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addHoliday(dc: DataConnect, vars: AddHolidayVariables): MutationPromise<AddHolidayData, AddHolidayVariables>;

interface AddHolidayRef {
  ...
  (dc: DataConnect, vars: AddHolidayVariables): MutationRef<AddHolidayData, AddHolidayVariables>;
}
export const addHolidayRef: AddHolidayRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addHolidayRef:
```typescript
const name = addHolidayRef.operationName;
console.log(name);
```

### Variables
The `AddHoliday` mutation requires an argument of type `AddHolidayVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddHolidayVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  date: DateString;
  description?: string | null;
}
```
### Return Type
Recall that executing the `AddHoliday` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddHolidayData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddHolidayData {
  holiday_insert: Holiday_Key;
}
```
### Using `AddHoliday`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addHoliday, AddHolidayVariables } from '@vidyanexus/dataconnect';

// The `AddHoliday` mutation requires an argument of type `AddHolidayVariables`:
const addHolidayVars: AddHolidayVariables = {
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  date: ..., 
  description: ..., // optional
};

// Call the `addHoliday()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addHoliday(addHolidayVars);
// Variables can be defined inline as well.
const { data } = await addHoliday({ organizationId: ..., branchId: ..., title: ..., date: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addHoliday(dataConnect, addHolidayVars);

console.log(data.holiday_insert);

// Or, you can use the `Promise` API.
addHoliday(addHolidayVars).then((response) => {
  const data = response.data;
  console.log(data.holiday_insert);
});
```

### Using `AddHoliday`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addHolidayRef, AddHolidayVariables } from '@vidyanexus/dataconnect';

// The `AddHoliday` mutation requires an argument of type `AddHolidayVariables`:
const addHolidayVars: AddHolidayVariables = {
  organizationId: ..., 
  branchId: ..., 
  title: ..., 
  date: ..., 
  description: ..., // optional
};

// Call the `addHolidayRef()` function to get a reference to the mutation.
const ref = addHolidayRef(addHolidayVars);
// Variables can be defined inline as well.
const ref = addHolidayRef({ organizationId: ..., branchId: ..., title: ..., date: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addHolidayRef(dataConnect, addHolidayVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.holiday_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.holiday_insert);
});
```

## DeleteTimetableEntry
You can execute the `DeleteTimetableEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteTimetableEntry(vars: DeleteTimetableEntryVariables): MutationPromise<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;

interface DeleteTimetableEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTimetableEntryVariables): MutationRef<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;
}
export const deleteTimetableEntryRef: DeleteTimetableEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTimetableEntry(dc: DataConnect, vars: DeleteTimetableEntryVariables): MutationPromise<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;

interface DeleteTimetableEntryRef {
  ...
  (dc: DataConnect, vars: DeleteTimetableEntryVariables): MutationRef<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;
}
export const deleteTimetableEntryRef: DeleteTimetableEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTimetableEntryRef:
```typescript
const name = deleteTimetableEntryRef.operationName;
console.log(name);
```

### Variables
The `DeleteTimetableEntry` mutation requires an argument of type `DeleteTimetableEntryVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTimetableEntryVariables {
  timetableEntryId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTimetableEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTimetableEntryData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTimetableEntryData {
  timetableEntry_delete?: Timetable_Key | null;
}
```
### Using `DeleteTimetableEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTimetableEntry, DeleteTimetableEntryVariables } from '@vidyanexus/dataconnect';

// The `DeleteTimetableEntry` mutation requires an argument of type `DeleteTimetableEntryVariables`:
const deleteTimetableEntryVars: DeleteTimetableEntryVariables = {
  timetableEntryId: ..., 
};

// Call the `deleteTimetableEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTimetableEntry(deleteTimetableEntryVars);
// Variables can be defined inline as well.
const { data } = await deleteTimetableEntry({ timetableEntryId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTimetableEntry(dataConnect, deleteTimetableEntryVars);

console.log(data.timetableEntry_delete);

// Or, you can use the `Promise` API.
deleteTimetableEntry(deleteTimetableEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timetableEntry_delete);
});
```

### Using `DeleteTimetableEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTimetableEntryRef, DeleteTimetableEntryVariables } from '@vidyanexus/dataconnect';

// The `DeleteTimetableEntry` mutation requires an argument of type `DeleteTimetableEntryVariables`:
const deleteTimetableEntryVars: DeleteTimetableEntryVariables = {
  timetableEntryId: ..., 
};

// Call the `deleteTimetableEntryRef()` function to get a reference to the mutation.
const ref = deleteTimetableEntryRef(deleteTimetableEntryVars);
// Variables can be defined inline as well.
const ref = deleteTimetableEntryRef({ timetableEntryId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTimetableEntryRef(dataConnect, deleteTimetableEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timetableEntry_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timetableEntry_delete);
});
```

## CreateTimetableEntry
You can execute the `CreateTimetableEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createTimetableEntry(vars: CreateTimetableEntryVariables): MutationPromise<CreateTimetableEntryData, CreateTimetableEntryVariables>;

interface CreateTimetableEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTimetableEntryVariables): MutationRef<CreateTimetableEntryData, CreateTimetableEntryVariables>;
}
export const createTimetableEntryRef: CreateTimetableEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTimetableEntry(dc: DataConnect, vars: CreateTimetableEntryVariables): MutationPromise<CreateTimetableEntryData, CreateTimetableEntryVariables>;

interface CreateTimetableEntryRef {
  ...
  (dc: DataConnect, vars: CreateTimetableEntryVariables): MutationRef<CreateTimetableEntryData, CreateTimetableEntryVariables>;
}
export const createTimetableEntryRef: CreateTimetableEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTimetableEntryRef:
```typescript
const name = createTimetableEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateTimetableEntry` mutation requires an argument of type `CreateTimetableEntryVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTimetableEntryVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  teacherId: UUIDString;
  topic?: string | null;
}
```
### Return Type
Recall that executing the `CreateTimetableEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTimetableEntryData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTimetableEntryData {
  timetableEntry_insert: Timetable_Key;
}
```
### Using `CreateTimetableEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTimetableEntry, CreateTimetableEntryVariables } from '@vidyanexus/dataconnect';

// The `CreateTimetableEntry` mutation requires an argument of type `CreateTimetableEntryVariables`:
const createTimetableEntryVars: CreateTimetableEntryVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  dayOfWeek: ..., 
  periodNumber: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  teacherId: ..., 
  topic: ..., // optional
};

// Call the `createTimetableEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTimetableEntry(createTimetableEntryVars);
// Variables can be defined inline as well.
const { data } = await createTimetableEntry({ organizationId: ..., branchId: ..., classId: ..., dayOfWeek: ..., periodNumber: ..., classSubjectId: ..., subjectId: ..., subject: ..., teacherId: ..., topic: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTimetableEntry(dataConnect, createTimetableEntryVars);

console.log(data.timetableEntry_insert);

// Or, you can use the `Promise` API.
createTimetableEntry(createTimetableEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timetableEntry_insert);
});
```

### Using `CreateTimetableEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTimetableEntryRef, CreateTimetableEntryVariables } from '@vidyanexus/dataconnect';

// The `CreateTimetableEntry` mutation requires an argument of type `CreateTimetableEntryVariables`:
const createTimetableEntryVars: CreateTimetableEntryVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  dayOfWeek: ..., 
  periodNumber: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  teacherId: ..., 
  topic: ..., // optional
};

// Call the `createTimetableEntryRef()` function to get a reference to the mutation.
const ref = createTimetableEntryRef(createTimetableEntryVars);
// Variables can be defined inline as well.
const ref = createTimetableEntryRef({ organizationId: ..., branchId: ..., classId: ..., dayOfWeek: ..., periodNumber: ..., classSubjectId: ..., subjectId: ..., subject: ..., teacherId: ..., topic: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTimetableEntryRef(dataConnect, createTimetableEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timetableEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timetableEntry_insert);
});
```

## UpdateTimetableEntry
You can execute the `UpdateTimetableEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateTimetableEntry(vars: UpdateTimetableEntryVariables): MutationPromise<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;

interface UpdateTimetableEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTimetableEntryVariables): MutationRef<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;
}
export const updateTimetableEntryRef: UpdateTimetableEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTimetableEntry(dc: DataConnect, vars: UpdateTimetableEntryVariables): MutationPromise<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;

interface UpdateTimetableEntryRef {
  ...
  (dc: DataConnect, vars: UpdateTimetableEntryVariables): MutationRef<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;
}
export const updateTimetableEntryRef: UpdateTimetableEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTimetableEntryRef:
```typescript
const name = updateTimetableEntryRef.operationName;
console.log(name);
```

### Variables
The `UpdateTimetableEntry` mutation requires an argument of type `UpdateTimetableEntryVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTimetableEntryVariables {
  timetableEntryId: UUIDString;
  classId: UUIDString;
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  teacherId: UUIDString;
  topic?: string | null;
}
```
### Return Type
Recall that executing the `UpdateTimetableEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTimetableEntryData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTimetableEntryData {
  timetableEntry_update?: Timetable_Key | null;
}
```
### Using `UpdateTimetableEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTimetableEntry, UpdateTimetableEntryVariables } from '@vidyanexus/dataconnect';

// The `UpdateTimetableEntry` mutation requires an argument of type `UpdateTimetableEntryVariables`:
const updateTimetableEntryVars: UpdateTimetableEntryVariables = {
  timetableEntryId: ..., 
  classId: ..., 
  dayOfWeek: ..., 
  periodNumber: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  teacherId: ..., 
  topic: ..., // optional
};

// Call the `updateTimetableEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTimetableEntry(updateTimetableEntryVars);
// Variables can be defined inline as well.
const { data } = await updateTimetableEntry({ timetableEntryId: ..., classId: ..., dayOfWeek: ..., periodNumber: ..., classSubjectId: ..., subjectId: ..., subject: ..., teacherId: ..., topic: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTimetableEntry(dataConnect, updateTimetableEntryVars);

console.log(data.timetableEntry_update);

// Or, you can use the `Promise` API.
updateTimetableEntry(updateTimetableEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timetableEntry_update);
});
```

### Using `UpdateTimetableEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTimetableEntryRef, UpdateTimetableEntryVariables } from '@vidyanexus/dataconnect';

// The `UpdateTimetableEntry` mutation requires an argument of type `UpdateTimetableEntryVariables`:
const updateTimetableEntryVars: UpdateTimetableEntryVariables = {
  timetableEntryId: ..., 
  classId: ..., 
  dayOfWeek: ..., 
  periodNumber: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  teacherId: ..., 
  topic: ..., // optional
};

// Call the `updateTimetableEntryRef()` function to get a reference to the mutation.
const ref = updateTimetableEntryRef(updateTimetableEntryVars);
// Variables can be defined inline as well.
const ref = updateTimetableEntryRef({ timetableEntryId: ..., classId: ..., dayOfWeek: ..., periodNumber: ..., classSubjectId: ..., subjectId: ..., subject: ..., teacherId: ..., topic: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTimetableEntryRef(dataConnect, updateTimetableEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timetableEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timetableEntry_update);
});
```

## CreateStaffRecord
You can execute the `CreateStaffRecord` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createStaffRecord(vars: CreateStaffRecordVariables): MutationPromise<CreateStaffRecordData, CreateStaffRecordVariables>;

interface CreateStaffRecordRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStaffRecordVariables): MutationRef<CreateStaffRecordData, CreateStaffRecordVariables>;
}
export const createStaffRecordRef: CreateStaffRecordRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createStaffRecord(dc: DataConnect, vars: CreateStaffRecordVariables): MutationPromise<CreateStaffRecordData, CreateStaffRecordVariables>;

interface CreateStaffRecordRef {
  ...
  (dc: DataConnect, vars: CreateStaffRecordVariables): MutationRef<CreateStaffRecordData, CreateStaffRecordVariables>;
}
export const createStaffRecordRef: CreateStaffRecordRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createStaffRecordRef:
```typescript
const name = createStaffRecordRef.operationName;
console.log(name);
```

### Variables
The `CreateStaffRecord` mutation requires an argument of type `CreateStaffRecordVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateStaffRecordVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  designation: string;
  isClassTeacher: boolean;
}
```
### Return Type
Recall that executing the `CreateStaffRecord` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateStaffRecordData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateStaffRecordData {
  staffMember_insert: Staff_Key;
}
```
### Using `CreateStaffRecord`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createStaffRecord, CreateStaffRecordVariables } from '@vidyanexus/dataconnect';

// The `CreateStaffRecord` mutation requires an argument of type `CreateStaffRecordVariables`:
const createStaffRecordVars: CreateStaffRecordVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  designation: ..., 
  isClassTeacher: ..., 
};

// Call the `createStaffRecord()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createStaffRecord(createStaffRecordVars);
// Variables can be defined inline as well.
const { data } = await createStaffRecord({ organizationId: ..., branchId: ..., userId: ..., designation: ..., isClassTeacher: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createStaffRecord(dataConnect, createStaffRecordVars);

console.log(data.staffMember_insert);

// Or, you can use the `Promise` API.
createStaffRecord(createStaffRecordVars).then((response) => {
  const data = response.data;
  console.log(data.staffMember_insert);
});
```

### Using `CreateStaffRecord`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createStaffRecordRef, CreateStaffRecordVariables } from '@vidyanexus/dataconnect';

// The `CreateStaffRecord` mutation requires an argument of type `CreateStaffRecordVariables`:
const createStaffRecordVars: CreateStaffRecordVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  designation: ..., 
  isClassTeacher: ..., 
};

// Call the `createStaffRecordRef()` function to get a reference to the mutation.
const ref = createStaffRecordRef(createStaffRecordVars);
// Variables can be defined inline as well.
const ref = createStaffRecordRef({ organizationId: ..., branchId: ..., userId: ..., designation: ..., isClassTeacher: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createStaffRecordRef(dataConnect, createStaffRecordVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.staffMember_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.staffMember_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  userId: UUIDString;
  name: string;
  phone?: string | null;
  role: string;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@vidyanexus/dataconnect';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  userId: ..., 
  name: ..., 
  phone: ..., // optional
  role: ..., 
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ userId: ..., name: ..., phone: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@vidyanexus/dataconnect';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  userId: ..., 
  name: ..., 
  phone: ..., // optional
  role: ..., 
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ userId: ..., name: ..., phone: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## UpdateUserPasswordSetupState
You can execute the `UpdateUserPasswordSetupState` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateUserPasswordSetupState(vars: UpdateUserPasswordSetupStateVariables): MutationPromise<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;

interface UpdateUserPasswordSetupStateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserPasswordSetupStateVariables): MutationRef<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;
}
export const updateUserPasswordSetupStateRef: UpdateUserPasswordSetupStateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUserPasswordSetupState(dc: DataConnect, vars: UpdateUserPasswordSetupStateVariables): MutationPromise<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;

interface UpdateUserPasswordSetupStateRef {
  ...
  (dc: DataConnect, vars: UpdateUserPasswordSetupStateVariables): MutationRef<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;
}
export const updateUserPasswordSetupStateRef: UpdateUserPasswordSetupStateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserPasswordSetupStateRef:
```typescript
const name = updateUserPasswordSetupStateRef.operationName;
console.log(name);
```

### Variables
The `UpdateUserPasswordSetupState` mutation requires an argument of type `UpdateUserPasswordSetupStateVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserPasswordSetupStateVariables {
  userId: UUIDString;
  requiresPasswordSetup: boolean;
}
```
### Return Type
Recall that executing the `UpdateUserPasswordSetupState` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserPasswordSetupStateData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserPasswordSetupStateData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUserPasswordSetupState`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUserPasswordSetupState, UpdateUserPasswordSetupStateVariables } from '@vidyanexus/dataconnect';

// The `UpdateUserPasswordSetupState` mutation requires an argument of type `UpdateUserPasswordSetupStateVariables`:
const updateUserPasswordSetupStateVars: UpdateUserPasswordSetupStateVariables = {
  userId: ..., 
  requiresPasswordSetup: ..., 
};

// Call the `updateUserPasswordSetupState()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUserPasswordSetupState(updateUserPasswordSetupStateVars);
// Variables can be defined inline as well.
const { data } = await updateUserPasswordSetupState({ userId: ..., requiresPasswordSetup: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUserPasswordSetupState(dataConnect, updateUserPasswordSetupStateVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUserPasswordSetupState(updateUserPasswordSetupStateVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUserPasswordSetupState`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserPasswordSetupStateRef, UpdateUserPasswordSetupStateVariables } from '@vidyanexus/dataconnect';

// The `UpdateUserPasswordSetupState` mutation requires an argument of type `UpdateUserPasswordSetupStateVariables`:
const updateUserPasswordSetupStateVars: UpdateUserPasswordSetupStateVariables = {
  userId: ..., 
  requiresPasswordSetup: ..., 
};

// Call the `updateUserPasswordSetupStateRef()` function to get a reference to the mutation.
const ref = updateUserPasswordSetupStateRef(updateUserPasswordSetupStateVars);
// Variables can be defined inline as well.
const ref = updateUserPasswordSetupStateRef({ userId: ..., requiresPasswordSetup: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserPasswordSetupStateRef(dataConnect, updateUserPasswordSetupStateVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## UpdateStaffRecord
You can execute the `UpdateStaffRecord` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateStaffRecord(vars: UpdateStaffRecordVariables): MutationPromise<UpdateStaffRecordData, UpdateStaffRecordVariables>;

interface UpdateStaffRecordRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStaffRecordVariables): MutationRef<UpdateStaffRecordData, UpdateStaffRecordVariables>;
}
export const updateStaffRecordRef: UpdateStaffRecordRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateStaffRecord(dc: DataConnect, vars: UpdateStaffRecordVariables): MutationPromise<UpdateStaffRecordData, UpdateStaffRecordVariables>;

interface UpdateStaffRecordRef {
  ...
  (dc: DataConnect, vars: UpdateStaffRecordVariables): MutationRef<UpdateStaffRecordData, UpdateStaffRecordVariables>;
}
export const updateStaffRecordRef: UpdateStaffRecordRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateStaffRecordRef:
```typescript
const name = updateStaffRecordRef.operationName;
console.log(name);
```

### Variables
The `UpdateStaffRecord` mutation requires an argument of type `UpdateStaffRecordVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateStaffRecordVariables {
  staffId: UUIDString;
  designation: string;
  isClassTeacher: boolean;
}
```
### Return Type
Recall that executing the `UpdateStaffRecord` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateStaffRecordData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateStaffRecordData {
  staffMember_update?: Staff_Key | null;
}
```
### Using `UpdateStaffRecord`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateStaffRecord, UpdateStaffRecordVariables } from '@vidyanexus/dataconnect';

// The `UpdateStaffRecord` mutation requires an argument of type `UpdateStaffRecordVariables`:
const updateStaffRecordVars: UpdateStaffRecordVariables = {
  staffId: ..., 
  designation: ..., 
  isClassTeacher: ..., 
};

// Call the `updateStaffRecord()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateStaffRecord(updateStaffRecordVars);
// Variables can be defined inline as well.
const { data } = await updateStaffRecord({ staffId: ..., designation: ..., isClassTeacher: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateStaffRecord(dataConnect, updateStaffRecordVars);

console.log(data.staffMember_update);

// Or, you can use the `Promise` API.
updateStaffRecord(updateStaffRecordVars).then((response) => {
  const data = response.data;
  console.log(data.staffMember_update);
});
```

### Using `UpdateStaffRecord`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateStaffRecordRef, UpdateStaffRecordVariables } from '@vidyanexus/dataconnect';

// The `UpdateStaffRecord` mutation requires an argument of type `UpdateStaffRecordVariables`:
const updateStaffRecordVars: UpdateStaffRecordVariables = {
  staffId: ..., 
  designation: ..., 
  isClassTeacher: ..., 
};

// Call the `updateStaffRecordRef()` function to get a reference to the mutation.
const ref = updateStaffRecordRef(updateStaffRecordVars);
// Variables can be defined inline as well.
const ref = updateStaffRecordRef({ staffId: ..., designation: ..., isClassTeacher: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateStaffRecordRef(dataConnect, updateStaffRecordVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.staffMember_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.staffMember_update);
});
```

## DeactivateUser
You can execute the `DeactivateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deactivateUser(vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;

interface DeactivateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
}
export const deactivateUserRef: DeactivateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deactivateUser(dc: DataConnect, vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;

interface DeactivateUserRef {
  ...
  (dc: DataConnect, vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
}
export const deactivateUserRef: DeactivateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deactivateUserRef:
```typescript
const name = deactivateUserRef.operationName;
console.log(name);
```

### Variables
The `DeactivateUser` mutation requires an argument of type `DeactivateUserVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeactivateUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `DeactivateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeactivateUserData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeactivateUserData {
  user_update?: User_Key | null;
}
```
### Using `DeactivateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deactivateUser, DeactivateUserVariables } from '@vidyanexus/dataconnect';

// The `DeactivateUser` mutation requires an argument of type `DeactivateUserVariables`:
const deactivateUserVars: DeactivateUserVariables = {
  userId: ..., 
};

// Call the `deactivateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deactivateUser(deactivateUserVars);
// Variables can be defined inline as well.
const { data } = await deactivateUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deactivateUser(dataConnect, deactivateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
deactivateUser(deactivateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `DeactivateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deactivateUserRef, DeactivateUserVariables } from '@vidyanexus/dataconnect';

// The `DeactivateUser` mutation requires an argument of type `DeactivateUserVariables`:
const deactivateUserVars: DeactivateUserVariables = {
  userId: ..., 
};

// Call the `deactivateUserRef()` function to get a reference to the mutation.
const ref = deactivateUserRef(deactivateUserVars);
// Variables can be defined inline as well.
const ref = deactivateUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deactivateUserRef(dataConnect, deactivateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## RecordAttendance
You can execute the `RecordAttendance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
recordAttendance(vars: RecordAttendanceVariables): MutationPromise<RecordAttendanceData, RecordAttendanceVariables>;

interface RecordAttendanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordAttendanceVariables): MutationRef<RecordAttendanceData, RecordAttendanceVariables>;
}
export const recordAttendanceRef: RecordAttendanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordAttendance(dc: DataConnect, vars: RecordAttendanceVariables): MutationPromise<RecordAttendanceData, RecordAttendanceVariables>;

interface RecordAttendanceRef {
  ...
  (dc: DataConnect, vars: RecordAttendanceVariables): MutationRef<RecordAttendanceData, RecordAttendanceVariables>;
}
export const recordAttendanceRef: RecordAttendanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordAttendanceRef:
```typescript
const name = recordAttendanceRef.operationName;
console.log(name);
```

### Variables
The `RecordAttendance` mutation requires an argument of type `RecordAttendanceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RecordAttendanceVariables {
  studentId: UUIDString;
  classId: UUIDString;
  date: DateString;
  status: string;
}
```
### Return Type
Recall that executing the `RecordAttendance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordAttendanceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordAttendanceData {
  attendanceRecord_insert: Attendance_Key;
}
```
### Using `RecordAttendance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordAttendance, RecordAttendanceVariables } from '@vidyanexus/dataconnect';

// The `RecordAttendance` mutation requires an argument of type `RecordAttendanceVariables`:
const recordAttendanceVars: RecordAttendanceVariables = {
  studentId: ..., 
  classId: ..., 
  date: ..., 
  status: ..., 
};

// Call the `recordAttendance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordAttendance(recordAttendanceVars);
// Variables can be defined inline as well.
const { data } = await recordAttendance({ studentId: ..., classId: ..., date: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordAttendance(dataConnect, recordAttendanceVars);

console.log(data.attendanceRecord_insert);

// Or, you can use the `Promise` API.
recordAttendance(recordAttendanceVars).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_insert);
});
```

### Using `RecordAttendance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordAttendanceRef, RecordAttendanceVariables } from '@vidyanexus/dataconnect';

// The `RecordAttendance` mutation requires an argument of type `RecordAttendanceVariables`:
const recordAttendanceVars: RecordAttendanceVariables = {
  studentId: ..., 
  classId: ..., 
  date: ..., 
  status: ..., 
};

// Call the `recordAttendanceRef()` function to get a reference to the mutation.
const ref = recordAttendanceRef(recordAttendanceVars);
// Variables can be defined inline as well.
const ref = recordAttendanceRef({ studentId: ..., classId: ..., date: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordAttendanceRef(dataConnect, recordAttendanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.attendanceRecord_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_insert);
});
```

## UpdateAttendance
You can execute the `UpdateAttendance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateAttendance(vars: UpdateAttendanceVariables): MutationPromise<UpdateAttendanceData, UpdateAttendanceVariables>;

interface UpdateAttendanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAttendanceVariables): MutationRef<UpdateAttendanceData, UpdateAttendanceVariables>;
}
export const updateAttendanceRef: UpdateAttendanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAttendance(dc: DataConnect, vars: UpdateAttendanceVariables): MutationPromise<UpdateAttendanceData, UpdateAttendanceVariables>;

interface UpdateAttendanceRef {
  ...
  (dc: DataConnect, vars: UpdateAttendanceVariables): MutationRef<UpdateAttendanceData, UpdateAttendanceVariables>;
}
export const updateAttendanceRef: UpdateAttendanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAttendanceRef:
```typescript
const name = updateAttendanceRef.operationName;
console.log(name);
```

### Variables
The `UpdateAttendance` mutation requires an argument of type `UpdateAttendanceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAttendanceVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateAttendance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAttendanceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAttendanceData {
  attendanceRecord_update?: Attendance_Key | null;
}
```
### Using `UpdateAttendance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAttendance, UpdateAttendanceVariables } from '@vidyanexus/dataconnect';

// The `UpdateAttendance` mutation requires an argument of type `UpdateAttendanceVariables`:
const updateAttendanceVars: UpdateAttendanceVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateAttendance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAttendance(updateAttendanceVars);
// Variables can be defined inline as well.
const { data } = await updateAttendance({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAttendance(dataConnect, updateAttendanceVars);

console.log(data.attendanceRecord_update);

// Or, you can use the `Promise` API.
updateAttendance(updateAttendanceVars).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_update);
});
```

### Using `UpdateAttendance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAttendanceRef, UpdateAttendanceVariables } from '@vidyanexus/dataconnect';

// The `UpdateAttendance` mutation requires an argument of type `UpdateAttendanceVariables`:
const updateAttendanceVars: UpdateAttendanceVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateAttendanceRef()` function to get a reference to the mutation.
const ref = updateAttendanceRef(updateAttendanceVars);
// Variables can be defined inline as well.
const ref = updateAttendanceRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAttendanceRef(dataConnect, updateAttendanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.attendanceRecord_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_update);
});
```

## CreateAssignment
You can execute the `CreateAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createAssignment(vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;

interface CreateAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
}
export const createAssignmentRef: CreateAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAssignment(dc: DataConnect, vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;

interface CreateAssignmentRef {
  ...
  (dc: DataConnect, vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
}
export const createAssignmentRef: CreateAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAssignmentRef:
```typescript
const name = createAssignmentRef.operationName;
console.log(name);
```

### Variables
The `CreateAssignment` mutation requires an argument of type `CreateAssignmentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAssignmentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl?: string | null;
  dueDate?: DateString | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAssignmentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAssignmentData {
  assignment_insert: Assignment_Key;
}
```
### Using `CreateAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAssignment, CreateAssignmentVariables } from '@vidyanexus/dataconnect';

// The `CreateAssignment` mutation requires an argument of type `CreateAssignmentVariables`:
const createAssignmentVars: CreateAssignmentVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., // optional
  dueDate: ..., // optional
  createdBy: ..., 
};

// Call the `createAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAssignment(createAssignmentVars);
// Variables can be defined inline as well.
const { data } = await createAssignment({ organizationId: ..., branchId: ..., classId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., dueDate: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAssignment(dataConnect, createAssignmentVars);

console.log(data.assignment_insert);

// Or, you can use the `Promise` API.
createAssignment(createAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_insert);
});
```

### Using `CreateAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAssignmentRef, CreateAssignmentVariables } from '@vidyanexus/dataconnect';

// The `CreateAssignment` mutation requires an argument of type `CreateAssignmentVariables`:
const createAssignmentVars: CreateAssignmentVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., // optional
  dueDate: ..., // optional
  createdBy: ..., 
};

// Call the `createAssignmentRef()` function to get a reference to the mutation.
const ref = createAssignmentRef(createAssignmentVars);
// Variables can be defined inline as well.
const ref = createAssignmentRef({ organizationId: ..., branchId: ..., classId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., dueDate: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAssignmentRef(dataConnect, createAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_insert);
});
```

## UpdateAssignment
You can execute the `UpdateAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateAssignment(vars: UpdateAssignmentVariables): MutationPromise<UpdateAssignmentData, UpdateAssignmentVariables>;

interface UpdateAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAssignmentVariables): MutationRef<UpdateAssignmentData, UpdateAssignmentVariables>;
}
export const updateAssignmentRef: UpdateAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAssignment(dc: DataConnect, vars: UpdateAssignmentVariables): MutationPromise<UpdateAssignmentData, UpdateAssignmentVariables>;

interface UpdateAssignmentRef {
  ...
  (dc: DataConnect, vars: UpdateAssignmentVariables): MutationRef<UpdateAssignmentData, UpdateAssignmentVariables>;
}
export const updateAssignmentRef: UpdateAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAssignmentRef:
```typescript
const name = updateAssignmentRef.operationName;
console.log(name);
```

### Variables
The `UpdateAssignment` mutation requires an argument of type `UpdateAssignmentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAssignmentVariables {
  assignmentId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl?: string | null;
  dueDate?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAssignmentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAssignmentData {
  assignment_update?: Assignment_Key | null;
}
```
### Using `UpdateAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAssignment, UpdateAssignmentVariables } from '@vidyanexus/dataconnect';

// The `UpdateAssignment` mutation requires an argument of type `UpdateAssignmentVariables`:
const updateAssignmentVars: UpdateAssignmentVariables = {
  assignmentId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., // optional
  dueDate: ..., // optional
};

// Call the `updateAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAssignment(updateAssignmentVars);
// Variables can be defined inline as well.
const { data } = await updateAssignment({ assignmentId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., dueDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAssignment(dataConnect, updateAssignmentVars);

console.log(data.assignment_update);

// Or, you can use the `Promise` API.
updateAssignment(updateAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_update);
});
```

### Using `UpdateAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAssignmentRef, UpdateAssignmentVariables } from '@vidyanexus/dataconnect';

// The `UpdateAssignment` mutation requires an argument of type `UpdateAssignmentVariables`:
const updateAssignmentVars: UpdateAssignmentVariables = {
  assignmentId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., // optional
  dueDate: ..., // optional
};

// Call the `updateAssignmentRef()` function to get a reference to the mutation.
const ref = updateAssignmentRef(updateAssignmentVars);
// Variables can be defined inline as well.
const ref = updateAssignmentRef({ assignmentId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., dueDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAssignmentRef(dataConnect, updateAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_update);
});
```

## DeleteAssignment
You can execute the `DeleteAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteAssignment(vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;

interface DeleteAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
}
export const deleteAssignmentRef: DeleteAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAssignment(dc: DataConnect, vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;

interface DeleteAssignmentRef {
  ...
  (dc: DataConnect, vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
}
export const deleteAssignmentRef: DeleteAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAssignmentRef:
```typescript
const name = deleteAssignmentRef.operationName;
console.log(name);
```

### Variables
The `DeleteAssignment` mutation requires an argument of type `DeleteAssignmentVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAssignmentVariables {
  assignmentId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAssignmentData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAssignmentData {
  assignment_delete?: Assignment_Key | null;
}
```
### Using `DeleteAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAssignment, DeleteAssignmentVariables } from '@vidyanexus/dataconnect';

// The `DeleteAssignment` mutation requires an argument of type `DeleteAssignmentVariables`:
const deleteAssignmentVars: DeleteAssignmentVariables = {
  assignmentId: ..., 
};

// Call the `deleteAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAssignment(deleteAssignmentVars);
// Variables can be defined inline as well.
const { data } = await deleteAssignment({ assignmentId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAssignment(dataConnect, deleteAssignmentVars);

console.log(data.assignment_delete);

// Or, you can use the `Promise` API.
deleteAssignment(deleteAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_delete);
});
```

### Using `DeleteAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAssignmentRef, DeleteAssignmentVariables } from '@vidyanexus/dataconnect';

// The `DeleteAssignment` mutation requires an argument of type `DeleteAssignmentVariables`:
const deleteAssignmentVars: DeleteAssignmentVariables = {
  assignmentId: ..., 
};

// Call the `deleteAssignmentRef()` function to get a reference to the mutation.
const ref = deleteAssignmentRef(deleteAssignmentVars);
// Variables can be defined inline as well.
const ref = deleteAssignmentRef({ assignmentId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAssignmentRef(dataConnect, deleteAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_delete);
});
```

## CreateMaterial
You can execute the `CreateMaterial` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createMaterial(vars: CreateMaterialVariables): MutationPromise<CreateMaterialData, CreateMaterialVariables>;

interface CreateMaterialRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMaterialVariables): MutationRef<CreateMaterialData, CreateMaterialVariables>;
}
export const createMaterialRef: CreateMaterialRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMaterial(dc: DataConnect, vars: CreateMaterialVariables): MutationPromise<CreateMaterialData, CreateMaterialVariables>;

interface CreateMaterialRef {
  ...
  (dc: DataConnect, vars: CreateMaterialVariables): MutationRef<CreateMaterialData, CreateMaterialVariables>;
}
export const createMaterialRef: CreateMaterialRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMaterialRef:
```typescript
const name = createMaterialRef.operationName;
console.log(name);
```

### Variables
The `CreateMaterial` mutation requires an argument of type `CreateMaterialVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateMaterialVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl: string;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateMaterial` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMaterialData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMaterialData {
  material_insert: Material_Key;
}
```
### Using `CreateMaterial`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMaterial, CreateMaterialVariables } from '@vidyanexus/dataconnect';

// The `CreateMaterial` mutation requires an argument of type `CreateMaterialVariables`:
const createMaterialVars: CreateMaterialVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., 
  createdBy: ..., 
};

// Call the `createMaterial()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMaterial(createMaterialVars);
// Variables can be defined inline as well.
const { data } = await createMaterial({ organizationId: ..., branchId: ..., classId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMaterial(dataConnect, createMaterialVars);

console.log(data.material_insert);

// Or, you can use the `Promise` API.
createMaterial(createMaterialVars).then((response) => {
  const data = response.data;
  console.log(data.material_insert);
});
```

### Using `CreateMaterial`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMaterialRef, CreateMaterialVariables } from '@vidyanexus/dataconnect';

// The `CreateMaterial` mutation requires an argument of type `CreateMaterialVariables`:
const createMaterialVars: CreateMaterialVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., 
  createdBy: ..., 
};

// Call the `createMaterialRef()` function to get a reference to the mutation.
const ref = createMaterialRef(createMaterialVars);
// Variables can be defined inline as well.
const ref = createMaterialRef({ organizationId: ..., branchId: ..., classId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMaterialRef(dataConnect, createMaterialVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.material_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.material_insert);
});
```

## UpdateMaterial
You can execute the `UpdateMaterial` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateMaterial(vars: UpdateMaterialVariables): MutationPromise<UpdateMaterialData, UpdateMaterialVariables>;

interface UpdateMaterialRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMaterialVariables): MutationRef<UpdateMaterialData, UpdateMaterialVariables>;
}
export const updateMaterialRef: UpdateMaterialRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMaterial(dc: DataConnect, vars: UpdateMaterialVariables): MutationPromise<UpdateMaterialData, UpdateMaterialVariables>;

interface UpdateMaterialRef {
  ...
  (dc: DataConnect, vars: UpdateMaterialVariables): MutationRef<UpdateMaterialData, UpdateMaterialVariables>;
}
export const updateMaterialRef: UpdateMaterialRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMaterialRef:
```typescript
const name = updateMaterialRef.operationName;
console.log(name);
```

### Variables
The `UpdateMaterial` mutation requires an argument of type `UpdateMaterialVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMaterialVariables {
  materialId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl: string;
}
```
### Return Type
Recall that executing the `UpdateMaterial` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMaterialData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMaterialData {
  material_update?: Material_Key | null;
}
```
### Using `UpdateMaterial`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMaterial, UpdateMaterialVariables } from '@vidyanexus/dataconnect';

// The `UpdateMaterial` mutation requires an argument of type `UpdateMaterialVariables`:
const updateMaterialVars: UpdateMaterialVariables = {
  materialId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., 
};

// Call the `updateMaterial()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMaterial(updateMaterialVars);
// Variables can be defined inline as well.
const { data } = await updateMaterial({ materialId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMaterial(dataConnect, updateMaterialVars);

console.log(data.material_update);

// Or, you can use the `Promise` API.
updateMaterial(updateMaterialVars).then((response) => {
  const data = response.data;
  console.log(data.material_update);
});
```

### Using `UpdateMaterial`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMaterialRef, UpdateMaterialVariables } from '@vidyanexus/dataconnect';

// The `UpdateMaterial` mutation requires an argument of type `UpdateMaterialVariables`:
const updateMaterialVars: UpdateMaterialVariables = {
  materialId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  title: ..., 
  description: ..., // optional
  fileUrl: ..., 
};

// Call the `updateMaterialRef()` function to get a reference to the mutation.
const ref = updateMaterialRef(updateMaterialVars);
// Variables can be defined inline as well.
const ref = updateMaterialRef({ materialId: ..., classSubjectId: ..., subjectId: ..., title: ..., description: ..., fileUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMaterialRef(dataConnect, updateMaterialVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.material_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.material_update);
});
```

## DeleteMaterial
You can execute the `DeleteMaterial` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteMaterial(vars: DeleteMaterialVariables): MutationPromise<DeleteMaterialData, DeleteMaterialVariables>;

interface DeleteMaterialRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMaterialVariables): MutationRef<DeleteMaterialData, DeleteMaterialVariables>;
}
export const deleteMaterialRef: DeleteMaterialRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMaterial(dc: DataConnect, vars: DeleteMaterialVariables): MutationPromise<DeleteMaterialData, DeleteMaterialVariables>;

interface DeleteMaterialRef {
  ...
  (dc: DataConnect, vars: DeleteMaterialVariables): MutationRef<DeleteMaterialData, DeleteMaterialVariables>;
}
export const deleteMaterialRef: DeleteMaterialRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMaterialRef:
```typescript
const name = deleteMaterialRef.operationName;
console.log(name);
```

### Variables
The `DeleteMaterial` mutation requires an argument of type `DeleteMaterialVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMaterialVariables {
  materialId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMaterial` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMaterialData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMaterialData {
  material_delete?: Material_Key | null;
}
```
### Using `DeleteMaterial`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMaterial, DeleteMaterialVariables } from '@vidyanexus/dataconnect';

// The `DeleteMaterial` mutation requires an argument of type `DeleteMaterialVariables`:
const deleteMaterialVars: DeleteMaterialVariables = {
  materialId: ..., 
};

// Call the `deleteMaterial()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMaterial(deleteMaterialVars);
// Variables can be defined inline as well.
const { data } = await deleteMaterial({ materialId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMaterial(dataConnect, deleteMaterialVars);

console.log(data.material_delete);

// Or, you can use the `Promise` API.
deleteMaterial(deleteMaterialVars).then((response) => {
  const data = response.data;
  console.log(data.material_delete);
});
```

### Using `DeleteMaterial`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMaterialRef, DeleteMaterialVariables } from '@vidyanexus/dataconnect';

// The `DeleteMaterial` mutation requires an argument of type `DeleteMaterialVariables`:
const deleteMaterialVars: DeleteMaterialVariables = {
  materialId: ..., 
};

// Call the `deleteMaterialRef()` function to get a reference to the mutation.
const ref = deleteMaterialRef(deleteMaterialVars);
// Variables can be defined inline as well.
const ref = deleteMaterialRef({ materialId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMaterialRef(dataConnect, deleteMaterialVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.material_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.material_delete);
});
```

## EnterMark
You can execute the `EnterMark` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
enterMark(vars: EnterMarkVariables): MutationPromise<EnterMarkData, EnterMarkVariables>;

interface EnterMarkRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: EnterMarkVariables): MutationRef<EnterMarkData, EnterMarkVariables>;
}
export const enterMarkRef: EnterMarkRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
enterMark(dc: DataConnect, vars: EnterMarkVariables): MutationPromise<EnterMarkData, EnterMarkVariables>;

interface EnterMarkRef {
  ...
  (dc: DataConnect, vars: EnterMarkVariables): MutationRef<EnterMarkData, EnterMarkVariables>;
}
export const enterMarkRef: EnterMarkRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the enterMarkRef:
```typescript
const name = enterMarkRef.operationName;
console.log(name);
```

### Variables
The `EnterMark` mutation requires an argument of type `EnterMarkVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface EnterMarkVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  studentId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  marks: number;
  maxMarks?: number | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `EnterMark` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `EnterMarkData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface EnterMarkData {
  mark_insert: Mark_Key;
}
```
### Using `EnterMark`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, enterMark, EnterMarkVariables } from '@vidyanexus/dataconnect';

// The `EnterMark` mutation requires an argument of type `EnterMarkVariables`:
const enterMarkVars: EnterMarkVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  studentId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  marks: ..., 
  maxMarks: ..., // optional
  createdBy: ..., 
};

// Call the `enterMark()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await enterMark(enterMarkVars);
// Variables can be defined inline as well.
const { data } = await enterMark({ organizationId: ..., branchId: ..., classId: ..., studentId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., marks: ..., maxMarks: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await enterMark(dataConnect, enterMarkVars);

console.log(data.mark_insert);

// Or, you can use the `Promise` API.
enterMark(enterMarkVars).then((response) => {
  const data = response.data;
  console.log(data.mark_insert);
});
```

### Using `EnterMark`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, enterMarkRef, EnterMarkVariables } from '@vidyanexus/dataconnect';

// The `EnterMark` mutation requires an argument of type `EnterMarkVariables`:
const enterMarkVars: EnterMarkVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  studentId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  marks: ..., 
  maxMarks: ..., // optional
  createdBy: ..., 
};

// Call the `enterMarkRef()` function to get a reference to the mutation.
const ref = enterMarkRef(enterMarkVars);
// Variables can be defined inline as well.
const ref = enterMarkRef({ organizationId: ..., branchId: ..., classId: ..., studentId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., marks: ..., maxMarks: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = enterMarkRef(dataConnect, enterMarkVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.mark_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.mark_insert);
});
```

## UpdateMark
You can execute the `UpdateMark` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateMark(vars: UpdateMarkVariables): MutationPromise<UpdateMarkData, UpdateMarkVariables>;

interface UpdateMarkRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMarkVariables): MutationRef<UpdateMarkData, UpdateMarkVariables>;
}
export const updateMarkRef: UpdateMarkRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMark(dc: DataConnect, vars: UpdateMarkVariables): MutationPromise<UpdateMarkData, UpdateMarkVariables>;

interface UpdateMarkRef {
  ...
  (dc: DataConnect, vars: UpdateMarkVariables): MutationRef<UpdateMarkData, UpdateMarkVariables>;
}
export const updateMarkRef: UpdateMarkRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMarkRef:
```typescript
const name = updateMarkRef.operationName;
console.log(name);
```

### Variables
The `UpdateMark` mutation requires an argument of type `UpdateMarkVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMarkVariables {
  markId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  marks: number;
  maxMarks?: number | null;
}
```
### Return Type
Recall that executing the `UpdateMark` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMarkData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMarkData {
  mark_update?: Mark_Key | null;
}
```
### Using `UpdateMark`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMark, UpdateMarkVariables } from '@vidyanexus/dataconnect';

// The `UpdateMark` mutation requires an argument of type `UpdateMarkVariables`:
const updateMarkVars: UpdateMarkVariables = {
  markId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  marks: ..., 
  maxMarks: ..., // optional
};

// Call the `updateMark()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMark(updateMarkVars);
// Variables can be defined inline as well.
const { data } = await updateMark({ markId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., marks: ..., maxMarks: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMark(dataConnect, updateMarkVars);

console.log(data.mark_update);

// Or, you can use the `Promise` API.
updateMark(updateMarkVars).then((response) => {
  const data = response.data;
  console.log(data.mark_update);
});
```

### Using `UpdateMark`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMarkRef, UpdateMarkVariables } from '@vidyanexus/dataconnect';

// The `UpdateMark` mutation requires an argument of type `UpdateMarkVariables`:
const updateMarkVars: UpdateMarkVariables = {
  markId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  marks: ..., 
  maxMarks: ..., // optional
};

// Call the `updateMarkRef()` function to get a reference to the mutation.
const ref = updateMarkRef(updateMarkVars);
// Variables can be defined inline as well.
const ref = updateMarkRef({ markId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., marks: ..., maxMarks: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMarkRef(dataConnect, updateMarkVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.mark_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.mark_update);
});
```

## DeleteMark
You can execute the `DeleteMark` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteMark(vars: DeleteMarkVariables): MutationPromise<DeleteMarkData, DeleteMarkVariables>;

interface DeleteMarkRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMarkVariables): MutationRef<DeleteMarkData, DeleteMarkVariables>;
}
export const deleteMarkRef: DeleteMarkRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMark(dc: DataConnect, vars: DeleteMarkVariables): MutationPromise<DeleteMarkData, DeleteMarkVariables>;

interface DeleteMarkRef {
  ...
  (dc: DataConnect, vars: DeleteMarkVariables): MutationRef<DeleteMarkData, DeleteMarkVariables>;
}
export const deleteMarkRef: DeleteMarkRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMarkRef:
```typescript
const name = deleteMarkRef.operationName;
console.log(name);
```

### Variables
The `DeleteMark` mutation requires an argument of type `DeleteMarkVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMarkVariables {
  markId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMark` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMarkData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMarkData {
  mark_delete?: Mark_Key | null;
}
```
### Using `DeleteMark`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMark, DeleteMarkVariables } from '@vidyanexus/dataconnect';

// The `DeleteMark` mutation requires an argument of type `DeleteMarkVariables`:
const deleteMarkVars: DeleteMarkVariables = {
  markId: ..., 
};

// Call the `deleteMark()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMark(deleteMarkVars);
// Variables can be defined inline as well.
const { data } = await deleteMark({ markId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMark(dataConnect, deleteMarkVars);

console.log(data.mark_delete);

// Or, you can use the `Promise` API.
deleteMark(deleteMarkVars).then((response) => {
  const data = response.data;
  console.log(data.mark_delete);
});
```

### Using `DeleteMark`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMarkRef, DeleteMarkVariables } from '@vidyanexus/dataconnect';

// The `DeleteMark` mutation requires an argument of type `DeleteMarkVariables`:
const deleteMarkVars: DeleteMarkVariables = {
  markId: ..., 
};

// Call the `deleteMarkRef()` function to get a reference to the mutation.
const ref = deleteMarkRef(deleteMarkVars);
// Variables can be defined inline as well.
const ref = deleteMarkRef({ markId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMarkRef(dataConnect, deleteMarkVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.mark_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.mark_delete);
});
```

## CreateExamSchedule
You can execute the `CreateExamSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createExamSchedule(vars: CreateExamScheduleVariables): MutationPromise<CreateExamScheduleData, CreateExamScheduleVariables>;

interface CreateExamScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExamScheduleVariables): MutationRef<CreateExamScheduleData, CreateExamScheduleVariables>;
}
export const createExamScheduleRef: CreateExamScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createExamSchedule(dc: DataConnect, vars: CreateExamScheduleVariables): MutationPromise<CreateExamScheduleData, CreateExamScheduleVariables>;

interface CreateExamScheduleRef {
  ...
  (dc: DataConnect, vars: CreateExamScheduleVariables): MutationRef<CreateExamScheduleData, CreateExamScheduleVariables>;
}
export const createExamScheduleRef: CreateExamScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createExamScheduleRef:
```typescript
const name = createExamScheduleRef.operationName;
console.log(name);
```

### Variables
The `CreateExamSchedule` mutation requires an argument of type `CreateExamScheduleVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateExamScheduleVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  classId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: DateString;
  startTime: string;
  endTime: string;
  maxMarks?: number | null;
  syllabus?: string | null;
  instructions?: string | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateExamSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateExamScheduleData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateExamScheduleData {
  examSchedule_insert: ExamSchedule_Key;
}
```
### Using `CreateExamSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createExamSchedule, CreateExamScheduleVariables } from '@vidyanexus/dataconnect';

// The `CreateExamSchedule` mutation requires an argument of type `CreateExamScheduleVariables`:
const createExamScheduleVars: CreateExamScheduleVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  classId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  examLabel: ..., 
  examDate: ..., 
  startTime: ..., 
  endTime: ..., 
  maxMarks: ..., // optional
  syllabus: ..., // optional
  instructions: ..., // optional
  createdBy: ..., 
};

// Call the `createExamSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createExamSchedule(createExamScheduleVars);
// Variables can be defined inline as well.
const { data } = await createExamSchedule({ organizationId: ..., branchId: ..., academicYearId: ..., classId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., examLabel: ..., examDate: ..., startTime: ..., endTime: ..., maxMarks: ..., syllabus: ..., instructions: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createExamSchedule(dataConnect, createExamScheduleVars);

console.log(data.examSchedule_insert);

// Or, you can use the `Promise` API.
createExamSchedule(createExamScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.examSchedule_insert);
});
```

### Using `CreateExamSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createExamScheduleRef, CreateExamScheduleVariables } from '@vidyanexus/dataconnect';

// The `CreateExamSchedule` mutation requires an argument of type `CreateExamScheduleVariables`:
const createExamScheduleVars: CreateExamScheduleVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  classId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  examLabel: ..., 
  examDate: ..., 
  startTime: ..., 
  endTime: ..., 
  maxMarks: ..., // optional
  syllabus: ..., // optional
  instructions: ..., // optional
  createdBy: ..., 
};

// Call the `createExamScheduleRef()` function to get a reference to the mutation.
const ref = createExamScheduleRef(createExamScheduleVars);
// Variables can be defined inline as well.
const ref = createExamScheduleRef({ organizationId: ..., branchId: ..., academicYearId: ..., classId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., examLabel: ..., examDate: ..., startTime: ..., endTime: ..., maxMarks: ..., syllabus: ..., instructions: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createExamScheduleRef(dataConnect, createExamScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.examSchedule_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.examSchedule_insert);
});
```

## UpdateExamSchedule
You can execute the `UpdateExamSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateExamSchedule(vars: UpdateExamScheduleVariables): MutationPromise<UpdateExamScheduleData, UpdateExamScheduleVariables>;

interface UpdateExamScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExamScheduleVariables): MutationRef<UpdateExamScheduleData, UpdateExamScheduleVariables>;
}
export const updateExamScheduleRef: UpdateExamScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateExamSchedule(dc: DataConnect, vars: UpdateExamScheduleVariables): MutationPromise<UpdateExamScheduleData, UpdateExamScheduleVariables>;

interface UpdateExamScheduleRef {
  ...
  (dc: DataConnect, vars: UpdateExamScheduleVariables): MutationRef<UpdateExamScheduleData, UpdateExamScheduleVariables>;
}
export const updateExamScheduleRef: UpdateExamScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateExamScheduleRef:
```typescript
const name = updateExamScheduleRef.operationName;
console.log(name);
```

### Variables
The `UpdateExamSchedule` mutation requires an argument of type `UpdateExamScheduleVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateExamScheduleVariables {
  examScheduleId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: DateString;
  startTime: string;
  endTime: string;
  maxMarks?: number | null;
  syllabus?: string | null;
  instructions?: string | null;
  updatedBy: UUIDString;
}
```
### Return Type
Recall that executing the `UpdateExamSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateExamScheduleData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateExamScheduleData {
  examSchedule_update?: ExamSchedule_Key | null;
}
```
### Using `UpdateExamSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateExamSchedule, UpdateExamScheduleVariables } from '@vidyanexus/dataconnect';

// The `UpdateExamSchedule` mutation requires an argument of type `UpdateExamScheduleVariables`:
const updateExamScheduleVars: UpdateExamScheduleVariables = {
  examScheduleId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  examLabel: ..., 
  examDate: ..., 
  startTime: ..., 
  endTime: ..., 
  maxMarks: ..., // optional
  syllabus: ..., // optional
  instructions: ..., // optional
  updatedBy: ..., 
};

// Call the `updateExamSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateExamSchedule(updateExamScheduleVars);
// Variables can be defined inline as well.
const { data } = await updateExamSchedule({ examScheduleId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., examLabel: ..., examDate: ..., startTime: ..., endTime: ..., maxMarks: ..., syllabus: ..., instructions: ..., updatedBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateExamSchedule(dataConnect, updateExamScheduleVars);

console.log(data.examSchedule_update);

// Or, you can use the `Promise` API.
updateExamSchedule(updateExamScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.examSchedule_update);
});
```

### Using `UpdateExamSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateExamScheduleRef, UpdateExamScheduleVariables } from '@vidyanexus/dataconnect';

// The `UpdateExamSchedule` mutation requires an argument of type `UpdateExamScheduleVariables`:
const updateExamScheduleVars: UpdateExamScheduleVariables = {
  examScheduleId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  examType: ..., 
  examLabel: ..., 
  examDate: ..., 
  startTime: ..., 
  endTime: ..., 
  maxMarks: ..., // optional
  syllabus: ..., // optional
  instructions: ..., // optional
  updatedBy: ..., 
};

// Call the `updateExamScheduleRef()` function to get a reference to the mutation.
const ref = updateExamScheduleRef(updateExamScheduleVars);
// Variables can be defined inline as well.
const ref = updateExamScheduleRef({ examScheduleId: ..., classSubjectId: ..., subjectId: ..., subject: ..., examType: ..., examLabel: ..., examDate: ..., startTime: ..., endTime: ..., maxMarks: ..., syllabus: ..., instructions: ..., updatedBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateExamScheduleRef(dataConnect, updateExamScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.examSchedule_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.examSchedule_update);
});
```

## DeleteExamSchedule
You can execute the `DeleteExamSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteExamSchedule(vars: DeleteExamScheduleVariables): MutationPromise<DeleteExamScheduleData, DeleteExamScheduleVariables>;

interface DeleteExamScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteExamScheduleVariables): MutationRef<DeleteExamScheduleData, DeleteExamScheduleVariables>;
}
export const deleteExamScheduleRef: DeleteExamScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteExamSchedule(dc: DataConnect, vars: DeleteExamScheduleVariables): MutationPromise<DeleteExamScheduleData, DeleteExamScheduleVariables>;

interface DeleteExamScheduleRef {
  ...
  (dc: DataConnect, vars: DeleteExamScheduleVariables): MutationRef<DeleteExamScheduleData, DeleteExamScheduleVariables>;
}
export const deleteExamScheduleRef: DeleteExamScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteExamScheduleRef:
```typescript
const name = deleteExamScheduleRef.operationName;
console.log(name);
```

### Variables
The `DeleteExamSchedule` mutation requires an argument of type `DeleteExamScheduleVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteExamScheduleVariables {
  examScheduleId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteExamSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteExamScheduleData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteExamScheduleData {
  examSchedule_delete?: ExamSchedule_Key | null;
}
```
### Using `DeleteExamSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteExamSchedule, DeleteExamScheduleVariables } from '@vidyanexus/dataconnect';

// The `DeleteExamSchedule` mutation requires an argument of type `DeleteExamScheduleVariables`:
const deleteExamScheduleVars: DeleteExamScheduleVariables = {
  examScheduleId: ..., 
};

// Call the `deleteExamSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteExamSchedule(deleteExamScheduleVars);
// Variables can be defined inline as well.
const { data } = await deleteExamSchedule({ examScheduleId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteExamSchedule(dataConnect, deleteExamScheduleVars);

console.log(data.examSchedule_delete);

// Or, you can use the `Promise` API.
deleteExamSchedule(deleteExamScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.examSchedule_delete);
});
```

### Using `DeleteExamSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteExamScheduleRef, DeleteExamScheduleVariables } from '@vidyanexus/dataconnect';

// The `DeleteExamSchedule` mutation requires an argument of type `DeleteExamScheduleVariables`:
const deleteExamScheduleVars: DeleteExamScheduleVariables = {
  examScheduleId: ..., 
};

// Call the `deleteExamScheduleRef()` function to get a reference to the mutation.
const ref = deleteExamScheduleRef(deleteExamScheduleVars);
// Variables can be defined inline as well.
const ref = deleteExamScheduleRef({ examScheduleId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteExamScheduleRef(dataConnect, deleteExamScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.examSchedule_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.examSchedule_delete);
});
```

## CreateClassWindowEntry
You can execute the `CreateClassWindowEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createClassWindowEntry(vars: CreateClassWindowEntryVariables): MutationPromise<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;

interface CreateClassWindowEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateClassWindowEntryVariables): MutationRef<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;
}
export const createClassWindowEntryRef: CreateClassWindowEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createClassWindowEntry(dc: DataConnect, vars: CreateClassWindowEntryVariables): MutationPromise<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;

interface CreateClassWindowEntryRef {
  ...
  (dc: DataConnect, vars: CreateClassWindowEntryVariables): MutationRef<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;
}
export const createClassWindowEntryRef: CreateClassWindowEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createClassWindowEntryRef:
```typescript
const name = createClassWindowEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateClassWindowEntry` mutation requires an argument of type `CreateClassWindowEntryVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateClassWindowEntryVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  date: DateString;
  periodNumber: number;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  description: string;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateClassWindowEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateClassWindowEntryData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateClassWindowEntryData {
  classWindowEntry_insert: ClassWindowEntry_Key;
}
```
### Using `CreateClassWindowEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createClassWindowEntry, CreateClassWindowEntryVariables } from '@vidyanexus/dataconnect';

// The `CreateClassWindowEntry` mutation requires an argument of type `CreateClassWindowEntryVariables`:
const createClassWindowEntryVars: CreateClassWindowEntryVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  date: ..., 
  periodNumber: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  description: ..., 
  createdBy: ..., 
};

// Call the `createClassWindowEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createClassWindowEntry(createClassWindowEntryVars);
// Variables can be defined inline as well.
const { data } = await createClassWindowEntry({ organizationId: ..., branchId: ..., classId: ..., date: ..., periodNumber: ..., classSubjectId: ..., subjectId: ..., subject: ..., description: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createClassWindowEntry(dataConnect, createClassWindowEntryVars);

console.log(data.classWindowEntry_insert);

// Or, you can use the `Promise` API.
createClassWindowEntry(createClassWindowEntryVars).then((response) => {
  const data = response.data;
  console.log(data.classWindowEntry_insert);
});
```

### Using `CreateClassWindowEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createClassWindowEntryRef, CreateClassWindowEntryVariables } from '@vidyanexus/dataconnect';

// The `CreateClassWindowEntry` mutation requires an argument of type `CreateClassWindowEntryVariables`:
const createClassWindowEntryVars: CreateClassWindowEntryVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., 
  date: ..., 
  periodNumber: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  description: ..., 
  createdBy: ..., 
};

// Call the `createClassWindowEntryRef()` function to get a reference to the mutation.
const ref = createClassWindowEntryRef(createClassWindowEntryVars);
// Variables can be defined inline as well.
const ref = createClassWindowEntryRef({ organizationId: ..., branchId: ..., classId: ..., date: ..., periodNumber: ..., classSubjectId: ..., subjectId: ..., subject: ..., description: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createClassWindowEntryRef(dataConnect, createClassWindowEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classWindowEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classWindowEntry_insert);
});
```

## UpdateClassWindowEntry
You can execute the `UpdateClassWindowEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateClassWindowEntry(vars: UpdateClassWindowEntryVariables): MutationPromise<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;

interface UpdateClassWindowEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateClassWindowEntryVariables): MutationRef<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;
}
export const updateClassWindowEntryRef: UpdateClassWindowEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateClassWindowEntry(dc: DataConnect, vars: UpdateClassWindowEntryVariables): MutationPromise<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;

interface UpdateClassWindowEntryRef {
  ...
  (dc: DataConnect, vars: UpdateClassWindowEntryVariables): MutationRef<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;
}
export const updateClassWindowEntryRef: UpdateClassWindowEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateClassWindowEntryRef:
```typescript
const name = updateClassWindowEntryRef.operationName;
console.log(name);
```

### Variables
The `UpdateClassWindowEntry` mutation requires an argument of type `UpdateClassWindowEntryVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateClassWindowEntryVariables {
  classWindowEntryId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  description: string;
}
```
### Return Type
Recall that executing the `UpdateClassWindowEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateClassWindowEntryData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateClassWindowEntryData {
  classWindowEntry_update?: ClassWindowEntry_Key | null;
}
```
### Using `UpdateClassWindowEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateClassWindowEntry, UpdateClassWindowEntryVariables } from '@vidyanexus/dataconnect';

// The `UpdateClassWindowEntry` mutation requires an argument of type `UpdateClassWindowEntryVariables`:
const updateClassWindowEntryVars: UpdateClassWindowEntryVariables = {
  classWindowEntryId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  description: ..., 
};

// Call the `updateClassWindowEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateClassWindowEntry(updateClassWindowEntryVars);
// Variables can be defined inline as well.
const { data } = await updateClassWindowEntry({ classWindowEntryId: ..., classSubjectId: ..., subjectId: ..., subject: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateClassWindowEntry(dataConnect, updateClassWindowEntryVars);

console.log(data.classWindowEntry_update);

// Or, you can use the `Promise` API.
updateClassWindowEntry(updateClassWindowEntryVars).then((response) => {
  const data = response.data;
  console.log(data.classWindowEntry_update);
});
```

### Using `UpdateClassWindowEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateClassWindowEntryRef, UpdateClassWindowEntryVariables } from '@vidyanexus/dataconnect';

// The `UpdateClassWindowEntry` mutation requires an argument of type `UpdateClassWindowEntryVariables`:
const updateClassWindowEntryVars: UpdateClassWindowEntryVariables = {
  classWindowEntryId: ..., 
  classSubjectId: ..., // optional
  subjectId: ..., // optional
  subject: ..., 
  description: ..., 
};

// Call the `updateClassWindowEntryRef()` function to get a reference to the mutation.
const ref = updateClassWindowEntryRef(updateClassWindowEntryVars);
// Variables can be defined inline as well.
const ref = updateClassWindowEntryRef({ classWindowEntryId: ..., classSubjectId: ..., subjectId: ..., subject: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateClassWindowEntryRef(dataConnect, updateClassWindowEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.classWindowEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.classWindowEntry_update);
});
```

## CreateMemo
You can execute the `CreateMemo` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createMemo(vars: CreateMemoVariables): MutationPromise<CreateMemoData, CreateMemoVariables>;

interface CreateMemoRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMemoVariables): MutationRef<CreateMemoData, CreateMemoVariables>;
}
export const createMemoRef: CreateMemoRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMemo(dc: DataConnect, vars: CreateMemoVariables): MutationPromise<CreateMemoData, CreateMemoVariables>;

interface CreateMemoRef {
  ...
  (dc: DataConnect, vars: CreateMemoVariables): MutationRef<CreateMemoData, CreateMemoVariables>;
}
export const createMemoRef: CreateMemoRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMemoRef:
```typescript
const name = createMemoRef.operationName;
console.log(name);
```

### Variables
The `CreateMemo` mutation requires an argument of type `CreateMemoVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateMemoVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateMemo` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMemoData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMemoData {
  memo_insert: Memo_Key;
}
```
### Using `CreateMemo`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMemo, CreateMemoVariables } from '@vidyanexus/dataconnect';

// The `CreateMemo` mutation requires an argument of type `CreateMemoVariables`:
const createMemoVars: CreateMemoVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  createdBy: ..., 
};

// Call the `createMemo()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMemo(createMemoVars);
// Variables can be defined inline as well.
const { data } = await createMemo({ organizationId: ..., branchId: ..., classId: ..., title: ..., message: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMemo(dataConnect, createMemoVars);

console.log(data.memo_insert);

// Or, you can use the `Promise` API.
createMemo(createMemoVars).then((response) => {
  const data = response.data;
  console.log(data.memo_insert);
});
```

### Using `CreateMemo`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMemoRef, CreateMemoVariables } from '@vidyanexus/dataconnect';

// The `CreateMemo` mutation requires an argument of type `CreateMemoVariables`:
const createMemoVars: CreateMemoVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  createdBy: ..., 
};

// Call the `createMemoRef()` function to get a reference to the mutation.
const ref = createMemoRef(createMemoVars);
// Variables can be defined inline as well.
const ref = createMemoRef({ organizationId: ..., branchId: ..., classId: ..., title: ..., message: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMemoRef(dataConnect, createMemoVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.memo_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.memo_insert);
});
```

## UpdateMemo
You can execute the `UpdateMemo` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateMemo(vars: UpdateMemoVariables): MutationPromise<UpdateMemoData, UpdateMemoVariables>;

interface UpdateMemoRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMemoVariables): MutationRef<UpdateMemoData, UpdateMemoVariables>;
}
export const updateMemoRef: UpdateMemoRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMemo(dc: DataConnect, vars: UpdateMemoVariables): MutationPromise<UpdateMemoData, UpdateMemoVariables>;

interface UpdateMemoRef {
  ...
  (dc: DataConnect, vars: UpdateMemoVariables): MutationRef<UpdateMemoData, UpdateMemoVariables>;
}
export const updateMemoRef: UpdateMemoRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMemoRef:
```typescript
const name = updateMemoRef.operationName;
console.log(name);
```

### Variables
The `UpdateMemo` mutation requires an argument of type `UpdateMemoVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMemoVariables {
  memoId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
}
```
### Return Type
Recall that executing the `UpdateMemo` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMemoData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMemoData {
  memo_update?: Memo_Key | null;
}
```
### Using `UpdateMemo`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMemo, UpdateMemoVariables } from '@vidyanexus/dataconnect';

// The `UpdateMemo` mutation requires an argument of type `UpdateMemoVariables`:
const updateMemoVars: UpdateMemoVariables = {
  memoId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
};

// Call the `updateMemo()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMemo(updateMemoVars);
// Variables can be defined inline as well.
const { data } = await updateMemo({ memoId: ..., classId: ..., title: ..., message: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMemo(dataConnect, updateMemoVars);

console.log(data.memo_update);

// Or, you can use the `Promise` API.
updateMemo(updateMemoVars).then((response) => {
  const data = response.data;
  console.log(data.memo_update);
});
```

### Using `UpdateMemo`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMemoRef, UpdateMemoVariables } from '@vidyanexus/dataconnect';

// The `UpdateMemo` mutation requires an argument of type `UpdateMemoVariables`:
const updateMemoVars: UpdateMemoVariables = {
  memoId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
};

// Call the `updateMemoRef()` function to get a reference to the mutation.
const ref = updateMemoRef(updateMemoVars);
// Variables can be defined inline as well.
const ref = updateMemoRef({ memoId: ..., classId: ..., title: ..., message: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMemoRef(dataConnect, updateMemoVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.memo_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.memo_update);
});
```

## DeleteMemo
You can execute the `DeleteMemo` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteMemo(vars: DeleteMemoVariables): MutationPromise<DeleteMemoData, DeleteMemoVariables>;

interface DeleteMemoRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMemoVariables): MutationRef<DeleteMemoData, DeleteMemoVariables>;
}
export const deleteMemoRef: DeleteMemoRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMemo(dc: DataConnect, vars: DeleteMemoVariables): MutationPromise<DeleteMemoData, DeleteMemoVariables>;

interface DeleteMemoRef {
  ...
  (dc: DataConnect, vars: DeleteMemoVariables): MutationRef<DeleteMemoData, DeleteMemoVariables>;
}
export const deleteMemoRef: DeleteMemoRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMemoRef:
```typescript
const name = deleteMemoRef.operationName;
console.log(name);
```

### Variables
The `DeleteMemo` mutation requires an argument of type `DeleteMemoVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMemoVariables {
  memoId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMemo` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMemoData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMemoData {
  memo_delete?: Memo_Key | null;
}
```
### Using `DeleteMemo`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMemo, DeleteMemoVariables } from '@vidyanexus/dataconnect';

// The `DeleteMemo` mutation requires an argument of type `DeleteMemoVariables`:
const deleteMemoVars: DeleteMemoVariables = {
  memoId: ..., 
};

// Call the `deleteMemo()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMemo(deleteMemoVars);
// Variables can be defined inline as well.
const { data } = await deleteMemo({ memoId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMemo(dataConnect, deleteMemoVars);

console.log(data.memo_delete);

// Or, you can use the `Promise` API.
deleteMemo(deleteMemoVars).then((response) => {
  const data = response.data;
  console.log(data.memo_delete);
});
```

### Using `DeleteMemo`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMemoRef, DeleteMemoVariables } from '@vidyanexus/dataconnect';

// The `DeleteMemo` mutation requires an argument of type `DeleteMemoVariables`:
const deleteMemoVars: DeleteMemoVariables = {
  memoId: ..., 
};

// Call the `deleteMemoRef()` function to get a reference to the mutation.
const ref = deleteMemoRef(deleteMemoVars);
// Variables can be defined inline as well.
const ref = deleteMemoRef({ memoId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMemoRef(dataConnect, deleteMemoVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.memo_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.memo_delete);
});
```

## CreateActivity
You can execute the `CreateActivity` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createActivity(vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;

interface CreateActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
}
export const createActivityRef: CreateActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createActivity(dc: DataConnect, vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;

interface CreateActivityRef {
  ...
  (dc: DataConnect, vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
}
export const createActivityRef: CreateActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createActivityRef:
```typescript
const name = createActivityRef.operationName;
console.log(name);
```

### Variables
The `CreateActivity` mutation requires an argument of type `CreateActivityVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateActivityVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  activityDate?: DateString | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateActivity` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateActivityData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateActivityData {
  activity_insert: Activity_Key;
}
```
### Using `CreateActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createActivity, CreateActivityVariables } from '@vidyanexus/dataconnect';

// The `CreateActivity` mutation requires an argument of type `CreateActivityVariables`:
const createActivityVars: CreateActivityVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  activityDate: ..., // optional
  createdBy: ..., 
};

// Call the `createActivity()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createActivity(createActivityVars);
// Variables can be defined inline as well.
const { data } = await createActivity({ organizationId: ..., branchId: ..., classId: ..., title: ..., message: ..., activityDate: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createActivity(dataConnect, createActivityVars);

console.log(data.activity_insert);

// Or, you can use the `Promise` API.
createActivity(createActivityVars).then((response) => {
  const data = response.data;
  console.log(data.activity_insert);
});
```

### Using `CreateActivity`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createActivityRef, CreateActivityVariables } from '@vidyanexus/dataconnect';

// The `CreateActivity` mutation requires an argument of type `CreateActivityVariables`:
const createActivityVars: CreateActivityVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  activityDate: ..., // optional
  createdBy: ..., 
};

// Call the `createActivityRef()` function to get a reference to the mutation.
const ref = createActivityRef(createActivityVars);
// Variables can be defined inline as well.
const ref = createActivityRef({ organizationId: ..., branchId: ..., classId: ..., title: ..., message: ..., activityDate: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createActivityRef(dataConnect, createActivityVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activity_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activity_insert);
});
```

## UpdateActivity
You can execute the `UpdateActivity` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateActivity(vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;

interface UpdateActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
}
export const updateActivityRef: UpdateActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateActivity(dc: DataConnect, vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;

interface UpdateActivityRef {
  ...
  (dc: DataConnect, vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
}
export const updateActivityRef: UpdateActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateActivityRef:
```typescript
const name = updateActivityRef.operationName;
console.log(name);
```

### Variables
The `UpdateActivity` mutation requires an argument of type `UpdateActivityVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateActivityVariables {
  activityId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  activityDate?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateActivity` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateActivityData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateActivityData {
  activity_update?: Activity_Key | null;
}
```
### Using `UpdateActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateActivity, UpdateActivityVariables } from '@vidyanexus/dataconnect';

// The `UpdateActivity` mutation requires an argument of type `UpdateActivityVariables`:
const updateActivityVars: UpdateActivityVariables = {
  activityId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  activityDate: ..., // optional
};

// Call the `updateActivity()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateActivity(updateActivityVars);
// Variables can be defined inline as well.
const { data } = await updateActivity({ activityId: ..., classId: ..., title: ..., message: ..., activityDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateActivity(dataConnect, updateActivityVars);

console.log(data.activity_update);

// Or, you can use the `Promise` API.
updateActivity(updateActivityVars).then((response) => {
  const data = response.data;
  console.log(data.activity_update);
});
```

### Using `UpdateActivity`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateActivityRef, UpdateActivityVariables } from '@vidyanexus/dataconnect';

// The `UpdateActivity` mutation requires an argument of type `UpdateActivityVariables`:
const updateActivityVars: UpdateActivityVariables = {
  activityId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  activityDate: ..., // optional
};

// Call the `updateActivityRef()` function to get a reference to the mutation.
const ref = updateActivityRef(updateActivityVars);
// Variables can be defined inline as well.
const ref = updateActivityRef({ activityId: ..., classId: ..., title: ..., message: ..., activityDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateActivityRef(dataConnect, updateActivityVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activity_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activity_update);
});
```

## DeleteActivity
You can execute the `DeleteActivity` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteActivity(vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;

interface DeleteActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
}
export const deleteActivityRef: DeleteActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteActivity(dc: DataConnect, vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;

interface DeleteActivityRef {
  ...
  (dc: DataConnect, vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
}
export const deleteActivityRef: DeleteActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteActivityRef:
```typescript
const name = deleteActivityRef.operationName;
console.log(name);
```

### Variables
The `DeleteActivity` mutation requires an argument of type `DeleteActivityVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteActivityVariables {
  activityId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteActivity` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteActivityData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteActivityData {
  activity_delete?: Activity_Key | null;
}
```
### Using `DeleteActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteActivity, DeleteActivityVariables } from '@vidyanexus/dataconnect';

// The `DeleteActivity` mutation requires an argument of type `DeleteActivityVariables`:
const deleteActivityVars: DeleteActivityVariables = {
  activityId: ..., 
};

// Call the `deleteActivity()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteActivity(deleteActivityVars);
// Variables can be defined inline as well.
const { data } = await deleteActivity({ activityId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteActivity(dataConnect, deleteActivityVars);

console.log(data.activity_delete);

// Or, you can use the `Promise` API.
deleteActivity(deleteActivityVars).then((response) => {
  const data = response.data;
  console.log(data.activity_delete);
});
```

### Using `DeleteActivity`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteActivityRef, DeleteActivityVariables } from '@vidyanexus/dataconnect';

// The `DeleteActivity` mutation requires an argument of type `DeleteActivityVariables`:
const deleteActivityVars: DeleteActivityVariables = {
  activityId: ..., 
};

// Call the `deleteActivityRef()` function to get a reference to the mutation.
const ref = deleteActivityRef(deleteActivityVars);
// Variables can be defined inline as well.
const ref = deleteActivityRef({ activityId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteActivityRef(dataConnect, deleteActivityVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activity_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activity_delete);
});
```

## CreateFeed
You can execute the `CreateFeed` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createFeed(vars: CreateFeedVariables): MutationPromise<CreateFeedData, CreateFeedVariables>;

interface CreateFeedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeedVariables): MutationRef<CreateFeedData, CreateFeedVariables>;
}
export const createFeedRef: CreateFeedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeed(dc: DataConnect, vars: CreateFeedVariables): MutationPromise<CreateFeedData, CreateFeedVariables>;

interface CreateFeedRef {
  ...
  (dc: DataConnect, vars: CreateFeedVariables): MutationRef<CreateFeedData, CreateFeedVariables>;
}
export const createFeedRef: CreateFeedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeedRef:
```typescript
const name = createFeedRef.operationName;
console.log(name);
```

### Variables
The `CreateFeed` mutation requires an argument of type `CreateFeedVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeedVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  externalUrl?: string | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateFeed` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeedData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeedData {
  feed_insert: Feed_Key;
}
```
### Using `CreateFeed`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeed, CreateFeedVariables } from '@vidyanexus/dataconnect';

// The `CreateFeed` mutation requires an argument of type `CreateFeedVariables`:
const createFeedVars: CreateFeedVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  externalUrl: ..., // optional
  createdBy: ..., 
};

// Call the `createFeed()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeed(createFeedVars);
// Variables can be defined inline as well.
const { data } = await createFeed({ organizationId: ..., branchId: ..., classId: ..., title: ..., message: ..., externalUrl: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeed(dataConnect, createFeedVars);

console.log(data.feed_insert);

// Or, you can use the `Promise` API.
createFeed(createFeedVars).then((response) => {
  const data = response.data;
  console.log(data.feed_insert);
});
```

### Using `CreateFeed`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeedRef, CreateFeedVariables } from '@vidyanexus/dataconnect';

// The `CreateFeed` mutation requires an argument of type `CreateFeedVariables`:
const createFeedVars: CreateFeedVariables = {
  organizationId: ..., 
  branchId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  externalUrl: ..., // optional
  createdBy: ..., 
};

// Call the `createFeedRef()` function to get a reference to the mutation.
const ref = createFeedRef(createFeedVars);
// Variables can be defined inline as well.
const ref = createFeedRef({ organizationId: ..., branchId: ..., classId: ..., title: ..., message: ..., externalUrl: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeedRef(dataConnect, createFeedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feed_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feed_insert);
});
```

## UpdateFeed
You can execute the `UpdateFeed` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateFeed(vars: UpdateFeedVariables): MutationPromise<UpdateFeedData, UpdateFeedVariables>;

interface UpdateFeedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateFeedVariables): MutationRef<UpdateFeedData, UpdateFeedVariables>;
}
export const updateFeedRef: UpdateFeedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateFeed(dc: DataConnect, vars: UpdateFeedVariables): MutationPromise<UpdateFeedData, UpdateFeedVariables>;

interface UpdateFeedRef {
  ...
  (dc: DataConnect, vars: UpdateFeedVariables): MutationRef<UpdateFeedData, UpdateFeedVariables>;
}
export const updateFeedRef: UpdateFeedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateFeedRef:
```typescript
const name = updateFeedRef.operationName;
console.log(name);
```

### Variables
The `UpdateFeed` mutation requires an argument of type `UpdateFeedVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateFeedVariables {
  feedId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  externalUrl?: string | null;
}
```
### Return Type
Recall that executing the `UpdateFeed` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateFeedData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateFeedData {
  feed_update?: Feed_Key | null;
}
```
### Using `UpdateFeed`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateFeed, UpdateFeedVariables } from '@vidyanexus/dataconnect';

// The `UpdateFeed` mutation requires an argument of type `UpdateFeedVariables`:
const updateFeedVars: UpdateFeedVariables = {
  feedId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  externalUrl: ..., // optional
};

// Call the `updateFeed()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateFeed(updateFeedVars);
// Variables can be defined inline as well.
const { data } = await updateFeed({ feedId: ..., classId: ..., title: ..., message: ..., externalUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateFeed(dataConnect, updateFeedVars);

console.log(data.feed_update);

// Or, you can use the `Promise` API.
updateFeed(updateFeedVars).then((response) => {
  const data = response.data;
  console.log(data.feed_update);
});
```

### Using `UpdateFeed`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateFeedRef, UpdateFeedVariables } from '@vidyanexus/dataconnect';

// The `UpdateFeed` mutation requires an argument of type `UpdateFeedVariables`:
const updateFeedVars: UpdateFeedVariables = {
  feedId: ..., 
  classId: ..., // optional
  title: ..., 
  message: ..., 
  externalUrl: ..., // optional
};

// Call the `updateFeedRef()` function to get a reference to the mutation.
const ref = updateFeedRef(updateFeedVars);
// Variables can be defined inline as well.
const ref = updateFeedRef({ feedId: ..., classId: ..., title: ..., message: ..., externalUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateFeedRef(dataConnect, updateFeedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feed_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feed_update);
});
```

## DeleteFeed
You can execute the `DeleteFeed` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
deleteFeed(vars: DeleteFeedVariables): MutationPromise<DeleteFeedData, DeleteFeedVariables>;

interface DeleteFeedRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteFeedVariables): MutationRef<DeleteFeedData, DeleteFeedVariables>;
}
export const deleteFeedRef: DeleteFeedRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteFeed(dc: DataConnect, vars: DeleteFeedVariables): MutationPromise<DeleteFeedData, DeleteFeedVariables>;

interface DeleteFeedRef {
  ...
  (dc: DataConnect, vars: DeleteFeedVariables): MutationRef<DeleteFeedData, DeleteFeedVariables>;
}
export const deleteFeedRef: DeleteFeedRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteFeedRef:
```typescript
const name = deleteFeedRef.operationName;
console.log(name);
```

### Variables
The `DeleteFeed` mutation requires an argument of type `DeleteFeedVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteFeedVariables {
  feedId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteFeed` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteFeedData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteFeedData {
  feed_delete?: Feed_Key | null;
}
```
### Using `DeleteFeed`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteFeed, DeleteFeedVariables } from '@vidyanexus/dataconnect';

// The `DeleteFeed` mutation requires an argument of type `DeleteFeedVariables`:
const deleteFeedVars: DeleteFeedVariables = {
  feedId: ..., 
};

// Call the `deleteFeed()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteFeed(deleteFeedVars);
// Variables can be defined inline as well.
const { data } = await deleteFeed({ feedId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteFeed(dataConnect, deleteFeedVars);

console.log(data.feed_delete);

// Or, you can use the `Promise` API.
deleteFeed(deleteFeedVars).then((response) => {
  const data = response.data;
  console.log(data.feed_delete);
});
```

### Using `DeleteFeed`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteFeedRef, DeleteFeedVariables } from '@vidyanexus/dataconnect';

// The `DeleteFeed` mutation requires an argument of type `DeleteFeedVariables`:
const deleteFeedVars: DeleteFeedVariables = {
  feedId: ..., 
};

// Call the `deleteFeedRef()` function to get a reference to the mutation.
const ref = deleteFeedRef(deleteFeedVars);
// Variables can be defined inline as well.
const ref = deleteFeedRef({ feedId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteFeedRef(dataConnect, deleteFeedVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feed_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feed_delete);
});
```

## RegisterDeviceToken
You can execute the `RegisterDeviceToken` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
registerDeviceToken(vars: RegisterDeviceTokenVariables): MutationPromise<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;

interface RegisterDeviceTokenRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RegisterDeviceTokenVariables): MutationRef<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;
}
export const registerDeviceTokenRef: RegisterDeviceTokenRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
registerDeviceToken(dc: DataConnect, vars: RegisterDeviceTokenVariables): MutationPromise<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;

interface RegisterDeviceTokenRef {
  ...
  (dc: DataConnect, vars: RegisterDeviceTokenVariables): MutationRef<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;
}
export const registerDeviceTokenRef: RegisterDeviceTokenRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the registerDeviceTokenRef:
```typescript
const name = registerDeviceTokenRef.operationName;
console.log(name);
```

### Variables
The `RegisterDeviceToken` mutation requires an argument of type `RegisterDeviceTokenVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RegisterDeviceTokenVariables {
  userId: UUIDString;
  token: string;
  platform?: string;
  deviceId?: string | null;
}
```
### Return Type
Recall that executing the `RegisterDeviceToken` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RegisterDeviceTokenData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RegisterDeviceTokenData {
  deviceToken_insert: DeviceToken_Key;
}
```
### Using `RegisterDeviceToken`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, registerDeviceToken, RegisterDeviceTokenVariables } from '@vidyanexus/dataconnect';

// The `RegisterDeviceToken` mutation requires an argument of type `RegisterDeviceTokenVariables`:
const registerDeviceTokenVars: RegisterDeviceTokenVariables = {
  userId: ..., 
  token: ..., 
  platform: ..., // optional
  deviceId: ..., // optional
};

// Call the `registerDeviceToken()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await registerDeviceToken(registerDeviceTokenVars);
// Variables can be defined inline as well.
const { data } = await registerDeviceToken({ userId: ..., token: ..., platform: ..., deviceId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await registerDeviceToken(dataConnect, registerDeviceTokenVars);

console.log(data.deviceToken_insert);

// Or, you can use the `Promise` API.
registerDeviceToken(registerDeviceTokenVars).then((response) => {
  const data = response.data;
  console.log(data.deviceToken_insert);
});
```

### Using `RegisterDeviceToken`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, registerDeviceTokenRef, RegisterDeviceTokenVariables } from '@vidyanexus/dataconnect';

// The `RegisterDeviceToken` mutation requires an argument of type `RegisterDeviceTokenVariables`:
const registerDeviceTokenVars: RegisterDeviceTokenVariables = {
  userId: ..., 
  token: ..., 
  platform: ..., // optional
  deviceId: ..., // optional
};

// Call the `registerDeviceTokenRef()` function to get a reference to the mutation.
const ref = registerDeviceTokenRef(registerDeviceTokenVars);
// Variables can be defined inline as well.
const ref = registerDeviceTokenRef({ userId: ..., token: ..., platform: ..., deviceId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = registerDeviceTokenRef(dataConnect, registerDeviceTokenVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.deviceToken_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.deviceToken_insert);
});
```

## UpdateDeviceToken
You can execute the `UpdateDeviceToken` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateDeviceToken(vars: UpdateDeviceTokenVariables): MutationPromise<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;

interface UpdateDeviceTokenRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDeviceTokenVariables): MutationRef<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;
}
export const updateDeviceTokenRef: UpdateDeviceTokenRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateDeviceToken(dc: DataConnect, vars: UpdateDeviceTokenVariables): MutationPromise<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;

interface UpdateDeviceTokenRef {
  ...
  (dc: DataConnect, vars: UpdateDeviceTokenVariables): MutationRef<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;
}
export const updateDeviceTokenRef: UpdateDeviceTokenRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateDeviceTokenRef:
```typescript
const name = updateDeviceTokenRef.operationName;
console.log(name);
```

### Variables
The `UpdateDeviceToken` mutation requires an argument of type `UpdateDeviceTokenVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateDeviceTokenVariables {
  deviceTokenId: UUIDString;
  platform?: string;
  deviceId?: string | null;
  isActive?: boolean;
}
```
### Return Type
Recall that executing the `UpdateDeviceToken` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateDeviceTokenData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateDeviceTokenData {
  deviceToken_update?: DeviceToken_Key | null;
}
```
### Using `UpdateDeviceToken`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateDeviceToken, UpdateDeviceTokenVariables } from '@vidyanexus/dataconnect';

// The `UpdateDeviceToken` mutation requires an argument of type `UpdateDeviceTokenVariables`:
const updateDeviceTokenVars: UpdateDeviceTokenVariables = {
  deviceTokenId: ..., 
  platform: ..., // optional
  deviceId: ..., // optional
  isActive: ..., // optional
};

// Call the `updateDeviceToken()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateDeviceToken(updateDeviceTokenVars);
// Variables can be defined inline as well.
const { data } = await updateDeviceToken({ deviceTokenId: ..., platform: ..., deviceId: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateDeviceToken(dataConnect, updateDeviceTokenVars);

console.log(data.deviceToken_update);

// Or, you can use the `Promise` API.
updateDeviceToken(updateDeviceTokenVars).then((response) => {
  const data = response.data;
  console.log(data.deviceToken_update);
});
```

### Using `UpdateDeviceToken`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateDeviceTokenRef, UpdateDeviceTokenVariables } from '@vidyanexus/dataconnect';

// The `UpdateDeviceToken` mutation requires an argument of type `UpdateDeviceTokenVariables`:
const updateDeviceTokenVars: UpdateDeviceTokenVariables = {
  deviceTokenId: ..., 
  platform: ..., // optional
  deviceId: ..., // optional
  isActive: ..., // optional
};

// Call the `updateDeviceTokenRef()` function to get a reference to the mutation.
const ref = updateDeviceTokenRef(updateDeviceTokenVars);
// Variables can be defined inline as well.
const ref = updateDeviceTokenRef({ deviceTokenId: ..., platform: ..., deviceId: ..., isActive: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateDeviceTokenRef(dataConnect, updateDeviceTokenVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.deviceToken_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.deviceToken_update);
});
```

## CreateNotification
You can execute the `CreateNotification` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createNotification(vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface CreateNotificationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
}
export const createNotificationRef: CreateNotificationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNotification(dc: DataConnect, vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface CreateNotificationRef {
  ...
  (dc: DataConnect, vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
}
export const createNotificationRef: CreateNotificationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNotificationRef:
```typescript
const name = createNotificationRef.operationName;
console.log(name);
```

### Variables
The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNotificationVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  title: string;
  message: string;
  type: string;
  classId?: UUIDString | null;
  studentId?: UUIDString | null;
  clickAction?: string | null;
  metadata?: string | null;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateNotification` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNotificationData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNotificationData {
  notification_insert: Notification_Key;
}
```
### Using `CreateNotification`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNotification, CreateNotificationVariables } from '@vidyanexus/dataconnect';

// The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`:
const createNotificationVars: CreateNotificationVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  title: ..., 
  message: ..., 
  type: ..., 
  classId: ..., // optional
  studentId: ..., // optional
  clickAction: ..., // optional
  metadata: ..., // optional
  createdBy: ..., 
};

// Call the `createNotification()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNotification(createNotificationVars);
// Variables can be defined inline as well.
const { data } = await createNotification({ organizationId: ..., branchId: ..., userId: ..., title: ..., message: ..., type: ..., classId: ..., studentId: ..., clickAction: ..., metadata: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNotification(dataConnect, createNotificationVars);

console.log(data.notification_insert);

// Or, you can use the `Promise` API.
createNotification(createNotificationVars).then((response) => {
  const data = response.data;
  console.log(data.notification_insert);
});
```

### Using `CreateNotification`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNotificationRef, CreateNotificationVariables } from '@vidyanexus/dataconnect';

// The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`:
const createNotificationVars: CreateNotificationVariables = {
  organizationId: ..., 
  branchId: ..., 
  userId: ..., 
  title: ..., 
  message: ..., 
  type: ..., 
  classId: ..., // optional
  studentId: ..., // optional
  clickAction: ..., // optional
  metadata: ..., // optional
  createdBy: ..., 
};

// Call the `createNotificationRef()` function to get a reference to the mutation.
const ref = createNotificationRef(createNotificationVars);
// Variables can be defined inline as well.
const ref = createNotificationRef({ organizationId: ..., branchId: ..., userId: ..., title: ..., message: ..., type: ..., classId: ..., studentId: ..., clickAction: ..., metadata: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNotificationRef(dataConnect, createNotificationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_insert);
});
```

## MarkNotificationRead
You can execute the `MarkNotificationRead` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
markNotificationRead(vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;

interface MarkNotificationReadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
}
export const markNotificationReadRef: MarkNotificationReadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markNotificationRead(dc: DataConnect, vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;

interface MarkNotificationReadRef {
  ...
  (dc: DataConnect, vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
}
export const markNotificationReadRef: MarkNotificationReadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markNotificationReadRef:
```typescript
const name = markNotificationReadRef.operationName;
console.log(name);
```

### Variables
The `MarkNotificationRead` mutation requires an argument of type `MarkNotificationReadVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkNotificationReadVariables {
  notificationId: UUIDString;
}
```
### Return Type
Recall that executing the `MarkNotificationRead` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkNotificationReadData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkNotificationReadData {
  notification_update?: Notification_Key | null;
}
```
### Using `MarkNotificationRead`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markNotificationRead, MarkNotificationReadVariables } from '@vidyanexus/dataconnect';

// The `MarkNotificationRead` mutation requires an argument of type `MarkNotificationReadVariables`:
const markNotificationReadVars: MarkNotificationReadVariables = {
  notificationId: ..., 
};

// Call the `markNotificationRead()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markNotificationRead(markNotificationReadVars);
// Variables can be defined inline as well.
const { data } = await markNotificationRead({ notificationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markNotificationRead(dataConnect, markNotificationReadVars);

console.log(data.notification_update);

// Or, you can use the `Promise` API.
markNotificationRead(markNotificationReadVars).then((response) => {
  const data = response.data;
  console.log(data.notification_update);
});
```

### Using `MarkNotificationRead`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markNotificationReadRef, MarkNotificationReadVariables } from '@vidyanexus/dataconnect';

// The `MarkNotificationRead` mutation requires an argument of type `MarkNotificationReadVariables`:
const markNotificationReadVars: MarkNotificationReadVariables = {
  notificationId: ..., 
};

// Call the `markNotificationReadRef()` function to get a reference to the mutation.
const ref = markNotificationReadRef(markNotificationReadVars);
// Variables can be defined inline as well.
const ref = markNotificationReadRef({ notificationId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markNotificationReadRef(dataConnect, markNotificationReadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_update);
});
```

## CreateLeaveRequest
You can execute the `CreateLeaveRequest` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createLeaveRequest(vars: CreateLeaveRequestVariables): MutationPromise<CreateLeaveRequestData, CreateLeaveRequestVariables>;

interface CreateLeaveRequestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLeaveRequestVariables): MutationRef<CreateLeaveRequestData, CreateLeaveRequestVariables>;
}
export const createLeaveRequestRef: CreateLeaveRequestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createLeaveRequest(dc: DataConnect, vars: CreateLeaveRequestVariables): MutationPromise<CreateLeaveRequestData, CreateLeaveRequestVariables>;

interface CreateLeaveRequestRef {
  ...
  (dc: DataConnect, vars: CreateLeaveRequestVariables): MutationRef<CreateLeaveRequestData, CreateLeaveRequestVariables>;
}
export const createLeaveRequestRef: CreateLeaveRequestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createLeaveRequestRef:
```typescript
const name = createLeaveRequestRef.operationName;
console.log(name);
```

### Variables
The `CreateLeaveRequest` mutation requires an argument of type `CreateLeaveRequestVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateLeaveRequestVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId?: UUIDString | null;
  classId?: UUIDString | null;
  requesterId: UUIDString;
  leaveType?: string;
  fromDate: DateString;
  toDate: DateString;
  reason: string;
}
```
### Return Type
Recall that executing the `CreateLeaveRequest` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateLeaveRequestData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateLeaveRequestData {
  leaveRequest_insert: LeaveRequest_Key;
}
```
### Using `CreateLeaveRequest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createLeaveRequest, CreateLeaveRequestVariables } from '@vidyanexus/dataconnect';

// The `CreateLeaveRequest` mutation requires an argument of type `CreateLeaveRequestVariables`:
const createLeaveRequestVars: CreateLeaveRequestVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., // optional
  classId: ..., // optional
  requesterId: ..., 
  leaveType: ..., // optional
  fromDate: ..., 
  toDate: ..., 
  reason: ..., 
};

// Call the `createLeaveRequest()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createLeaveRequest(createLeaveRequestVars);
// Variables can be defined inline as well.
const { data } = await createLeaveRequest({ organizationId: ..., branchId: ..., studentId: ..., classId: ..., requesterId: ..., leaveType: ..., fromDate: ..., toDate: ..., reason: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createLeaveRequest(dataConnect, createLeaveRequestVars);

console.log(data.leaveRequest_insert);

// Or, you can use the `Promise` API.
createLeaveRequest(createLeaveRequestVars).then((response) => {
  const data = response.data;
  console.log(data.leaveRequest_insert);
});
```

### Using `CreateLeaveRequest`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createLeaveRequestRef, CreateLeaveRequestVariables } from '@vidyanexus/dataconnect';

// The `CreateLeaveRequest` mutation requires an argument of type `CreateLeaveRequestVariables`:
const createLeaveRequestVars: CreateLeaveRequestVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., // optional
  classId: ..., // optional
  requesterId: ..., 
  leaveType: ..., // optional
  fromDate: ..., 
  toDate: ..., 
  reason: ..., 
};

// Call the `createLeaveRequestRef()` function to get a reference to the mutation.
const ref = createLeaveRequestRef(createLeaveRequestVars);
// Variables can be defined inline as well.
const ref = createLeaveRequestRef({ organizationId: ..., branchId: ..., studentId: ..., classId: ..., requesterId: ..., leaveType: ..., fromDate: ..., toDate: ..., reason: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createLeaveRequestRef(dataConnect, createLeaveRequestVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.leaveRequest_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.leaveRequest_insert);
});
```

## UpdateLeaveRequestStatus
You can execute the `UpdateLeaveRequestStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateLeaveRequestStatus(vars: UpdateLeaveRequestStatusVariables): MutationPromise<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;

interface UpdateLeaveRequestStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLeaveRequestStatusVariables): MutationRef<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;
}
export const updateLeaveRequestStatusRef: UpdateLeaveRequestStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateLeaveRequestStatus(dc: DataConnect, vars: UpdateLeaveRequestStatusVariables): MutationPromise<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;

interface UpdateLeaveRequestStatusRef {
  ...
  (dc: DataConnect, vars: UpdateLeaveRequestStatusVariables): MutationRef<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;
}
export const updateLeaveRequestStatusRef: UpdateLeaveRequestStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateLeaveRequestStatusRef:
```typescript
const name = updateLeaveRequestStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateLeaveRequestStatus` mutation requires an argument of type `UpdateLeaveRequestStatusVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateLeaveRequestStatusVariables {
  leaveRequestId: UUIDString;
  status: string;
  approverId: UUIDString;
  approverComment?: string | null;
}
```
### Return Type
Recall that executing the `UpdateLeaveRequestStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateLeaveRequestStatusData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateLeaveRequestStatusData {
  leaveRequest_update?: LeaveRequest_Key | null;
}
```
### Using `UpdateLeaveRequestStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateLeaveRequestStatus, UpdateLeaveRequestStatusVariables } from '@vidyanexus/dataconnect';

// The `UpdateLeaveRequestStatus` mutation requires an argument of type `UpdateLeaveRequestStatusVariables`:
const updateLeaveRequestStatusVars: UpdateLeaveRequestStatusVariables = {
  leaveRequestId: ..., 
  status: ..., 
  approverId: ..., 
  approverComment: ..., // optional
};

// Call the `updateLeaveRequestStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateLeaveRequestStatus(updateLeaveRequestStatusVars);
// Variables can be defined inline as well.
const { data } = await updateLeaveRequestStatus({ leaveRequestId: ..., status: ..., approverId: ..., approverComment: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateLeaveRequestStatus(dataConnect, updateLeaveRequestStatusVars);

console.log(data.leaveRequest_update);

// Or, you can use the `Promise` API.
updateLeaveRequestStatus(updateLeaveRequestStatusVars).then((response) => {
  const data = response.data;
  console.log(data.leaveRequest_update);
});
```

### Using `UpdateLeaveRequestStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateLeaveRequestStatusRef, UpdateLeaveRequestStatusVariables } from '@vidyanexus/dataconnect';

// The `UpdateLeaveRequestStatus` mutation requires an argument of type `UpdateLeaveRequestStatusVariables`:
const updateLeaveRequestStatusVars: UpdateLeaveRequestStatusVariables = {
  leaveRequestId: ..., 
  status: ..., 
  approverId: ..., 
  approverComment: ..., // optional
};

// Call the `updateLeaveRequestStatusRef()` function to get a reference to the mutation.
const ref = updateLeaveRequestStatusRef(updateLeaveRequestStatusVars);
// Variables can be defined inline as well.
const ref = updateLeaveRequestStatusRef({ leaveRequestId: ..., status: ..., approverId: ..., approverComment: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateLeaveRequestStatusRef(dataConnect, updateLeaveRequestStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.leaveRequest_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.leaveRequest_update);
});
```

## RecordLeaveAttendance
You can execute the `RecordLeaveAttendance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
recordLeaveAttendance(vars: RecordLeaveAttendanceVariables): MutationPromise<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;

interface RecordLeaveAttendanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordLeaveAttendanceVariables): MutationRef<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;
}
export const recordLeaveAttendanceRef: RecordLeaveAttendanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordLeaveAttendance(dc: DataConnect, vars: RecordLeaveAttendanceVariables): MutationPromise<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;

interface RecordLeaveAttendanceRef {
  ...
  (dc: DataConnect, vars: RecordLeaveAttendanceVariables): MutationRef<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;
}
export const recordLeaveAttendanceRef: RecordLeaveAttendanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordLeaveAttendanceRef:
```typescript
const name = recordLeaveAttendanceRef.operationName;
console.log(name);
```

### Variables
The `RecordLeaveAttendance` mutation requires an argument of type `RecordLeaveAttendanceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RecordLeaveAttendanceVariables {
  studentId: UUIDString;
  classId: UUIDString;
  date: DateString;
}
```
### Return Type
Recall that executing the `RecordLeaveAttendance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordLeaveAttendanceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordLeaveAttendanceData {
  attendanceRecord_insert: Attendance_Key;
}
```
### Using `RecordLeaveAttendance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordLeaveAttendance, RecordLeaveAttendanceVariables } from '@vidyanexus/dataconnect';

// The `RecordLeaveAttendance` mutation requires an argument of type `RecordLeaveAttendanceVariables`:
const recordLeaveAttendanceVars: RecordLeaveAttendanceVariables = {
  studentId: ..., 
  classId: ..., 
  date: ..., 
};

// Call the `recordLeaveAttendance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordLeaveAttendance(recordLeaveAttendanceVars);
// Variables can be defined inline as well.
const { data } = await recordLeaveAttendance({ studentId: ..., classId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordLeaveAttendance(dataConnect, recordLeaveAttendanceVars);

console.log(data.attendanceRecord_insert);

// Or, you can use the `Promise` API.
recordLeaveAttendance(recordLeaveAttendanceVars).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_insert);
});
```

### Using `RecordLeaveAttendance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordLeaveAttendanceRef, RecordLeaveAttendanceVariables } from '@vidyanexus/dataconnect';

// The `RecordLeaveAttendance` mutation requires an argument of type `RecordLeaveAttendanceVariables`:
const recordLeaveAttendanceVars: RecordLeaveAttendanceVariables = {
  studentId: ..., 
  classId: ..., 
  date: ..., 
};

// Call the `recordLeaveAttendanceRef()` function to get a reference to the mutation.
const ref = recordLeaveAttendanceRef(recordLeaveAttendanceVars);
// Variables can be defined inline as well.
const ref = recordLeaveAttendanceRef({ studentId: ..., classId: ..., date: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordLeaveAttendanceRef(dataConnect, recordLeaveAttendanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.attendanceRecord_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_insert);
});
```

## UpdateLeaveAttendance
You can execute the `UpdateLeaveAttendance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateLeaveAttendance(vars: UpdateLeaveAttendanceVariables): MutationPromise<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;

interface UpdateLeaveAttendanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLeaveAttendanceVariables): MutationRef<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;
}
export const updateLeaveAttendanceRef: UpdateLeaveAttendanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateLeaveAttendance(dc: DataConnect, vars: UpdateLeaveAttendanceVariables): MutationPromise<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;

interface UpdateLeaveAttendanceRef {
  ...
  (dc: DataConnect, vars: UpdateLeaveAttendanceVariables): MutationRef<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;
}
export const updateLeaveAttendanceRef: UpdateLeaveAttendanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateLeaveAttendanceRef:
```typescript
const name = updateLeaveAttendanceRef.operationName;
console.log(name);
```

### Variables
The `UpdateLeaveAttendance` mutation requires an argument of type `UpdateLeaveAttendanceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateLeaveAttendanceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `UpdateLeaveAttendance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateLeaveAttendanceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateLeaveAttendanceData {
  attendanceRecord_update?: Attendance_Key | null;
}
```
### Using `UpdateLeaveAttendance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateLeaveAttendance, UpdateLeaveAttendanceVariables } from '@vidyanexus/dataconnect';

// The `UpdateLeaveAttendance` mutation requires an argument of type `UpdateLeaveAttendanceVariables`:
const updateLeaveAttendanceVars: UpdateLeaveAttendanceVariables = {
  id: ..., 
};

// Call the `updateLeaveAttendance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateLeaveAttendance(updateLeaveAttendanceVars);
// Variables can be defined inline as well.
const { data } = await updateLeaveAttendance({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateLeaveAttendance(dataConnect, updateLeaveAttendanceVars);

console.log(data.attendanceRecord_update);

// Or, you can use the `Promise` API.
updateLeaveAttendance(updateLeaveAttendanceVars).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_update);
});
```

### Using `UpdateLeaveAttendance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateLeaveAttendanceRef, UpdateLeaveAttendanceVariables } from '@vidyanexus/dataconnect';

// The `UpdateLeaveAttendance` mutation requires an argument of type `UpdateLeaveAttendanceVariables`:
const updateLeaveAttendanceVars: UpdateLeaveAttendanceVariables = {
  id: ..., 
};

// Call the `updateLeaveAttendanceRef()` function to get a reference to the mutation.
const ref = updateLeaveAttendanceRef(updateLeaveAttendanceVars);
// Variables can be defined inline as well.
const ref = updateLeaveAttendanceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateLeaveAttendanceRef(dataConnect, updateLeaveAttendanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.attendanceRecord_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.attendanceRecord_update);
});
```

## SetAttendanceMode
You can execute the `SetAttendanceMode` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
setAttendanceMode(vars: SetAttendanceModeVariables): MutationPromise<SetAttendanceModeData, SetAttendanceModeVariables>;

interface SetAttendanceModeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SetAttendanceModeVariables): MutationRef<SetAttendanceModeData, SetAttendanceModeVariables>;
}
export const setAttendanceModeRef: SetAttendanceModeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
setAttendanceMode(dc: DataConnect, vars: SetAttendanceModeVariables): MutationPromise<SetAttendanceModeData, SetAttendanceModeVariables>;

interface SetAttendanceModeRef {
  ...
  (dc: DataConnect, vars: SetAttendanceModeVariables): MutationRef<SetAttendanceModeData, SetAttendanceModeVariables>;
}
export const setAttendanceModeRef: SetAttendanceModeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the setAttendanceModeRef:
```typescript
const name = setAttendanceModeRef.operationName;
console.log(name);
```

### Variables
The `SetAttendanceMode` mutation requires an argument of type `SetAttendanceModeVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SetAttendanceModeVariables {
  academicYearId: UUIDString;
  attendanceMode: string;
}
```
### Return Type
Recall that executing the `SetAttendanceMode` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SetAttendanceModeData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SetAttendanceModeData {
  academicYear_update?: AcademicYear_Key | null;
}
```
### Using `SetAttendanceMode`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, setAttendanceMode, SetAttendanceModeVariables } from '@vidyanexus/dataconnect';

// The `SetAttendanceMode` mutation requires an argument of type `SetAttendanceModeVariables`:
const setAttendanceModeVars: SetAttendanceModeVariables = {
  academicYearId: ..., 
  attendanceMode: ..., 
};

// Call the `setAttendanceMode()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await setAttendanceMode(setAttendanceModeVars);
// Variables can be defined inline as well.
const { data } = await setAttendanceMode({ academicYearId: ..., attendanceMode: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await setAttendanceMode(dataConnect, setAttendanceModeVars);

console.log(data.academicYear_update);

// Or, you can use the `Promise` API.
setAttendanceMode(setAttendanceModeVars).then((response) => {
  const data = response.data;
  console.log(data.academicYear_update);
});
```

### Using `SetAttendanceMode`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, setAttendanceModeRef, SetAttendanceModeVariables } from '@vidyanexus/dataconnect';

// The `SetAttendanceMode` mutation requires an argument of type `SetAttendanceModeVariables`:
const setAttendanceModeVars: SetAttendanceModeVariables = {
  academicYearId: ..., 
  attendanceMode: ..., 
};

// Call the `setAttendanceModeRef()` function to get a reference to the mutation.
const ref = setAttendanceModeRef(setAttendanceModeVars);
// Variables can be defined inline as well.
const ref = setAttendanceModeRef({ academicYearId: ..., attendanceMode: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = setAttendanceModeRef(dataConnect, setAttendanceModeVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.academicYear_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.academicYear_update);
});
```

## RecordPeriodAttendance
You can execute the `RecordPeriodAttendance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
recordPeriodAttendance(vars: RecordPeriodAttendanceVariables): MutationPromise<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;

interface RecordPeriodAttendanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordPeriodAttendanceVariables): MutationRef<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;
}
export const recordPeriodAttendanceRef: RecordPeriodAttendanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordPeriodAttendance(dc: DataConnect, vars: RecordPeriodAttendanceVariables): MutationPromise<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;

interface RecordPeriodAttendanceRef {
  ...
  (dc: DataConnect, vars: RecordPeriodAttendanceVariables): MutationRef<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;
}
export const recordPeriodAttendanceRef: RecordPeriodAttendanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordPeriodAttendanceRef:
```typescript
const name = recordPeriodAttendanceRef.operationName;
console.log(name);
```

### Variables
The `RecordPeriodAttendance` mutation requires an argument of type `RecordPeriodAttendanceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RecordPeriodAttendanceVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  classId: UUIDString;
  date: DateString;
  periodNumber: number;
  status: string;
  teacherId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `RecordPeriodAttendance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordPeriodAttendanceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordPeriodAttendanceData {
  periodAttendance_insert: PeriodAttendance_Key;
}
```
### Using `RecordPeriodAttendance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordPeriodAttendance, RecordPeriodAttendanceVariables } from '@vidyanexus/dataconnect';

// The `RecordPeriodAttendance` mutation requires an argument of type `RecordPeriodAttendanceVariables`:
const recordPeriodAttendanceVars: RecordPeriodAttendanceVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  classId: ..., 
  date: ..., 
  periodNumber: ..., 
  status: ..., 
  teacherId: ..., // optional
};

// Call the `recordPeriodAttendance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordPeriodAttendance(recordPeriodAttendanceVars);
// Variables can be defined inline as well.
const { data } = await recordPeriodAttendance({ organizationId: ..., branchId: ..., studentId: ..., classId: ..., date: ..., periodNumber: ..., status: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordPeriodAttendance(dataConnect, recordPeriodAttendanceVars);

console.log(data.periodAttendance_insert);

// Or, you can use the `Promise` API.
recordPeriodAttendance(recordPeriodAttendanceVars).then((response) => {
  const data = response.data;
  console.log(data.periodAttendance_insert);
});
```

### Using `RecordPeriodAttendance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordPeriodAttendanceRef, RecordPeriodAttendanceVariables } from '@vidyanexus/dataconnect';

// The `RecordPeriodAttendance` mutation requires an argument of type `RecordPeriodAttendanceVariables`:
const recordPeriodAttendanceVars: RecordPeriodAttendanceVariables = {
  organizationId: ..., 
  branchId: ..., 
  studentId: ..., 
  classId: ..., 
  date: ..., 
  periodNumber: ..., 
  status: ..., 
  teacherId: ..., // optional
};

// Call the `recordPeriodAttendanceRef()` function to get a reference to the mutation.
const ref = recordPeriodAttendanceRef(recordPeriodAttendanceVars);
// Variables can be defined inline as well.
const ref = recordPeriodAttendanceRef({ organizationId: ..., branchId: ..., studentId: ..., classId: ..., date: ..., periodNumber: ..., status: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordPeriodAttendanceRef(dataConnect, recordPeriodAttendanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.periodAttendance_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.periodAttendance_insert);
});
```

## UpdatePeriodAttendance
You can execute the `UpdatePeriodAttendance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updatePeriodAttendance(vars: UpdatePeriodAttendanceVariables): MutationPromise<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;

interface UpdatePeriodAttendanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePeriodAttendanceVariables): MutationRef<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;
}
export const updatePeriodAttendanceRef: UpdatePeriodAttendanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updatePeriodAttendance(dc: DataConnect, vars: UpdatePeriodAttendanceVariables): MutationPromise<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;

interface UpdatePeriodAttendanceRef {
  ...
  (dc: DataConnect, vars: UpdatePeriodAttendanceVariables): MutationRef<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;
}
export const updatePeriodAttendanceRef: UpdatePeriodAttendanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updatePeriodAttendanceRef:
```typescript
const name = updatePeriodAttendanceRef.operationName;
console.log(name);
```

### Variables
The `UpdatePeriodAttendance` mutation requires an argument of type `UpdatePeriodAttendanceVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdatePeriodAttendanceVariables {
  id: UUIDString;
  status: string;
  teacherId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `UpdatePeriodAttendance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdatePeriodAttendanceData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdatePeriodAttendanceData {
  periodAttendance_update?: PeriodAttendance_Key | null;
}
```
### Using `UpdatePeriodAttendance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updatePeriodAttendance, UpdatePeriodAttendanceVariables } from '@vidyanexus/dataconnect';

// The `UpdatePeriodAttendance` mutation requires an argument of type `UpdatePeriodAttendanceVariables`:
const updatePeriodAttendanceVars: UpdatePeriodAttendanceVariables = {
  id: ..., 
  status: ..., 
  teacherId: ..., // optional
};

// Call the `updatePeriodAttendance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updatePeriodAttendance(updatePeriodAttendanceVars);
// Variables can be defined inline as well.
const { data } = await updatePeriodAttendance({ id: ..., status: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updatePeriodAttendance(dataConnect, updatePeriodAttendanceVars);

console.log(data.periodAttendance_update);

// Or, you can use the `Promise` API.
updatePeriodAttendance(updatePeriodAttendanceVars).then((response) => {
  const data = response.data;
  console.log(data.periodAttendance_update);
});
```

### Using `UpdatePeriodAttendance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updatePeriodAttendanceRef, UpdatePeriodAttendanceVariables } from '@vidyanexus/dataconnect';

// The `UpdatePeriodAttendance` mutation requires an argument of type `UpdatePeriodAttendanceVariables`:
const updatePeriodAttendanceVars: UpdatePeriodAttendanceVariables = {
  id: ..., 
  status: ..., 
  teacherId: ..., // optional
};

// Call the `updatePeriodAttendanceRef()` function to get a reference to the mutation.
const ref = updatePeriodAttendanceRef(updatePeriodAttendanceVars);
// Variables can be defined inline as well.
const ref = updatePeriodAttendanceRef({ id: ..., status: ..., teacherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updatePeriodAttendanceRef(dataConnect, updatePeriodAttendanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.periodAttendance_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.periodAttendance_update);
});
```

## CreateAcademicFeeEntry
You can execute the `CreateAcademicFeeEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createAcademicFeeEntry(vars: CreateAcademicFeeEntryVariables): MutationPromise<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;

interface CreateAcademicFeeEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAcademicFeeEntryVariables): MutationRef<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;
}
export const createAcademicFeeEntryRef: CreateAcademicFeeEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAcademicFeeEntry(dc: DataConnect, vars: CreateAcademicFeeEntryVariables): MutationPromise<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;

interface CreateAcademicFeeEntryRef {
  ...
  (dc: DataConnect, vars: CreateAcademicFeeEntryVariables): MutationRef<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;
}
export const createAcademicFeeEntryRef: CreateAcademicFeeEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAcademicFeeEntryRef:
```typescript
const name = createAcademicFeeEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateAcademicFeeEntry` mutation requires an argument of type `CreateAcademicFeeEntryVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAcademicFeeEntryVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  studentId: UUIDString;
  classId?: UUIDString | null;
  name: string;
  amount: number;
  dueDate: DateString;
  createdBy: UUIDString;
}
```
### Return Type
Recall that executing the `CreateAcademicFeeEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAcademicFeeEntryData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAcademicFeeEntryData {
  academicFeeEntry_insert: AcademicFeeEntry_Key;
}
```
### Using `CreateAcademicFeeEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAcademicFeeEntry, CreateAcademicFeeEntryVariables } from '@vidyanexus/dataconnect';

// The `CreateAcademicFeeEntry` mutation requires an argument of type `CreateAcademicFeeEntryVariables`:
const createAcademicFeeEntryVars: CreateAcademicFeeEntryVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  studentId: ..., 
  classId: ..., // optional
  name: ..., 
  amount: ..., 
  dueDate: ..., 
  createdBy: ..., 
};

// Call the `createAcademicFeeEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAcademicFeeEntry(createAcademicFeeEntryVars);
// Variables can be defined inline as well.
const { data } = await createAcademicFeeEntry({ organizationId: ..., branchId: ..., academicYearId: ..., studentId: ..., classId: ..., name: ..., amount: ..., dueDate: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAcademicFeeEntry(dataConnect, createAcademicFeeEntryVars);

console.log(data.academicFeeEntry_insert);

// Or, you can use the `Promise` API.
createAcademicFeeEntry(createAcademicFeeEntryVars).then((response) => {
  const data = response.data;
  console.log(data.academicFeeEntry_insert);
});
```

### Using `CreateAcademicFeeEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAcademicFeeEntryRef, CreateAcademicFeeEntryVariables } from '@vidyanexus/dataconnect';

// The `CreateAcademicFeeEntry` mutation requires an argument of type `CreateAcademicFeeEntryVariables`:
const createAcademicFeeEntryVars: CreateAcademicFeeEntryVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  studentId: ..., 
  classId: ..., // optional
  name: ..., 
  amount: ..., 
  dueDate: ..., 
  createdBy: ..., 
};

// Call the `createAcademicFeeEntryRef()` function to get a reference to the mutation.
const ref = createAcademicFeeEntryRef(createAcademicFeeEntryVars);
// Variables can be defined inline as well.
const ref = createAcademicFeeEntryRef({ organizationId: ..., branchId: ..., academicYearId: ..., studentId: ..., classId: ..., name: ..., amount: ..., dueDate: ..., createdBy: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAcademicFeeEntryRef(dataConnect, createAcademicFeeEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.academicFeeEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.academicFeeEntry_insert);
});
```

## UpdateAcademicFeeEntryStatus
You can execute the `UpdateAcademicFeeEntryStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateAcademicFeeEntryStatus(vars: UpdateAcademicFeeEntryStatusVariables): MutationPromise<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;

interface UpdateAcademicFeeEntryStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAcademicFeeEntryStatusVariables): MutationRef<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;
}
export const updateAcademicFeeEntryStatusRef: UpdateAcademicFeeEntryStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAcademicFeeEntryStatus(dc: DataConnect, vars: UpdateAcademicFeeEntryStatusVariables): MutationPromise<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;

interface UpdateAcademicFeeEntryStatusRef {
  ...
  (dc: DataConnect, vars: UpdateAcademicFeeEntryStatusVariables): MutationRef<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;
}
export const updateAcademicFeeEntryStatusRef: UpdateAcademicFeeEntryStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAcademicFeeEntryStatusRef:
```typescript
const name = updateAcademicFeeEntryStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateAcademicFeeEntryStatus` mutation requires an argument of type `UpdateAcademicFeeEntryStatusVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAcademicFeeEntryStatusVariables {
  academicFeeEntryId: UUIDString;
  status: string;
  paidDate?: DateString | null;
  statusNote?: string | null;
  closedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateAcademicFeeEntryStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAcademicFeeEntryStatusData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAcademicFeeEntryStatusData {
  academicFeeEntry_update?: AcademicFeeEntry_Key | null;
}
```
### Using `UpdateAcademicFeeEntryStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAcademicFeeEntryStatus, UpdateAcademicFeeEntryStatusVariables } from '@vidyanexus/dataconnect';

// The `UpdateAcademicFeeEntryStatus` mutation requires an argument of type `UpdateAcademicFeeEntryStatusVariables`:
const updateAcademicFeeEntryStatusVars: UpdateAcademicFeeEntryStatusVariables = {
  academicFeeEntryId: ..., 
  status: ..., 
  paidDate: ..., // optional
  statusNote: ..., // optional
  closedAt: ..., // optional
};

// Call the `updateAcademicFeeEntryStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAcademicFeeEntryStatus(updateAcademicFeeEntryStatusVars);
// Variables can be defined inline as well.
const { data } = await updateAcademicFeeEntryStatus({ academicFeeEntryId: ..., status: ..., paidDate: ..., statusNote: ..., closedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAcademicFeeEntryStatus(dataConnect, updateAcademicFeeEntryStatusVars);

console.log(data.academicFeeEntry_update);

// Or, you can use the `Promise` API.
updateAcademicFeeEntryStatus(updateAcademicFeeEntryStatusVars).then((response) => {
  const data = response.data;
  console.log(data.academicFeeEntry_update);
});
```

### Using `UpdateAcademicFeeEntryStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAcademicFeeEntryStatusRef, UpdateAcademicFeeEntryStatusVariables } from '@vidyanexus/dataconnect';

// The `UpdateAcademicFeeEntryStatus` mutation requires an argument of type `UpdateAcademicFeeEntryStatusVariables`:
const updateAcademicFeeEntryStatusVars: UpdateAcademicFeeEntryStatusVariables = {
  academicFeeEntryId: ..., 
  status: ..., 
  paidDate: ..., // optional
  statusNote: ..., // optional
  closedAt: ..., // optional
};

// Call the `updateAcademicFeeEntryStatusRef()` function to get a reference to the mutation.
const ref = updateAcademicFeeEntryStatusRef(updateAcademicFeeEntryStatusVars);
// Variables can be defined inline as well.
const ref = updateAcademicFeeEntryStatusRef({ academicFeeEntryId: ..., status: ..., paidDate: ..., statusNote: ..., closedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAcademicFeeEntryStatusRef(dataConnect, updateAcademicFeeEntryStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.academicFeeEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.academicFeeEntry_update);
});
```

## CreateSchoolSyllabusConfig
You can execute the `CreateSchoolSyllabusConfig` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
createSchoolSyllabusConfig(vars: CreateSchoolSyllabusConfigVariables): MutationPromise<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;

interface CreateSchoolSyllabusConfigRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSchoolSyllabusConfigVariables): MutationRef<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;
}
export const createSchoolSyllabusConfigRef: CreateSchoolSyllabusConfigRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSchoolSyllabusConfig(dc: DataConnect, vars: CreateSchoolSyllabusConfigVariables): MutationPromise<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;

interface CreateSchoolSyllabusConfigRef {
  ...
  (dc: DataConnect, vars: CreateSchoolSyllabusConfigVariables): MutationRef<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;
}
export const createSchoolSyllabusConfigRef: CreateSchoolSyllabusConfigRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSchoolSyllabusConfigRef:
```typescript
const name = createSchoolSyllabusConfigRef.operationName;
console.log(name);
```

### Variables
The `CreateSchoolSyllabusConfig` mutation requires an argument of type `CreateSchoolSyllabusConfigVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateSchoolSyllabusConfigVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  syllabusId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateSchoolSyllabusConfig` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSchoolSyllabusConfigData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSchoolSyllabusConfigData {
  schoolSyllabusConfig_insert: SchoolSyllabusConfig_Key;
}
```
### Using `CreateSchoolSyllabusConfig`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSchoolSyllabusConfig, CreateSchoolSyllabusConfigVariables } from '@vidyanexus/dataconnect';

// The `CreateSchoolSyllabusConfig` mutation requires an argument of type `CreateSchoolSyllabusConfigVariables`:
const createSchoolSyllabusConfigVars: CreateSchoolSyllabusConfigVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  syllabusId: ..., 
};

// Call the `createSchoolSyllabusConfig()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSchoolSyllabusConfig(createSchoolSyllabusConfigVars);
// Variables can be defined inline as well.
const { data } = await createSchoolSyllabusConfig({ organizationId: ..., branchId: ..., academicYearId: ..., syllabusId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSchoolSyllabusConfig(dataConnect, createSchoolSyllabusConfigVars);

console.log(data.schoolSyllabusConfig_insert);

// Or, you can use the `Promise` API.
createSchoolSyllabusConfig(createSchoolSyllabusConfigVars).then((response) => {
  const data = response.data;
  console.log(data.schoolSyllabusConfig_insert);
});
```

### Using `CreateSchoolSyllabusConfig`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSchoolSyllabusConfigRef, CreateSchoolSyllabusConfigVariables } from '@vidyanexus/dataconnect';

// The `CreateSchoolSyllabusConfig` mutation requires an argument of type `CreateSchoolSyllabusConfigVariables`:
const createSchoolSyllabusConfigVars: CreateSchoolSyllabusConfigVariables = {
  organizationId: ..., 
  branchId: ..., 
  academicYearId: ..., 
  syllabusId: ..., 
};

// Call the `createSchoolSyllabusConfigRef()` function to get a reference to the mutation.
const ref = createSchoolSyllabusConfigRef(createSchoolSyllabusConfigVars);
// Variables can be defined inline as well.
const ref = createSchoolSyllabusConfigRef({ organizationId: ..., branchId: ..., academicYearId: ..., syllabusId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSchoolSyllabusConfigRef(dataConnect, createSchoolSyllabusConfigVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.schoolSyllabusConfig_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.schoolSyllabusConfig_insert);
});
```

## UpdateSchoolSyllabusConfig
You can execute the `UpdateSchoolSyllabusConfig` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-sdk/index.d.ts](./index.d.ts):
```typescript
updateSchoolSyllabusConfig(vars: UpdateSchoolSyllabusConfigVariables): MutationPromise<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;

interface UpdateSchoolSyllabusConfigRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSchoolSyllabusConfigVariables): MutationRef<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;
}
export const updateSchoolSyllabusConfigRef: UpdateSchoolSyllabusConfigRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSchoolSyllabusConfig(dc: DataConnect, vars: UpdateSchoolSyllabusConfigVariables): MutationPromise<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;

interface UpdateSchoolSyllabusConfigRef {
  ...
  (dc: DataConnect, vars: UpdateSchoolSyllabusConfigVariables): MutationRef<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;
}
export const updateSchoolSyllabusConfigRef: UpdateSchoolSyllabusConfigRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSchoolSyllabusConfigRef:
```typescript
const name = updateSchoolSyllabusConfigRef.operationName;
console.log(name);
```

### Variables
The `UpdateSchoolSyllabusConfig` mutation requires an argument of type `UpdateSchoolSyllabusConfigVariables`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateSchoolSyllabusConfigVariables {
  id: UUIDString;
  syllabusId: UUIDString;
}
```
### Return Type
Recall that executing the `UpdateSchoolSyllabusConfig` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSchoolSyllabusConfigData`, which is defined in [dataconnect-sdk/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSchoolSyllabusConfigData {
  schoolSyllabusConfig_update?: SchoolSyllabusConfig_Key | null;
}
```
### Using `UpdateSchoolSyllabusConfig`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSchoolSyllabusConfig, UpdateSchoolSyllabusConfigVariables } from '@vidyanexus/dataconnect';

// The `UpdateSchoolSyllabusConfig` mutation requires an argument of type `UpdateSchoolSyllabusConfigVariables`:
const updateSchoolSyllabusConfigVars: UpdateSchoolSyllabusConfigVariables = {
  id: ..., 
  syllabusId: ..., 
};

// Call the `updateSchoolSyllabusConfig()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSchoolSyllabusConfig(updateSchoolSyllabusConfigVars);
// Variables can be defined inline as well.
const { data } = await updateSchoolSyllabusConfig({ id: ..., syllabusId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSchoolSyllabusConfig(dataConnect, updateSchoolSyllabusConfigVars);

console.log(data.schoolSyllabusConfig_update);

// Or, you can use the `Promise` API.
updateSchoolSyllabusConfig(updateSchoolSyllabusConfigVars).then((response) => {
  const data = response.data;
  console.log(data.schoolSyllabusConfig_update);
});
```

### Using `UpdateSchoolSyllabusConfig`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSchoolSyllabusConfigRef, UpdateSchoolSyllabusConfigVariables } from '@vidyanexus/dataconnect';

// The `UpdateSchoolSyllabusConfig` mutation requires an argument of type `UpdateSchoolSyllabusConfigVariables`:
const updateSchoolSyllabusConfigVars: UpdateSchoolSyllabusConfigVariables = {
  id: ..., 
  syllabusId: ..., 
};

// Call the `updateSchoolSyllabusConfigRef()` function to get a reference to the mutation.
const ref = updateSchoolSyllabusConfigRef(updateSchoolSyllabusConfigVars);
// Variables can be defined inline as well.
const ref = updateSchoolSyllabusConfigRef({ id: ..., syllabusId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSchoolSyllabusConfigRef(dataConnect, updateSchoolSyllabusConfigVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.schoolSyllabusConfig_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.schoolSyllabusConfig_update);
});
```


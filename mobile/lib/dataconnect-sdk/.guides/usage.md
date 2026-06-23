# Basic Usage

```dart
SchoolerpConnector.instance.CreateOrganization(createOrganizationVariables).execute();
SchoolerpConnector.instance.CreateBranch(createBranchVariables).execute();
SchoolerpConnector.instance.CreateUser(createUserVariables).execute();
SchoolerpConnector.instance.LinkCurrentParentAccount(linkCurrentParentAccountVariables).execute();
SchoolerpConnector.instance.CreateParentUserForCurrentAuth(createParentUserForCurrentAuthVariables).execute();
SchoolerpConnector.instance.CreateParentProfile(createParentProfileVariables).execute();
SchoolerpConnector.instance.CreateTeacherProfile(createTeacherProfileVariables).execute();
SchoolerpConnector.instance.LinkStudentParent(linkStudentParentVariables).execute();
SchoolerpConnector.instance.CreateAcademicYear(createAcademicYearVariables).execute();
SchoolerpConnector.instance.CreateClass(createClassVariables).execute();

```

## Optional Fields

Some operations may have optional fields. In these cases, the Flutter SDK exposes a builder method, and will have to be set separately.

Optional fields can be discovered based on classes that have `Optional` object types.

This is an example of a mutation with an optional field:

```dart
await SchoolerpConnector.instance.GetAcademicFeeEntries({ ... })
.limit(...)
.execute();
```

Note: the above example is a mutation, but the same logic applies to query operations as well. Additionally, `createMovie` is an example, and may not be available to the user.


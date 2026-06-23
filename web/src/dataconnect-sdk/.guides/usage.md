# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createOrganization, createBranch, createUser, linkCurrentParentAccount, createParentUserForCurrentAuth, createParentProfile, createTeacherProfile, linkStudentParent, createAcademicYear, createClass } from '@vidyanexus/dataconnect';


// Operation CreateOrganization:  For variables, look at type CreateOrganizationVars in ../index.d.ts
const { data } = await CreateOrganization(dataConnect, createOrganizationVars);

// Operation CreateBranch:  For variables, look at type CreateBranchVars in ../index.d.ts
const { data } = await CreateBranch(dataConnect, createBranchVars);

// Operation CreateUser:  For variables, look at type CreateUserVars in ../index.d.ts
const { data } = await CreateUser(dataConnect, createUserVars);

// Operation LinkCurrentParentAccount:  For variables, look at type LinkCurrentParentAccountVars in ../index.d.ts
const { data } = await LinkCurrentParentAccount(dataConnect, linkCurrentParentAccountVars);

// Operation CreateParentUserForCurrentAuth:  For variables, look at type CreateParentUserForCurrentAuthVars in ../index.d.ts
const { data } = await CreateParentUserForCurrentAuth(dataConnect, createParentUserForCurrentAuthVars);

// Operation CreateParentProfile:  For variables, look at type CreateParentProfileVars in ../index.d.ts
const { data } = await CreateParentProfile(dataConnect, createParentProfileVars);

// Operation CreateTeacherProfile:  For variables, look at type CreateTeacherProfileVars in ../index.d.ts
const { data } = await CreateTeacherProfile(dataConnect, createTeacherProfileVars);

// Operation LinkStudentParent:  For variables, look at type LinkStudentParentVars in ../index.d.ts
const { data } = await LinkStudentParent(dataConnect, linkStudentParentVars);

// Operation CreateAcademicYear:  For variables, look at type CreateAcademicYearVars in ../index.d.ts
const { data } = await CreateAcademicYear(dataConnect, createAcademicYearVars);

// Operation CreateClass:  For variables, look at type CreateClassVars in ../index.d.ts
const { data } = await CreateClass(dataConnect, createClassVars);


```
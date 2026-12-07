/*

Legacy JavaScript cannot be converted to TypeScript in one go. 
The strategy is to migrate gradually, raise strictness step by step, and keep the team shipping.


{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "allowJs": true,
    "checkJs": false
  }
}

strict ==>> 	Turns on a family of str ict checks (recommended target)
noImplicitAny == >> 	Errors when a type cannot be inferred and falls back to any
strictNullChecks == >> 	null and undefined must be handled explicitly
noUncheckedIndexedAccess == >> 	arr[i] is typed T | undefined
allowJs == >> 	JS and TS files can coexist during migration
checkJs == >> 	Type-checks JS files (or use // @ts-check per file)

Migration strategy :
===============================
Enable allowJs so both file types compile together.
Rename files one at a time, starting with leaf modules (utilities, constants, types).
Add types at module boundaries first: exported functions and shared interfaces.
Add .d.ts declaration files for untyped third-party libraries.
Turn strictness on per folder, then for the whole project once the errors are small.
Track remaining any usage with an ESLint rule (@typescript-eslint/no-explicit-any) and reduce it over time.

*/


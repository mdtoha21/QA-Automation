# TypeScript Basics

Practice problems for learning TypeScript, following the same format as `JavaScriptBasics/`.

## How to run a file

From the project root:

```
npx tsx TypeScriptBasics/01_types_and_annotations.ts
```

## How to type-check without running (catch type errors only)

```
npx tsc --noEmit -p TypeScriptBasics/tsconfig.json
```

## Rules

- Write your code only in the sections marked `// YOUR CODE HERE`.
- Don't change the problem setup code above each marker.
- If a problem gives you a type error, that's the point — read the error message, it usually tells you exactly what's wrong.

## Order

1. `01_types_and_annotations.ts` — basic types, arrays, tuples, `any` vs `unknown`
2. `02_interfaces_and_type_aliases.ts` — interfaces, type aliases, optional/readonly props
3. `03_functions_in_typescript.ts` — typed params/returns, optional/default params, function types
4. `04_classes_and_oop.ts` — access modifiers, readonly, interfaces with classes, abstract classes
5. `05_unions_intersections_enums.ts` — union/intersection types, enums, literal types, discriminated unions
6. `06_generics.ts` — generic functions, generic interfaces, constraints, generic classes
7. `07_type_narrowing_and_guards.ts` — typeof/instanceof/in narrowing, custom type guards, unknown
8. `08_utility_types.ts` — `Partial`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType`
9. `09_async_typescript.ts` — typed Promises, async/await, typed error handling
10. `10_typescript_with_playwright.ts` — typing `Page`/`Locator`, a typed Page Object, applying it to your actual QA automation work

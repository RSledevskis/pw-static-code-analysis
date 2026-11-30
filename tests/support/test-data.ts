export interface User {
  email: string;
  password: string;
}

export const validUser: User = {
  email: 'student@example.com',
  password: 'Password123!',
};

// ❌ [TypeScript] Excess property: `role` does not exist on `User`.
//    An AI assistant "helpfully" added a field the app does not have.
//    This is a real compile error, yet the tests still run: Playwright strips types and never type-checks.
//    -> Caught by `tsc --noEmit` (the `typecheck` quality gate).
export const invalidUser: User = {
  email: 'wrong@example.com',
  password: 'not-the-password',
  role: 'guest',
};

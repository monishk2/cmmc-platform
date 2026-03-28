export interface MockAuthUser {
  id: string;
  email: string;
  orgId: string;
  orgRole: string;
}

const DEV_USER: MockAuthUser = {
  id: "test-user-1",
  email: "dev@test.com",
  orgId: "test-org-1",
  orgRole: "admin",
};

export function getMockAuth(): MockAuthUser {
  console.warn(
    "[Clerk] Missing env vars — using mock auth user for development."
  );
  return DEV_USER;
}

export function isClerkConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
    process.env.CLERK_SECRET_KEY
  );
}

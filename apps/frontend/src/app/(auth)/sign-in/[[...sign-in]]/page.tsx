import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream-100 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-forest-800">Welcome back</h1>
          <p className="mt-2 font-body text-forest-700/60">Sign in to your HouseBuddy account</p>
        </div>
        <SignIn />
      </div>
    </div>
  );
}

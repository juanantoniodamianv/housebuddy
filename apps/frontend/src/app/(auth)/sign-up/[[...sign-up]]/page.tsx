import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream-100 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-forest-800">Join HouseBuddy</h1>
          <p className="mt-2 font-body text-forest-700/60">
            Connect with trusted professionals in your area
          </p>
        </div>
        <SignUp />
      </div>
    </div>
  );
}

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-sand-300/60 bg-cream-50/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-xl font-semibold text-forest-800">
          HouseBuddy
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/services"
            className="hidden font-body text-sm text-forest-700 transition-colors hover:text-forest-900 md:block"
          >
            Services
          </Link>
          <Link
            href="/workers"
            className="hidden font-body text-sm text-forest-700 transition-colors hover:text-forest-900 md:block"
          >
            Workers
          </Link>

          <SignedOut>
            <div className="flex items-center gap-3">
              <Link
                href="/sign-in"
                className="font-body text-sm text-forest-700 transition-colors hover:text-forest-900"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="rounded-xl bg-terra-500 px-5 py-2 font-body text-sm font-medium text-white transition-colors hover:bg-terra-600"
              >
                Get started
              </Link>
            </div>
          </SignedOut>

          <SignedIn>
            <Link
              href="/dashboard"
              className="font-body text-sm text-forest-700 transition-colors hover:text-forest-900"
            >
              Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}

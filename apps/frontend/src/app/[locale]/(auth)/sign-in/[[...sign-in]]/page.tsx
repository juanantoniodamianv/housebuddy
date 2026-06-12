import { SignIn } from "@clerk/nextjs";
import { getTranslations } from "next-intl/server";

export default async function SignInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream-100 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-forest-800">
            {t("signInHeading")}
          </h1>
          <p className="mt-2 font-body text-forest-700/60">{t("signInSubheading")}</p>
        </div>
        <SignIn />
      </div>
    </div>
  );
}

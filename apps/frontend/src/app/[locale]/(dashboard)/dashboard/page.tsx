import { auth, currentUser } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { userId } = await auth();

  if (!userId) {
    redirect(`/${locale}/sign-in`);
  }

  const [user, t] = await Promise.all([
    currentUser(),
    getTranslations({ locale, namespace: "dashboard" }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-4xl font-semibold text-forest-800">
        {t("greeting", { name: user?.firstName ?? "" })}
      </h1>
      <p className="mt-2 font-body text-forest-700/60">{t("subtitle")}</p>
    </div>
  );
}

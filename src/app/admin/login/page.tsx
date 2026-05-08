import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import { isAdmin } from "@/lib/auth/admin-check";

export const metadata: Metadata = {
  title: "Admin Login | SweatReceipts",
};

export default async function AdminLoginPage() {
  if (await isAdmin()) {
    redirect("/admin/articles");
  }

  return (
    <main className="mesh-blue flex min-h-screen items-center justify-center px-6 py-12">
      <section className="w-full max-w-md rounded-[8px] border border-border bg-bg p-7 shadow-xl">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/images/logo.png"
            alt="SweatReceipts"
            width={2091}
            height={495}
            priority
            loading="eager"
            style={{ width: 190, height: "auto" }}
            className="select-none"
          />
        </Link>
        <h1 className="mt-8 font-display text-3xl font-bold text-text">
          Article admin
        </h1>
        <p className="mt-2 text-text-muted">
          Sign in to create and edit SweatReceipts Must Reads.
        </p>
        <div className="mt-7">
          <AdminLoginForm />
        </div>
      </section>
    </main>
  );
}

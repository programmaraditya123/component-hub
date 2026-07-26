import Link from "next/link";
import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerHref: string;
  footerLink: string;
};

export function AuthCard({
  title,
  description,
  children,
  footerText,
  footerHref,
  footerLink,
}: AuthCardProps) {
  return (
    <section className="w-full max-w-md rounded-lg border border-white/12 bg-white/[0.075] p-6 shadow-2xl shadow-black/35 backdrop-blur-2xl sm:p-8">
      <AuthHeader title={title} description={description} />
      <div className="mt-8">{children}</div>
      <p className="mt-6 text-center text-sm text-white/58">
        {footerText}{" "}
        <Link href={footerHref} className="font-semibold text-sky-200 transition hover:text-sky-100">
          {footerLink}
        </Link>
      </p>
    </section>
  );
}

export function AuthHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="text-center">
      <Link href="/" className="mx-auto flex w-fit items-center gap-2" aria-label="ComponentHub home">
        <span className="grid size-10 place-items-center rounded-md bg-white text-base font-black text-black">
          C
        </span>
        <span className="text-sm font-semibold text-white">ComponentHub</span>
      </Link>
      <h1 className="mt-7 text-3xl font-semibold tracking-normal text-white">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-white/58">{description}</p>
    </div>
  );
}

export function AuthDivider() {
  return (
    <div className="my-6 flex items-center gap-3" aria-hidden="true">
      <div className="h-px flex-1 bg-white/10" />
      <span className="text-xs uppercase tracking-[0.18em] text-white/38">Soon</span>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

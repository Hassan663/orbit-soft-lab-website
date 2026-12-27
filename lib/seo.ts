import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.orbitsoftlab.com").replace(/\/$/, "");
export const SITE_NAME = "Orbit SoftLab";
export const DEFAULT_TITLE = "Orbit SoftLab | Software, apps, websites and AI";
export const DEFAULT_DESCRIPTION = "Orbit SoftLab designs and builds software, mobile apps, websites and AI assistants for businesses in the UAE, Pakistan and beyond.";
export const SHARE_IMAGE = "/media/share.jpg";

type Args = { title: string; description: string; path: string; image?: string; type?: "website" | "article" };

// Per-page metadata. Next replaces a parent's openGraph object entirely, so every page sets its own.
export function pageMetadata({ title, description, path, image = SHARE_IMAGE, type = "website" }: Args): Metadata {
  const full = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: SITE_NAME, type, locale: "en_US", images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

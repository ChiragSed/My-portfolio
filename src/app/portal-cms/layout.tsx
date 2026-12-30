import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portal CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortalCmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen">{children}</div>;
}

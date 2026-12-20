import RootDocument, { rootMetadata } from "@/app/_shared/document";

export const metadata = rootMetadata("en");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument lang="en">{children}</RootDocument>;
}

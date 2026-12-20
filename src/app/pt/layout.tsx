import RootDocument, { rootMetadata } from "@/app/_shared/document";

export const metadata = rootMetadata("pt");

/** pt-BR root layout — its own <html lang="pt-BR">, same document. */
export default function RootLayout({ children }: LayoutProps<"/pt">) {
  return <RootDocument lang="pt">{children}</RootDocument>;
}

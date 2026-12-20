import MemphisPage from "@/components/pages/MemphisPage";
import { memphisMetadata } from "@/app/_shared/document";

export const metadata = memphisMetadata("pt");

export default function Page() {
  return <MemphisPage lang="pt" />;
}

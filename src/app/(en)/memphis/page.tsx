import MemphisPage from "@/components/pages/MemphisPage";
import { memphisMetadata } from "@/app/_shared/document";

export const metadata = memphisMetadata("en");

export default function Page() {
  return <MemphisPage lang="en" />;
}

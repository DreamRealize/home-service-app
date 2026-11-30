import { BaseTemplate } from "@/templates/BaseTemplate";
import { Navbar } from "@/templates/Navbar";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return <BaseTemplate header={<Navbar />}>{children}</BaseTemplate>;
}

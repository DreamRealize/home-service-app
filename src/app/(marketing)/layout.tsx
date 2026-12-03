import { BaseTemplate } from "@/templates/BaseTemplate";
import { Footer } from "@/templates/Footer";
import { Navbar } from "@/templates/Navbar";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <BaseTemplate header={<Navbar />} footer={<Footer />}>
      {children}
    </BaseTemplate>
  );
}

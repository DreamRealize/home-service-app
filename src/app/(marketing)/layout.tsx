import { BaseTemplate } from "@/templates/BaseTemplate";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return <BaseTemplate>{children}</BaseTemplate>;
}

import { Header } from "@/components/layout/header";

export default function OptimizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">{children}</main>
    </div>
  );
}

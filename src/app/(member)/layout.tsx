import AppShell from "@/components/AppShell";

export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}

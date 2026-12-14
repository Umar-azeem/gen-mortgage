import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Apply Online",
  "Start your secure online mortgage application with Generation Mortgage, NMLS #21779.",
  "/apply",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

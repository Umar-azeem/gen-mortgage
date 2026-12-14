import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Contact Us",
  "Call 860-812-0252 or send Generation Mortgage a message about buying, refinancing or home equity.",
  "/contact",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

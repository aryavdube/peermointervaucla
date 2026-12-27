import { redirect } from "next/navigation";

/** Keeps older links working. The sign-in page replaced this page. */
export default function DemoPage() {
  redirect("/login");
}

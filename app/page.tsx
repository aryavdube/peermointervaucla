import { redirect } from "next/navigation";
import { primaryProject } from "@/lib/paths";

export default function StartPage() {
  redirect(`/projects/${primaryProject}`);
}

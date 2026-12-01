import { permanentRedirect } from "next/navigation";
import { IOS_APP_STORE_URL } from "@/lib/version";

export default function BetaPage() {
  permanentRedirect(IOS_APP_STORE_URL);
}

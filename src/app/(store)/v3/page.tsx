import { permanentRedirect } from "next/navigation";

// V3 is now the main home page.
export default function V3Redirect() {
  permanentRedirect("/");
}

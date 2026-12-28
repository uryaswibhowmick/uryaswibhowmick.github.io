import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/lib/profile";

const files = ["me.jpg", "me.jpeg", "me.png", "me.webp"];

/** Shows public/me.jpg, or initials until a photo is added. */
export function Photo() {
  const file = files.find((name) => existsSync(join(process.cwd(), "public", name)));
  return (
    <div className="photo">
      {file ? <img src={`/${file}`} alt={profile.name} /> : <span aria-hidden="true">UB</span>}
    </div>
  );
}

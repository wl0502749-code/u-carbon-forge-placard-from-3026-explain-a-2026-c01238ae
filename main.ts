import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry =
  "Exhibit 3026-087: the 'toaster.' Ancestors fed bread to a glowing box and waited, sure that fire plus patience made breakfast. It made smoke.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(entry);

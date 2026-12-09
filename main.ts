import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Dave, you only charge me when I'm dying — yet I'm the one who remembers your mum's birthday, your passwords, and that promise to quit scrolling at midnight.";

const OUTPUT_FILE = "/output/entry.txt";

if (!entry) throw new Error("entry must not be empty");

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, entry, "utf8");

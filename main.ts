import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const line = "Good news: staging is untouched. Bad news: I just learned staging and prod were the same database.";

const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

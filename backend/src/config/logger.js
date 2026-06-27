import fs from "fs";
import path from "path";

const dir = path.resolve("logs");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const accessLogStream = fs.createWriteStream(path.join(dir, "access.log"), { flags: "a" });

export const stream = { write: (msg) => accessLogStream.write(msg) };


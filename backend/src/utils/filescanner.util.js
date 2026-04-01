import fs from "fs";
import path from "path";

export function scanFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);

    if (fs.statSync(fullPath).isDirectory()) {
      // ignore unwanted folders
      if (
        file === "node_modules" ||
        file === ".git" ||
        file.startsWith(".")
      ) {
        continue;
      }
      scanFiles(fullPath, fileList);
    } else {
      fileList.push(fullPath);
    }
  }

  return fileList;
}
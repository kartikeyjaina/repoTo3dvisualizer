import fs from "fs";
import path from "path";

const CODE_EXTENSIONS = new Set([
  ".js",
  ".ts",
  ".jsx",
  ".tsx",
  ".py",
  ".java",
  ".c",
  ".cpp",
  ".go",
  ".rs",
  ".rb",
]);

export function scanFiles(dir, rootDir = dir, fileList = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (file === "node_modules" || file === ".git" || file.startsWith("."))
        continue;

      scanFiles(fullPath, rootDir, fileList);
    } else {
      const ext = path.extname(file);

      if (!CODE_EXTENSIONS.has(ext)) continue;

      fileList.push({
        path: path.relative(rootDir, fullPath).replace(/\\/g, "/"),
        type: "file",
      });
    }
  }

  return fileList;
}

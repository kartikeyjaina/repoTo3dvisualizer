import fs from "fs";

export async function deleteRepo(repoPath) {
  try {
    await fs.promises.rm(repoPath, {
      recursive: true,
      force: true
    });
  } catch (err) {
    console.error("Delete failed:", err);
  }
}
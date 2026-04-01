import path from "path";
import { cloneRepo } from "../services/git.service.js";
import { scanFiles } from "../utils/filescanner.util.js";
import { buildFileTree } from "../utils/buildtree.util.js";
import { deleteRepo } from "../utils/deleterepo.util.js";
function normalizePath(fullPath, repoPath) {
  return fullPath
    .replace(repoPath + path.sep, "")
    .replace(/\\/g, "/");
}

export async function analyzeRepo(req, res) {
  let repoPath;

  try {
    const { repoUrl } = req.body;

    if (!repoUrl) {
      return res.status(400).json({
        error: "Repository URL is required",
      });
    }

    // 1. clone repo
    repoPath = await cloneRepo(repoUrl);

    // 2. scan files
    const files = scanFiles(repoPath);

    // ⚠️ BUG FIX: files already contain relative paths
    const normalizedFiles = files.map((file) => file.path);

    // 3. build tree
    const tree = buildFileTree(normalizedFiles);

    // 4. response
    return res.status(200).json({
      totalFiles: normalizedFiles.length,
      files: normalizedFiles,
      tree,
    });

  } catch (err) {
    console.error("Analyze Repo Error:", err);

    return res.status(500).json({
      error: err.message || "Failed to analyze repo",
    });

  } finally {
    // 👇 ALWAYS RUNS
    if (repoPath) {
      try {
        // small delay helps on Windows
        await new Promise(r => setTimeout(r, 100));

        await deleteRepo(repoPath);
        console.log("Temp repo deleted:", repoPath);

      } catch (cleanupErr) {
        console.error("Cleanup failed:", cleanupErr);
      }
    }
  }
}
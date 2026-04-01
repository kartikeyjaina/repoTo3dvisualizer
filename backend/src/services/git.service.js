import simpleGit from "simple-git";
import path from "path";
import fs from "fs";

const git = simpleGit();

export async function cloneRepo(repoUrl) {
    const repoName = repoUrl.split("/").pop().replace(".git", "");
    const targetPath = path.join(process.cwd(), "tmp", repoName);
    
    if (fs.existsSync(targetPath)) {
        fs.rmSync(targetPath, { recursive: true, force: true });
    }
    await git.clone(repoUrl,targetPath,["--depth", "1"]);
    return targetPath;
}
export function buildFileTree(filePaths) {
  const root = {};
  for (const filePath of filePaths) {
    const parts = filePath.split("/");
    let current = root;
    parts.forEach((part, index) => {
      if (!current[part]) {
        current[part] = {
          name: part,
          type: index === parts.length - 1 ? "file" : "folder",
          children: {},
        };
      }
      current = current[part].children;
    });
  }
  return convertToArray(root);
}

function convertToArray(node) {
  return Object.values(node).map((item) => ({
    name: item.name,
    type: item.type,
    children:
      item.type === "folder" ? convertToArray(item.children) : undefined,
  }));
}

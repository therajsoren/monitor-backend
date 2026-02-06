// import * as fs from "node:fs";

// function createFile(pathname) {
//   // Sync
//   // blocking code
//   //   fs.writeFileSync(pathname, "Hello Nodejs!\n");
//   //   fs.appendFileSync(pathname,"Hello javascript!");

//   // asyn
//   // Error first callbacks
//   fs.writeFile(pathname, "Hello Nodejs!\n", (err) => {
//     if (err) {
//       console.log("Something went wrong");
//       return;
//     }

//     fs.appendFile(pathname, "Hello javascript!\n", (err) => {
//       if (err) {
//         console.log("Something went wrong while appending text");
//         return;
//       }
//       console.log("Text has been appended");
//     });

//     console.log("File has been created");
//   });

//   console.log("File operation done!");
// }

// createFile("./hello.txt");

/// ----------------------------------------
// import * as fs from "node:fs/promises";

// async function createFile(pathname) {
//     await fs.writeFile(pathname,"Hello Nodejs!\n");
//     await fs.appendFile(pathname,"Hello javascript!\n");
//     console.log("File has been created");
// }

// createFile("./hello.txt");

// ----------------------------------------

import * as fs from "node:fs/promises";
import path from "node:path";
export async function createFolder(folderName) {
  await fs.mkdir(folderName, { recursive: true });
}

export async function deleteFolder(folderPath) {
  await fs.rm(folderPath, { recursive: true });
}

async function readFile(pathname) {
  const data = await fs.readFile(pathname, "utf-8");
  console.log(data);
}

export async function deleteFile(filepath) {
  await fs.unlink(filepath);
}

export async function writeToFile(pathname, content = "") {
  await fs.writeFile(pathname, content);
}

export async function createFile(pathname, content = "") {
  await fs.writeFile(pathname, content);
}

export async function listItems(listPath = "./") {
  const items = await fs.readdir(listPath, { withFileTypes: true });
  return items.map((item) => {
    return {
      name: item.name,
      type: item.isDirectory() ? "Folder" : "File",
      path: path.join(import.meta.dirname, item.name),
    };
  });
}



async function getFileInfo(filePath) {
  const stats = await fs.stat(filePath);
  return {
    size: `${(stats.size / 1024).toFixed(2)} KB`,
    created: `${stats.birthtime.toLocaleString()}`,
    modified: `${stats.mtime.toLocaleString()}`,
  };
}

// readFile('./hello.txt')
// deleteFile('./hello.txt')

// deleteFolder('./contents');

// createFile('./hello.txt', 'Hello Nodejs!')

// getFileInfo("./hello.txt").then((stat) => {
//     console.log(stat);
// });

#!/usr/bin/env node

import chalk from "chalk";
import * as readline from "node:readline/promises";
import {
  createFile,
  createFolder,
  deleteFile,
  deleteFolder,
  listItems,
  writeToFile,
} from "./fs.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function menu() {
  console.clear();
  console.log(chalk.blue.bold(`\n 📁File Manager\n`));

  const options = [
    "Create Folder",
    "Create File",
    "Write to File",
    "Delete File",
    "Delete Folder",
    "List Items",
    "Exit",
  ];
  options.forEach((opt, i) => {
    console.log(chalk.yellow(`${i + 1}`) + chalk.green(` ${opt}`));
  });

  const answer = await rl.question(chalk.cyan(`\nEnter your choice: `));

  switch (answer) {
    case "1":
      const folderPath = await rl.question(chalk.cyan(`Enter folder path: `));
      await createFolder(folderPath);

      console.log(chalk.green(`\n Folder created successfully`));
      break;
    case "2":
      const filePath = await rl.question(chalk.cyan(`Enter file path: `));
      const initialContent = await rl.question(chalk.cyan("Initial content: "));
      await createFile(filePath, initialContent);

      console.log(chalk.green(`\n File created successfully`));
      break;

    case "3":
      const appendFilePath = await rl.question(chalk.cyan(`Enter file path: `));
      const appendContent = await rl.question(chalk.cyan("Content: "));
      await writeToFile(appendFilePath, appendContent);

      console.log(chalk.green(`\n File appended successfully`));
      break;

    case "4":
      const deleteFilePath = await rl.question(chalk.cyan(`Enter file path: `));
      await deleteFile(deleteFilePath);

      console.log(chalk.green(`\n File deleted successfully`));
      break;
    case "5":
      const deleteFolderPath = await rl.question(
        chalk.cyan(`Folder to delete: `)
      );
      await deleteFolder(deleteFolderPath);

      console.log(chalk.green(`\n Folder deleted successfully`));
      break;
    case "6":
      const listPath = await rl.question(
        chalk.cyan(`Folder path (Enter for current): `)
      );

      const items = await listItems(listPath || "./");

      console.log(chalk.blue("\nContents:"));

      items.forEach((item) => {
        const icon = item.type === "Folder" ? "📁" : "📄";
        console.log(`${icon} ${chalk.yellow(item.name)}`);
      });

      break;

    case "7":
      rl.close();
      return;
    default:
      console.log(chalk.red(`\nInvalid choice`));
      break;
  }

  await rl.question(chalk.gray(`\nPress ENTER to continue...`));

  menu();

}

menu();

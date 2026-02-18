import fs from "fs";

// Write file (Sync)
const writeFileSyncFn = (path, data) => {
  try {
    fs.writeFileSync(path, data);
    console.log("File has been created successfully");
  } catch (error) {
    console.log("Some error occurred...");
  }
};

// Read file (Sync)
const readFileSyncFn = (path) => {
  try {
    const data = fs.readFileSync(path, "utf-8");
    console.log(data);
  } catch (error) {
    console.log("Some error occurred...");
  }
};

// Append file (Sync)
const appendFileSyncFn = (path, data) => {
  try {
    fs.appendFileSync(path, data);
    console.log("File has been appended successfully");
  } catch (error) {
    console.log("Some error occurred...");
  }
};

// Example usage
writeFileSyncFn("test.txt", "Hello World\n");
readFileSyncFn("test.txt");
appendFileSyncFn("test.txt", "This is appended text\n");

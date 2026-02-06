import os from "node:os";

console.log(os.EOL);
// output
// Carriage Return (CR) (\r) ka matlab hai cursor ko line ke starting position pe le aana. Iska historical use mechanical typewriters se hota hai, jahan machine ko paper ke starting position pe wapas le aana padta tha.

// Line Feed (LF) (\n) ka matlab hai cursor ko ek new line pe move karna.

console.log(os.availableParallelism())

// os.availableParallelism() Node.js mein available logical processors (cores) ka count return karta hai. Iska use aap parallel computing ya asynchronous tasks ko optimize karne ke liye kar sakte hain.

// Yeh method aapko batata hai ki system mein kitni logical cores (ya threads) available hain, jo Node.js use kar sakta hai. Yeh physical cores aur logical cores (like those from Hyper-Threading) ko include karta hai.


console.log(os.arch()); // os ka architecture bataa hai

// console.log(os.networkInterfaces()) // os ke network interfaces ko batata hai

console.log(os.hostname());

console.log(os.machine()); // os ka machine name bataa hai




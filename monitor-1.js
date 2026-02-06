// phele os ko import krenge

import chalk from "chalk";
import os from "node:os";

const monitor = () => {
  const oldCpus = os.cpus();
  // console.log(oldCpus);

  // idle --> rest time
  // total --> total time

  setTimeout(() => {
    const newCpus = os.cpus();
    const usage = newCpus.map((cpu, i) => {
      return {
        core: i,
        usage: calculateCPU(oldCpus[i], newCpus[i]) + "%",
      };
    });
    console.clear();
    console.log(chalk.bgMagenta(`========System Stats========`));
    console.table(usage);

    const useMemory = (os.totalmem() - os.freemem()) / (1024 * 1024 * 1024);

    console.log(
      "Memory used: ",
      useMemory > 6
        ? chalk.red(
            `${useMemory.toFixed(2)}GB / ${(
              os.totalmem() /
              (1024 * 1024 * 1024)
            ).toFixed(2)}GB`  
          )
        : chalk.green(
            `${useMemory.toFixed(2)}GB / ${(
              os.totalmem() / (1024 * 1024 * 1024)).toFixed(2)
            }GB`
          )
    );

    // console.log(
    //   `Memory used: ${useMemory.toFixed(2)}GB / ${(
    //     os.totalmem() /
    //     (1024 * 1024 * 1024)
    //   ).toFixed(2)}GB`
    // );
  }, 1000);

  const calculateCPU = (oldCpu, newCpu) => {
    const oldTotal = Object.values(oldCpu.times).reduce((a, b) => a + b);
    const newTotal = Object.values(newCpu.times).reduce((a, b) => a + b);
    const idle = newCpu.times.idle - oldCpu.times.idle;
    const totalDiff = newTotal - oldTotal;
    const used = totalDiff - idle;
    return ((100 * used) / totalDiff).toFixed(2);
  };
};

setInterval(monitor, 1000);

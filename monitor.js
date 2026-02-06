// Program to calcuate the cpu usage


import os from 'node:os'; /// isse hum cpu info le sakte hai

function monitor() {
  // Take a snapshot
  // Take another snapshot after a second

  const oldCpus = os.cpus();

  // console.log('old',oldCpus);

  setTimeout(() => {
    const newCpus = os.cpus(); // ek second baad cpu time badh chuka hoga
    const usage = newCpus.map((cpu,i)=>{
      return {
        core: i,
        usage: calculateCPU(oldCpus[i],newCpus[i])
      }
    })
    console.table(usage)
  },1000)


  function calculateCPU(oldCpus,newCpus){
    const oldTotal = Object.values(oldCpus.times).reduce((a,b) => a+b);
    const newTotal = Object.values(newCpus.times).reduce((a,b) => a+b);
    const idle = newCpus.times.idle - oldCpus.times.idle;
    const totalDiff = newTotal - oldTotal;
    const used = totalDiff - idle;
    return ((100 * used) / totalDiff).toFixed(2);
  }
}

setInterval(monitor, 1000);

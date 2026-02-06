console.log(process.argv);
const getGreetings = require('./greeter');

const name = process.argv[2];

const hours = new Date().getHours();

const greetings = getGreetings(hours);

console.log(`${greetings},${name}`);

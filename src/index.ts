#!/usr/bin/env -S npx tsx

import { input, confirm } from '@inquirer/prompts';

let again = true;

while (again) {
    const name = await input({ message: 'What is your name?' });
    console.log(`Hello, ${name}!`);
    again = await confirm({ message: 'Would you like to try again?' });
}

console.log('Goodbye!');


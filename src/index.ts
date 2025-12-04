#!/usr/bin/env -S npx tsx

import { input, confirm } from '@inquirer/prompts';
import chalk from 'chalk';

console.log(chalk.cyan.bold('\n🎉 Welcome to the Greeter CLI!\n'));

let again = true;

while (again) {
    const name = await input({ message: chalk.yellow('What is your name?') });
    console.log(chalk.green.bold(`\n✨ Hello!!!, ${chalk.magenta(name)}! ✨\n`));
    again = await confirm({ message: chalk.yellow('Would you like to try again?') });
}

console.log(chalk.cyan.bold('\n👋 Goodbye!\n'));

// get url and token,
// get all policies, allow user to select one.
// Add all collections to this policy
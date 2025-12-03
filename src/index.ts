#!/usr/bin/env -S npx tsx

import { faker } from '@faker-js/faker';

console.log("HELLO", faker.person.fullName());
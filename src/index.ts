#!/usr/bin/env -S npx tsx

import { faker } from '@faker-js/faker';
import axios from 'axios';

console.log("HELLO", faker.person.fullName());

const load = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    console.log(response.data);
}

await load();
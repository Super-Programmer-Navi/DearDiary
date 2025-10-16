import fs from 'fs';
import { db } from './database/dbGateway.js'

const schema = fs.readFileSync('database/migrations/001_init.sql', 'utf8');
await db.exec(schema);
console.log('✅ Schema created!');
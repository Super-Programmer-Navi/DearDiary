import sqlite3 from "sqlite3";

export const db = new sqlite3.Database('./database/mydatabase.db', (err) => {
    if(err) console.log('error: ', err);
    else console.log('Connection Opened..')
});

db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    `, err => {
        if(err) console.log('pragma error: ', err);
});
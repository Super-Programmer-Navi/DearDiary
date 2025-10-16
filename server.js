import express from 'express';
import entriesRouter from './src/routes/entries.routes.js'

const app = express();

app.get('/', (req, res) => {
    res.send('Hello Navi')
});


app.get('/health', (req, res) => {
    res.status(200).send('DearDiary App is Healthy..');
})

app.use('/api/entries', entriesRouter);

app.listen(8000);

console.log('App started..');
import express from 'express';

const entriesRouter = express.Router();

entriesRouter.post('/', (req, res) => {
    res.json({ entries : 'none'}).status(200);
})

export default entriesRouter;
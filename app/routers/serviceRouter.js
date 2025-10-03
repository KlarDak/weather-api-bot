import express from 'express';
const serviceRouter = express.Router();
serviceRouter.post("/images/:qid", (req, res) => { });
serviceRouter.patch("/images/:qid", (req, res) => { });
serviceRouter.delete("/images/:qid", (req, res) => { });
// ---------------------------------
serviceRouter.post('/cities', (req, res) => { });
serviceRouter.delete('/cities/:cityId', (req, res) => { });

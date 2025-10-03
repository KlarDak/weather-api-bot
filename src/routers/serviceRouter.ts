import express from 'express';
import type { Request, Response } from 'express';

const serviceRouter = express.Router();

serviceRouter.post("/images/:qid", (req: Request, res: Response) => {});

serviceRouter.patch("/images/:qid", (req: Request, res: Response) => {});

serviceRouter.delete("/images/:qid", (req: Request, res: Response) => {});

// ---------------------------------

serviceRouter.post('/cities', (req: Request, res: Response) => {});

serviceRouter.delete('/cities/:cityId', (req: Request, res: Response) => {});
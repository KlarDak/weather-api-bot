import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import { getImageURL, getImagePath } from '../modules/utils.js';

const imagesRouter = express.Router();

imagesRouter.get("/images", (req: Request, res: Response) => {
    const city = req.query.city as string;
    const time = req.query.time as string;
    if (!city || !time) {
        return res.status(400).json({
            code: 400,
            message: "Bad request! Please provide city and time parameters, e.g., ?city=Moscow&time=current",
        });
    }
    else {
        const bgImagePath = getImagePath(city, time);
        const bg_img = fs.readFileSync(bgImagePath);

        res.writeHead(200, {
            'Content-Type': "image/png",
            "Content-length": bg_img.length
        });

        res.end(bg_img);
    }
});

imagesRouter.post("/images", (req: Request, res: Response) => {});

imagesRouter.patch("/images", (req: Request, res: Response) => {});

imagesRouter.delete("/images", (req: Request, res: Response) => {});

export default imagesRouter;
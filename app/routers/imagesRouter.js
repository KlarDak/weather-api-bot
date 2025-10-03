import express from 'express';
import fs from 'fs';
import { getImageURL, getImagePath } from '../modules/utils.js';
const imagesRouter = express.Router();
imagesRouter.get("/images", (req, res) => {
    const city = req.query.city;
    const time = req.query.time;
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
imagesRouter.post("/images", (req, res) => { });
imagesRouter.patch("/images", (req, res) => { });
imagesRouter.delete("/images", (req, res) => { });
export default imagesRouter;

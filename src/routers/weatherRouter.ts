import express from 'express';
import type { Request, Response } from 'express';
import { getWeatherCurrent } from '../modules/weatherAPI.js';
import { calibrate, fabricJSON, getImageURL } from '../modules/utils.js';
import { weatherApiParams } from '../modules/envSelectors.js';
import { generateImage } from '../modules/imageGenerator.js';

const weatherRouter = express.Router();

weatherRouter.get('/current', async (req: Request, res: Response) => {
    const city: string  = req.query.city as string || "москва";
    const isImage: string = req.query.image as string || "false";
    
    if (city.toLowerCase() === "москва") {
      const weather_data = await getWeatherCurrent(city);

        if (weather_data.statusCode !== 200) {
            res.status(weather_data.statusCode).json(weather_data);
        }
        const formatted_weather = calibrate(weather_data.data);

        if (isImage === "true") {
            const genImage = await generateImage(weatherApiParams().bg_path + "moscow_bg_day.png", formatted_weather);

            if (genImage.statusCode === 200) {
                formatted_weather.image = getImageURL(city, formatted_weather.time);
            }

            res.status(200).json(formatted_weather);
        }
        else {
            res.status(weather_data.statusCode).json(fabricJSON(200, "Success", formatted_weather));
        }
    }
    else {
        res.status(404).json(fabricJSON(404, "Not found."));
    }
});

weatherRouter.get('/forecast', (req: Request, res: Response) => {});

weatherRouter.get('/cities', (req: Request, res: Response) => {});

export default weatherRouter;
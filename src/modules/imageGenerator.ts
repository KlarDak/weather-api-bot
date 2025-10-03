import type { TCalibrateParams } from "./interfaces/TCalibrateParams.js";
import { chromium } from "playwright";
import fs from "fs";
import { weatherApiParams } from "./envSelectors.js";
import { fabricJSON, getImagePath } from "./utils.js";
import { v4 as uuidv4 } from "uuid";

export async function generateImage(bg_url: string, prompts: TCalibrateParams) {
    const browser = await chromium.launch();
    const page = await browser.newPage({viewport: { width: 800, height: 600 }});
    
    const template_weather = fs.readFileSync(weatherApiParams().template_path + '/weather.html', 'utf8');
    const filled_template = template_weather.replace(/\$\{(\w+)\}/g, (_, key) => {
        const value = prompts[key as keyof TCalibrateParams];
        return value !== undefined && value !== null ? String(value) : "";
    });

    filled_template.replace('${bg_url}', bg_url);

    const uuid = uuidv4();

    await page.setContent(filled_template);
    await page.addStyleTag({ path: weatherApiParams().template_path + '/weather.css' });

    const filename = getImagePath(prompts.city, prompts.time);
    await page.screenshot({ path: filename });

    return fabricJSON(200, "Image generated successfully", { filename: filename });
}
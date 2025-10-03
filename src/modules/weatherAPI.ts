import { weatherApiParams } from "./envSelectors.js";
import type { TFabricJSON } from "./interfaces/TFabricJSON.js";
import { fabricJSON } from "./utils.js";

export async function getWeatherAPI(city: string, type: 'current' | 'forecast') : Promise<TFabricJSON> {
    const apiKey = weatherApiParams().api_key;
    const baseUrl = weatherApiParams().base_url;
    const url = `${baseUrl}current.json?key=${apiKey}&q=${city}&lang=ru`;

    try {
        const response_api = await fetch(url);
        if (!response_api.ok) {
            console.error(`HTTPS error! Status: ${response_api.status}`);
            return fabricJSON(response_api.status, `HTTPS error! Status: ${response_api.status}`);
        }

        const weather_data = await response_api.json();

        if (weather_data.error) {
            return fabricJSON(500, "Error fetching weather data. Check your params!", weather_data.error);
        }
        else {
            return fabricJSON(200, "Success", weather_data);
        }
    }
    catch(error) {
        console.error("Error fetching weather data in 'weatherAPI.js', function getWeatherAPI()");
        return fabricJSON(500, "Error with fetch request! Check console log!", error);
    }
}

export async function getWeatherCurrent(city: string) : Promise<TFabricJSON> {
    return getWeatherAPI(city, 'current');
}
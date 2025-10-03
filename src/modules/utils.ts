import { serverParams, weatherApiParams } from "./envSelectors.js";
import type { TCalibrateParams } from "./interfaces/TCalibrateParams.js";
import type { TFabricJSON } from "./interfaces/TFabricJSON.js";
import path from 'path';

export function fabricJSON(statusCode: number, message: string, data?: any) : TFabricJSON {
    return {
        "statusCode": statusCode,
        "message": message,
        "data": data || null
    };
}

export function calibrate(weather_data: any) : TCalibrateParams {
    return {
      temperature:
        (weather_data.current.temp_c > 0 ? "+" : "-") +
        Math.round(Math.abs(weather_data.current.temp_c)),
      condition_text: weather_data.current.condition.text,
      condition_code: weather_data.current.condition.code,
      feels_like:
        (weather_data.current.feelslike_c > 0 ? "+" : "-") +
        Math.round(Math.abs(weather_data.current.feelslike_c)),
      humidity: weather_data.current.humidity,
      pressure: Math.round(weather_data.current.pressure_mb * 0.75006375541921),
      wind: Math.round(weather_data.current.wind_kph / 3.6),
      destination: getWindDirection(weather_data.current.wind_degree),
      city: weather_data.location.name,
      country: weather_data.location.country,
      time: weather_data.current.last_updated.split(" ")[1],
      image: null,
    };
}

export function getWindDirection(degree: number): string {
  const directions = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];
  const index = Math.round(degree / 45) % 8;
  return directions[index] || "C";
}

export function getImageURL(city: string, time: string) {
    return `${serverParams().hostname}:${serverParams().port}/v1/service/images?city=${city}&time=${time.replace(":", "-")}`;
}

export function getImagePath(city: string, time: string) {
    return `${weatherApiParams().tmp_img}${city}-${time.replace(":", "-")}.png`;
}
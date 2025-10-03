export interface TCalibrateParams {
    temperature: string;
    condition_text: string;
    condition_code: number;
    feels_like: string;
    humidity: number;
    pressure: number;
    wind: number;
    destination: string;
    city: string;
    country: string;
    time: string;
    image?: string | null;
}
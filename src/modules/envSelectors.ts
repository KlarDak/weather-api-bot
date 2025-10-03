import dotenv from 'dotenv';

dotenv.config();

export function serverParams() {
    return {
        "hostname": process.env.HOSTNAME || 'localhost',
        "port": process.env.PORT || 3000,
    }
}

export function weatherApiParams() {
    return {
        "api_key": process.env.API_KEY || '',
        "base_url": process.env.BASE_URL || 'http://api.weatherapi.com/v1/',
        "bg_path": process.env.BG_PATH || '/static/backgrounds/',
        "template_path": process.env.TEMPLATE_PATH || '/static/',
        "tmp_img": process.env.TMP_IMG || "/tmp/"
    };
}

export function dbParams() {
    return {
        "dbhost": process.env.DBHOST || 'localhost',
        "dbport": process.env.DBPORT || '3306',
        "dbname": process.env.DBNAME || 'weatherbot',
        "dbuser": process.env.DBUSER || 'weatherbot',
    };
}
// const dotenv = require('dotenv');
// dotenv.config();

// const config = {
//     PORT: process.env.PORT || 3000,
//     DB_HOST: process.env.DB_HOST || 'localhost',
//     DB_PORT: process.env.DB_PORT || 5432,
//     DB_USER: process.env.DB_USER,
//     DB_PASSWORD: process.env.DB_PASSWORD,
//     DB_NAME: process.env.DB_NAME,
//     JWT_SECRET: process.env.JWT_SECRET,
//     JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
// }

// if (!config.JWT_SECRET) {
//     throw new Error('JWT_SECRET is required')
// }

// module.exports = config;
import dotenv from 'dotenv';
dotenv.config();

interface Config {
    PORT: string | number;
    DB_HOST: string;
    DB_PORT: number;
    DB_USER: string | undefined;
    DB_PASSWORD: string | undefined;
    DB_NAME: string | undefined;
    JWT_SECRET: string | undefined;
    JWT_EXPIRES_IN: string;
}

const config: Config = {
    PORT: process.env.PORT || 3000,
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_PORT: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
}

export = config
import {DataSource,DataSourceOptions} from 'typeorm';
import {
    DB_CONNECTION,
    DB_DATABASE,
    DB_HOST,
    DB_PASSWORD,
    DB_PORT,
    DB_USERNAME,
    NODE_ENV
} from "./app.config.ts";

const AppDataSource = new DataSource({
    type: DB_CONNECTION,
    host: DB_HOST,
    port: DB_PORT,
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    synchronize: NODE_ENV === 'development',
    logging: false,
    entities: ['src/database/entities/**/*.ts'],
    migrations: ['src/database/migrations/**/*.ts'],
    subscribers: []
});

export default AppDataSource;


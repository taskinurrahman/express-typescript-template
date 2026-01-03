import dotenv from "dotenv";
import {DBType} from "../types/database.types.ts";

dotenv.config();


/* ==================== APP ==================== */
export const PORT: number = parseInt(process.env.PORT || "3000");
export const NODE_ENV: string = process.env.NODE_ENV || "development";

/* ==================== DATABASE ==================== */
export const DB_CONNECTION: DBType = (process.env.DB_TYPE as DBType) || "mysql";
export const DB_HOST = process.env.DB_HOST || "localhost";
export const DB_PORT: number = parseInt(process.env.DB_PORT || "3306");
export const DB_USERNAME: string = process.env.DB_USERNAME || "root";
export const DB_PASSWORD: string = process.env.DB_PASSWORD || "";
export const DB_DATABASE: string = process.env.DB_DATABASE || "";


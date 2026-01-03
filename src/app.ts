import express, {Application, Request, Response} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from './routes/api.js';
import AppDataSource from "./config/database.config.ts";
import logger from './utils/logger.ts';
import errorHandler from './middlewares/errorHandler.ts';

try {
    await AppDataSource.initialize();
    logger.info("✅ Database connected successfully");
} catch (err) {
    logger.error("❌ Database connection failed!", {
        error: err instanceof Error ? err.message : String(err),
        stack: err instanceof Error ? err.stack : undefined,
    });
    process.exit(1); // stop server if DB is not connected
}
const app: Application = express();
// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));


// API Routes
app.use('/api', routes);

// Error handler middleware (must be last)
app.use(errorHandler);

export default app;
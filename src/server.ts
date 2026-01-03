import app from './app.ts';
import {PORT} from "./config/app.config.ts";
import logger from './utils/logger.ts';



// Start server with error handling
const server = app.listen(PORT, () => {
  logger.info(`📍 Server is running on http://localhost:${PORT}`);
});


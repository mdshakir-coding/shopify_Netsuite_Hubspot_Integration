
import logger from "../utils/logger.js";

import cron from "node-cron";
let isRunning = false;
let counter = 1;

// 1 Second  
// cron.schedule(" */1 * * * * *", async () => {
//     logger.info(`🚀 Cron started : ${counter}`);
//     counter++;
    
// });
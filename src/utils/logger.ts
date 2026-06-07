import { Request, Response, NextFunction } from 'express';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  fg: {
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
  },
};

let requestCount = 0;

const logger = (req: Request, res: Response, next: NextFunction): void => {
  requestCount++;
  console.log(
    `${colors.fg.cyan}Request:${colors.reset}`,
    req.originalUrl,
    `${colors.fg.yellow}Count:${colors.reset}`,
    requestCount
  );

  const originalSend = res.send;
  res.send = function (...args: Parameters<typeof res.send>) {
    console.log(`${colors.fg.magenta}--- Response Body ---${colors.reset}`);
    console.log(args[0]);
    console.log(`${colors.fg.magenta}---------------------${colors.reset}`);
    return originalSend.apply(this, args);
  };

  res.on('finish', () => {
    const statusColor = res.statusCode >= 400 ? colors.fg.red : colors.fg.green;
    console.log(
      `${colors.bright}Response sent for ${req.originalUrl} with status ${statusColor}${res.statusCode}${colors.reset}`
    );
  });

  next();
};

export default logger;

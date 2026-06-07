const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  fg: {
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
  }
};

let requestCount = 0;

const logger = (req, res, next) => {
  requestCount++;
  // 1. Save the original send function
  console.log(
    `${colors.fg.cyan}Request:${colors.reset}`, 
    req.originalUrl, 
    `${colors.fg.yellow}Count:${colors.reset}`, 
    requestCount
  );
  
  const originalSend = res.send;
  // 2. Override res.send
  res.send = function (body) {
    // Log the body (you might want to parse it if it's a string/Buffer)
    console.log(`${colors.fg.magenta}--- Response Body ---${colors.reset}`);
    console.log(body);
    console.log(`${colors.fg.magenta}---------------------${colors.reset}`);
    // 3. Call the original send function with the body
    return originalSend.call(this, body);
  };

  res.on("finish", () => {
    const statusColor = res.statusCode >= 400 ? colors.fg.red : colors.fg.green;
    console.log(
      `${colors.bright}Response sent for ${req.originalUrl} with status ${statusColor}${res.statusCode}${colors.reset}`
    );
  });
  next();
};

module.exports = logger;
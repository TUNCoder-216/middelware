function myMiddleware(req, res, next) {
  console.log("Middleware executed!");
  console.log(`Method: ${req.method} | URL: ${req.url}`);

  
  next();
}

module.exports = myMiddleware;
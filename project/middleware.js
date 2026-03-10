/********************************************************************
 MIDDLEWARE FUNCTIONS - ORGANIZED AND REUSABLE
 These are separate middleware functions with detailed comments
 for better organization and maintainability
********************************************************************/

const bodyParser = require('koa-bodyparser');

/********************************************************************
 1. LOGGING MIDDLEWARE
 
 Purpose: Logs every incoming request with:
   - HTTP Method (GET, POST, PUT, DELETE, etc.)
   - Request URL path
   - Response time in milliseconds
   
 This is useful for:
   - Debugging API calls
   - Monitoring performance
   - Tracking request flow
 
 Usage: app.use(loggingMiddleware());
********************************************************************/
const loggingMiddleware = () => {
  return async (ctx, next) => {
    // Record the start time
    const start = Date.now();
    
    // Call the next middleware in the chain
    await next();
    
    // Calculate response time
    const ms = Date.now() - start;
    
    // Log the request details
    console.log(`[${ctx.method}] ${ctx.url} - ${ms}ms`);
  };
};

/********************************************************************
 2. BODY PARSER MIDDLEWARE
 
 Purpose: Parses incoming request body (JSON data)
 
 This middleware:
   - Reads the request body
   - Parses JSON content
   - Makes data available via ctx.request.body
   
 This is essential for handling POST/PUT requests with data
 
 Usage: app.use(bodyParserMiddleware());
********************************************************************/
const bodyParserMiddleware = () => {
  return bodyParser();
};

/********************************************************************
 3. ERROR HANDLING MIDDLEWARE
 
 Purpose: Catches and handles any errors that occur during
 request processing
 
 This middleware:
   - Wraps the entire request in a try-catch block
   - Catches any errors thrown by route handlers
   - Returns a consistent error response to the client
   - Logs errors to the console for debugging
   
 Error Response Format:
   {
     message: "Error description",
     status: 500
   }
 
 This prevents the server from crashing on errors
 
 Usage: app.use(errorHandlingMiddleware());
********************************************************************/
const errorHandlingMiddleware = () => {
  return async (ctx, next) => {
    try {
      // Execute all middleware and routes
      await next();
    } catch (error) {
      // Log the error for debugging
      console.error('Error:', error.message);
      
      // Set HTTP status code (default to 500 if not specified)
      ctx.status = error.status || 500;
      
      // Send a consistent error response
      ctx.body = {
        message: error.message || 'Internal Server Error',
        status: ctx.status
      };
    }
  };
};

/********************************************************************
 EXPORT MIDDLEWARE FUNCTIONS
 
 Export all middleware so they can be imported and used in app.js
 or other files
********************************************************************/

module.exports = {
  loggingMiddleware,
  bodyParserMiddleware,
  errorHandlingMiddleware
};

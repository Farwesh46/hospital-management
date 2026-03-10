/********************************************************************
 MIDDLEWARE FUNCTIONS - ORGANIZED AND REUSABLE
 These middleware functions improve logging, parsing and error handling
********************************************************************/

const bodyParser = require('koa-bodyparser');

/********************************************************************
 1️⃣ LOGGING MIDDLEWARE

 Logs:
 - HTTP Method
 - Request URL
 - Response Status
 - Response Time

 Example Output:
 [GET] /doctors - 200 - 15ms
********************************************************************/
const loggingMiddleware = () => {
  return async (ctx, next) => {

    const start = Date.now(); // record request start time

    await next(); // pass control to next middleware

    const ms = Date.now() - start; // calculate duration

    console.log(
      `[${ctx.method}] ${ctx.url} - ${ctx.status} - ${ms}ms`
    );
  };
};


/********************************************************************
 2️⃣ BODY PARSER MIDDLEWARE

 Converts JSON request body into usable object

 Example request body:
 {
   "name": "Dr Smith",
   "specialization": "Cardiology"
 }

 Access inside routes using:
 ctx.request.body
********************************************************************/
const bodyParserMiddleware = () => {
  return bodyParser();
};


/********************************************************************
 3️⃣ ERROR HANDLING MIDDLEWARE

 Catches all errors in the application

 Prevents server crashes and returns proper API response

 Example Response:
 {
   "message": "Doctor not found",
   "status": 404
 }
********************************************************************/
const errorHandlingMiddleware = () => {
  return async (ctx, next) => {
    try {

      await next(); // execute next middleware

    } catch (error) {

      console.error("Server Error:", error);

      ctx.status = error.status || 500;

      ctx.body = {
        message: error.message || "Internal Server Error",
        status: ctx.status
      };

      // emit error event for koa
      ctx.app.emit('error', error, ctx);
    }
  };
};


/********************************************************************
 EXPORT ALL MIDDLEWARE
********************************************************************/
module.exports = {
  loggingMiddleware,
  bodyParserMiddleware,
  errorHandlingMiddleware
};
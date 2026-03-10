/********************************************************************
 SIMPLE KOA + SWAGGER + SEQUELIZE APP
 Entity: Doctor
 Fields: id (auto), name, specialization
********************************************************************/

const Koa = require('koa');
const Router = require('@koa/router');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-koa');

// Import database models and sequelize instance
const db = require('./models');
const { Doctor } = db;
const {
  loggingMiddleware,
  bodyParserMiddleware,
  errorHandlingMiddleware
} = require('./middleware');

const app = new Koa();
const router = new Router();

/********************************************************************
 APPLY MIDDLEWARE
 All middleware functions are imported from middleware.js
 They are applied in order:
 1. Error Handling - wraps everything in try-catch
 2. Logging - logs all requests
 3. Body Parser - parses JSON request bodies
********************************************************************/

// Apply Error Handling Middleware first (outermost)
app.use(errorHandlingMiddleware());

// Apply Logging Middleware
app.use(loggingMiddleware());

// Apply Body Parser Middleware
app.use(bodyParserMiddleware());

/********************************************************************
 SWAGGER CONFIGURATION
********************************************************************/

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Doctor Management API',
      version: '1.0.0',
      description: 'CRUD API using Koa + Sequelize'
    }
  },
  apis: ['./app.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use(swaggerUi.serve);
app.use(swaggerUi.setup(swaggerSpec));

/********************************************************************
 BASIC API ENDPOINTS
********************************************************************/

/**
 * @swagger
 * /:
 *   get:
 *     summary: Welcome endpoint - Health check
 *     responses:
 *       200:
 *         description: API is running
 */
router.get('/', async (ctx) => {
  ctx.body = {
    message: 'Welcome to Hospital API!',
    status: 'API is running',
    version: '1.0.0'
  };
});

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     responses:
 *       200:
 *         description: Server is healthy
 */
router.get('/health', async (ctx) => {
  ctx.body = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  };
});

/********************************************************************
 SWAGGER SCHEMA
********************************************************************/

/**
 * @swagger
 * components:
 *   schemas:
 *     Doctor:
 *       type: object
 *       required:
 *         - name
 *         - specialization
 *       properties:
 *         id:
 *           type: string
 *           example: uuid-generated
 *         name:
 *           type: string
 *           example: Dr. John
 *         specialization:
 *           type: string
 *           example: Cardiology
 */

/********************************************************************
 GET ALL DOCTORS
********************************************************************/

/**
 * @swagger
 * /doctors:
 *   get:
 *     summary: Get all doctors
 *     responses:
 *       200:
 *         description: List of doctors
 */
router.get('/doctors', async (ctx) => {
  const doctors = await Doctor.findAll();
  ctx.body = {
    message: 'Doctors retrieved successfully',
    count: doctors.length,
    data: doctors
  };
});

/********************************************************************
 CREATE DOCTOR
********************************************************************/

/**
 * @swagger
 * /doctors:
 *   post:
 *     summary: Create a doctor
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Doctor'
 *     responses:
 *       200:
 *         description: Doctor created successfully
 */
router.post('/doctors', async (ctx) => {
  const { name, specialization } = ctx.request.body;

  // Simple validation middleware
  if (!name || !specialization) {
    ctx.status = 400;
    ctx.body = {
      message: 'Name and specialization are required',
      status: 400
    };
    return;
  }

  const doctor = await Doctor.create({
    name,
    specialization
  });

  ctx.status = 201;
  ctx.body = {
    message: 'Doctor created successfully',
    data: doctor
  };
});

/********************************************************************
 UPDATE DOCTOR
********************************************************************/

/**
 * @swagger
 * /doctors/{id}:
 *   put:
 *     summary: Update doctor
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               specialization:
 *                 type: string
 *     responses:
 *       200:
 *         description: Doctor updated successfully
 */
router.put('/doctors/:id', async (ctx) => {
  const { id } = ctx.params;
  const { name, specialization } = ctx.request.body;

  // Simple validation
  if (!name && !specialization) {
    ctx.status = 400;
    ctx.body = {
      message: 'At least one field (name or specialization) is required',
      status: 400
    };
    return;
  }

  const doctor = await Doctor.findByPk(id);

  if (!doctor) {
    ctx.status = 404;
    ctx.body = {
      message: 'Doctor not found',
      status: 404
    };
    return;
  }

  await doctor.update({
    name: name || doctor.name,
    specialization: specialization || doctor.specialization
  });

  ctx.body = {
    message: 'Doctor updated successfully',
    data: doctor
  };
});

/********************************************************************
 DELETE DOCTOR
********************************************************************/

/**
 * @swagger
 * /doctors/{id}:
 *   delete:
 *     summary: Delete doctor
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doctor deleted successfully
 */
router.delete('/doctors/:id', async (ctx) => {
  const { id } = ctx.params;

  const doctor = await Doctor.findByPk(id);

  if (!doctor) {
    ctx.status = 404;
    ctx.body = {
      message: 'Doctor not found',
      status: 404
    };
    return;
  }

  await doctor.destroy();

  ctx.status = 200;
  ctx.body = {
    message: 'Doctor deleted successfully',
    status: 200,
    data: { id }
  };
});

/********************************************************************
 REGISTER ROUTES
********************************************************************/

app.use(router.routes()).use(router.allowedMethods());

/********************************************************************
 START SERVER WITH DATABASE INITIALIZATION
 This ensures the database is synced before the server starts
********************************************************************/

const PORT = process.env.PORT || 3000;

// Initialize database and start server
const startServer = async () => {
  try {
    // Test database connection
    await db.sequelize.authenticate();
    console.log('✅ Database connection established successfully!');

    // Sync database (create tables if they don't exist)
    await db.sequelize.sync({ alter: true });
    console.log('✅ Database tables synchronized!');

    // Start the Koa server after database is ready
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════╗
║  🚀 Hospital API Server Running        ║
║  Port: ${PORT}                             ║
║  URL: http://localhost:${PORT}            ║
║  Docs: http://localhost:${PORT}/api-docs   ║
╚════════════════════════════════════════╝

📝 You can now test endpoints in Swagger UI!
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();
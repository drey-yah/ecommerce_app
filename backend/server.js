const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');
require('dotenv').config({path:__dirname + '/../.env'});

//Initialize Express app
const app = express();

//Swagger API documentation setup
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'JS E-commerce API',
            version: '1.0.0',
            description: 'REST API documentation for the JS E-commerce application'
        },
        servers: [{url: `http://localhost:5000}`}],
        components: {
            securitySchemes: {
                cookieAuth: {type: 'apiKey', in: 'cookie', name: 'token'}  
            }
        },

    },
    apis: ['./routes/*.js'], //Scan routes for JSDoc annotations
};
const swaggerSpecs = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

//Middleware
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
})); //Allow CORS from React frontend
app.use(express.json()); //Parse incoming JSON requests
app.use(express.urlencoded({ extended: true })); //Parse URL-encoded data
app.use(cookieParser()); //Parse cookies

//Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//Basic health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'API is healthy' }); //Success
});

//Routes 
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middleware/errorHandler');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

//Centralized Error Handler
app.use(errorHandler);

//Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

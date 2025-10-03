import express from 'express';
import weatherRouter from './routers/weatherRouter.js';
import imagesRouter from './routers/imagesRouter.js';

const app = express();

app.use("/v1/weather", weatherRouter);
app.use("/v1/service", imagesRouter);

app.use((req, res) => {
    res.status(404).json({
        code: 404,
        message: "Undefined method. Please use /v1/weather endpoint. Abort!",
    });
});

app.listen(4000, () => {
    console.log('Server is running on port 4000');
});
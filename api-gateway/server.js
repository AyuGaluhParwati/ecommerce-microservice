const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 API GATEWAY RUNNING ON PORT ${PORT}`);
    console.log(`=============================================`);
});
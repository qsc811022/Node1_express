const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send(`<h1>歡迎來到Express應用程式</h1>
        <p>使用CommonJS語法</p>
        <p>目前的時間 : ${new Date().toLocaleDateString('zh-TW')}</p>
    `);
});


app.get('/about', (req, res) => {
    res.send('<h1>關於我們</h1><p>這裡是使用Express和CommonJS的範例</p>');
});

app.get('/api/info', (req, res) => {
    res.json({
        name: 'Express',
        version: '4.18.2',
        description: 'Express is a minimal and flexible Node.js web application framework.',
        timestamp: new Date().toISOString()
    });
});
//app.use(express.static('public'));
app.use(express.static(path.join(__dirname, 'public')));

// 404 處理
app.use((req, res) => {
    res.status(404).send('<h1>404 Not Found</h1>');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

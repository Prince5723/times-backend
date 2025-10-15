const http = require('http');
const { fetchTimeHTML, extractStories, extractImages } = require('./time-scraper');

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);


    const headers = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
    };

    if (url.pathname === '/' && req.method === 'GET') {
        // Health check endpoint
        const healthStatus = {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            version: '1.0.0',
            endpoints: [
                'GET /getTimeStories - Get top 6 article titles and links',
                'GET /getImages - Get first 3 article images'
            ]
        };

        res.writeHead(200, headers);
        res.end(JSON.stringify(healthStatus, null, 2));
    }
    else if (url.pathname === '/getTimeStories' && req.method === 'GET') {
        try {
            const html = await fetchTimeHTML();
            const stories = extractStories(html);

            res.writeHead(200, headers);
            res.end(JSON.stringify(stories, null, 2));

        } catch (error) {
            console.error('Error fetching stories:', error.message);
            res.writeHead(500, headers);
            res.end(JSON.stringify({
                error: 'Failed to fetch stories',
                message: error.message
            }, null, 2));
        }
    }
    else if (url.pathname === '/getImages' && req.method === 'GET') {
        try {
            const html = await fetchTimeHTML();
            const images = extractImages(html);

            res.writeHead(200, headers);
            res.end(JSON.stringify(images, null, 2));

        } catch (error) {
            console.error('Error fetching images:', error.message);
            res.writeHead(500, headers);
            res.end(JSON.stringify({
                error: 'Failed to fetch images',
                message: error.message
            }, null, 2));
        }
    }
    else {
        res.writeHead(404, headers);
        res.end(JSON.stringify({
            error: 'Not found',
            endpoints: [
                'GET / - Health check endpoint',
                'GET /getTimeStories - Get top 6 article titles and links',
                'GET /getImages - Get first 3 article images'
            ]
        }, null, 2));
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Endpoints:`);
    console.log(`  - http://localhost:${PORT}/ (Health check)`);
    console.log(`  - http://localhost:${PORT}/getTimeStories`);
    console.log(`  - http://localhost:${PORT}/getImages`);
});
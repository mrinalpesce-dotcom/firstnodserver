const { requestHandlersum } = require('./sum');
const requestHandler = (req, res) => {
    console.log(req.url, req.method);
    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
        res.write(`
            <html>
                <head><title>Calculator App</title></head>
                <body>
                    <h1>Welcome to Calculator</h1>
                    <a href="/calculator">Go to calculator</a>
                </body>
            </html>
        `);
        return res.end();
    }

    if (req.url.toLowerCase() === '/calculator') {
        res.write(`
            <html>
                <head><title>Calculator</title></head>
                <body>
                    <h1>Here is the calculator</h1>
                    <form action="/calculator-result" method="POST">
                        <input type="text" placeholder="First Number" name="first">
                        <input type="text" placeholder="Second Number" name="second">
                        <input type="submit" value="Sum">
                    </form>
                </body>
            </html>
        `);
        return res.end();
    }

    if (req.url.toLowerCase() === '/calculator-result' && req.method === 'POST') {
        return requestHandlersum(req, res);
    }

    res.statusCode = 404;
    res.write(`
        <html>
            <head><title>Calculator App</title></head>
            <body>
                <h1>Error 404: Page does not exist</h1>
                <a href="/">Go to Home</a>
            </body>
        </html>
    `);
    return res.end();
};

exports.requestHandler = requestHandler;

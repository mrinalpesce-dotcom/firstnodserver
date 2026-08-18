const requestHandlersum = (req, res) => {
    console.log('In request sum:', req.url);
    const body = [];

    req.on('data', (chunk) => body.push(chunk));

    req.on('end', () => {
        const bodyString = Buffer.concat(body).toString();
        const params = new URLSearchParams(bodyString);
        const bodyObject = Object.fromEntries(params);
        const result = Number(bodyObject.first) + Number(bodyObject.second);

        console.log(result);
        res.write(`<h1>The sum is ${result}</h1><a href="/calculator">Back to calculator</a>`);
        return res.end();
    });
};

exports.requestHandlersum = requestHandlersum;

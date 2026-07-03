import http from 'node:http';
import { getDataFromDB } from './db.js';
import { filterData } from './util.js';
import { getDataByParams } from './getDataByParams.js';

const PORT = 8000; 
/*
Challenge:

  1. Update filteredData so it holds only the objects the client wants 
     based on query params. If the client doesn’t use any query params, 
     serve all of the data.
     The query params we are accepting are:
     'country', 'continent', and 'is_open_to_public'.

     Keep our code tidy by doing the the filtering in a util function.
*/

const sever = http.createServer(async (req, res) => {
    const data = await getDataFromDB();

    const urlObj = new URL(req.url, `http://${req.headers.host}`)

    const queryObj = Object.fromEntries(urlObj.searchParams)

    console.log(queryObj)

    if (urlObj.pathname === "/api" && req.method === 'GET') {
        let filteredData = getDataByParams(data, queryObj)

        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        res.end(JSON.stringify(filteredData));
    }
    
    else if(req.url.startsWith("/api/continent/") && req.method === 'GET'){

        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        const continent = req.url.split('/')[3];
        const filteredData = filterData(data, "continent", continent)
        res.end(JSON.stringify(filteredData));    
    }
    else if(req.url.startsWith("/api/country/") && req.method === 'GET'){

        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        const country = req.url.split('/')[3];
        const filteredData = filterData(data, "country", country)
        res.end(JSON.stringify(filteredData));    
    }
    else{
        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "not found", message: "The requested route does not exist" }));
    }
});

sever.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
import http from 'node:http';
import { getDataFromDB } from './db.js';
import { filterData } from './utils/getFilteredData.js';
import { getDataByParams } from './utils/getDataByParams.js';
import { response } from './utils/getResponse.js';

const PORT = 8000; 

const sever = http.createServer(async (req, res) => {
    const data = await getDataFromDB();

    const urlObj = new URL(req.url, `http://${req.headers.host}`)

    const queryObj = Object.fromEntries(urlObj.searchParams)


    if (urlObj.pathname === "/api" && req.method === 'GET') {
        let filteredData = getDataByParams(data, queryObj)

        response(res, 200, filteredData);
    }
    
    else if(req.url.startsWith("/api/continent/") && req.method === 'GET'){

        const continent = req.url.split('/')[3];
        const filteredData = filterData(data, "continent", continent)
        response(res, 200, filteredData);    
    }
    else if(req.url.startsWith("/api/country/") && req.method === 'GET'){

        
        const country = req.url.split('/')[3];
        const filteredData = filterData(data, "country", country)
        response(res, 200, filteredData);    
    }
    else{
        response(res, 404, { error: "not found", message: "The requested route does not exist" });
    }
});

sever.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
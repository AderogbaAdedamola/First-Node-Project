
export const response = (res, status, filteredData) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-cross-policy', '*')
    res.setHeader('Access-cross-method', 'GET')
    res.statusCode = status;
    res.end(JSON.stringify(filteredData))
}
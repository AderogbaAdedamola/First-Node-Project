

export const filterData = (data, type, filterParameter) =>{
    return data.filter(item => item?.[type]?.toLowerCase() === filterParameter?.toLowerCase());
}
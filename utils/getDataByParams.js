import { filterData } from './getFilteredData.js'
export function getDataByParams(data, objParams){
    const {country, continent, is_open_to_public} = objParams
    if(is_open_to_public){
        data = filterData(data, "is_open_to_public", JSON.parse(objParams.is_open_to_public))
    }

    if(country){
        data = filterData(data, "country", objParams.country)
    }

    if(continent){
        data = filterData(data, "continent", objParams.continent)
    }
    return data
}
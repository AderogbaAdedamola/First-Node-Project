import { filterData } from './util.js'
export function getDataByParams(data, objParams){
    if(objParams?.country){
        return filterData(data, "country", objParams.country)
    }
    else if(objParams?.continent){
        return filterData(data, "continent", objParams.continent)
    }
    else return data
}
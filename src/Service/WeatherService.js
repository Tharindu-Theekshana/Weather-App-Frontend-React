import api from "./Api";

export const getWeather = async (cityId) => {
    try{
        const response = await api.get(`/weather/getWeather/${cityId}`);
        return response.data;

    }catch(e){
        console.error("error in getting weather: ",e);
        throw e;
    };
};
import api from "./Api";

export const getCities = async () => {
    try{
        const response = await api.get("/city/getCities");
        return response.data;

    }catch(e){
        console.error("cant get cities : ",e);
        throw e;
    }
};
import axios, { Axios } from "axios"

const axiosClient=axios.create({
    // baseURL:'http://192.168.29.189:1337/api',
    baseURL:'https://strapi-jx28.onrender.com/api',
    headers:{
        'Authorization':'Bearer '+process.env.EXPO_PUBLIC_STRAPI_API_KEY
    }
})

const GetUserInfo=(email)=>axiosClient.get('user-lists?filters[UserEmail][$eq]='+email)

const CreateNewUser=(data)=>axiosClient.post('/user-lists',{data:data})

const GetFeaturedCategoryList=()=>axiosClient.get('/ai-models?filters[isFeatured][$eq]=true&populate=*')

const GetAiModels=(type)=>axiosClient.get('/ai-models?filters['+type+'][$eq]=true')

const AIGenerateImage=(data)=>axiosClient.post('http://192.168.29.189:8082/aimodel',data);

const UpdateUserCredits=(documentId,data)=>axiosClient.put('/user-lists/'+documentId,{data:data});

const AddAiImageRecord=(data)=>axiosClient.post('/ai-generated-images',{data:data});

const GetAllAiImages=(pageSize)=>axiosClient.get('/ai-generated-images?pagination[start]='+(pageSize-6)+'&pagination[limit]='+pageSize);

export default{
    GetUserInfo,
    CreateNewUser,
    GetFeaturedCategoryList,
    GetAiModels,
    AIGenerateImage,
    UpdateUserCredits,
    AddAiImageRecord,
    GetAllAiImages
}
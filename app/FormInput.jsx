import { View, Text, TouchableOpacity, ActivityIndicator, ToastAndroid } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router'
import Colors from '../constants/Colors';
import TextInput_ from './../components/FormInput/TextInput_'
import ImageUploadComponent from '../components/FormInput/ImageUploadComponent';
import { Cloudinary } from '@cloudinary/url-gen';
import { upload } from 'cloudinary-react-native';
import GlobalApi from '../services/GlobalApi';
import { UserDetailContext } from './../context/UserDetailContext'

export default function FormInput() {
    const params = useLocalSearchParams();
    const navigation = useNavigation();
    const [aiModel, setAiModel] = useState();
    const [userInput, setUserInput] = useState();
    const [userImage, setUserImage] = useState();
    const [loading, setLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState();
    const router = useRouter();

    const { userDetail, setUserDetail } = useContext(UserDetailContext)

    useEffect(() => {
        console.log("Params:", params);
        setAiModel(params)
        navigation.setOptions({
            headerShown: true,
            headerTitle: params?.name
        })
    }, [])

    const OnGenerate = async () => {

        if (userDetail.credits <= 0) {
            ToastAndroid.show('You dont have enough credits', ToastAndroid.LONG);
            return;
        }

        setLoading(true);
        const data = {
            aiModelName: aiModel?.aiModelName,
            inputPrompt: userInput,
            defaultPrompt: aiModel?.defaultPrompt
        }
        try {
            const result = await GlobalApi.AIGenerateImage(data);
            const AIImage = result.data.result;
            console.log("Image", result.data.result);

            //to update user credits
            const updatedResult = await GlobalApi.UpdateUserCredits(userDetail?.documentId,
                { credits: Number(userDetail?.credits) - 1 });
            // console.log(updatedResult.data.data)
            setUserDetail(updatedResult?.data.data);

            UploadImageAndSave(AIImage);


        }
        catch (e) {
            setLoading(false);
        }

        setLoading(false);

        // if(aiModel?.userImageUpload=='false' || aiModel?.userImageUpload==false)
        // {
        //     TextToImage();
        // }
        // else{
        //     ImageToAiImage();
        // }

    }

    // const TextToImage=async()=>{

    // }

    // const ImageToAiImage=async()=>{
    //     setLoading(true)
    //     //upload images to cloudinary
    //     const cld = new Cloudinary({
    //         cloud: {
    //           cloudName: 'dgudooc9m'
    //         },
    //         url: {
    //           secure: true
    //         }
    //       });

    //       const options = {
    //         upload_preset: 'user123',
    //         unsigned: true,
    //       }

    //         await upload(cld, {file: userImage , options: options, callback: async(error, response) => {
    //             //.. handle response
    //             console.log(response?.url)

    //             const data={
    //                 defaultPrompt:aiModel?.defaultPrompt,
    //                 userImageUrl:response?.url,
    //                 aiModelName:aiModel?.aiModelName
    //             }
    //             const result=await GlobalApi.AIGenerateImage(data);
    //             console.log("AI Image",result.data.result);
    //             const AIImage=result.data.result;
    //             router.push({
    //                 pathname: 'viewAiImage',
    //                 params: {
    //                     imageUrl: AIImage,
    //                     prompt: aiModel?.name
    //                 }
    //             })
    //             setLoading(false)
    //         }})

    // }

    const UploadImageAndSave = async (AIImage) => {
        //upload the image to cloudinary storage
        const cld = new Cloudinary({
            cloud: {
                cloudName: 'dgudooc9m'
            },
            url: {
                secure: true
            }
        });

        const options = {
            upload_preset: 'user123',
            unsigned: true,
        }

        await upload(cld, {
            file: AIImage, options: options, callback: async (error, response) => {
                //.. handle response
                console.log(response?.url)


                //save generated image url
                const SaveImageData = {
                    imageUrl: response?.url,
                    userEmail: userDetail?.UserEmail
                }
                const SaveImageResult = await GlobalApi.AddAiImageRecord(SaveImageData);
                console.log(SaveImageResult.data.data);
                router.push({
                    pathname: 'viewAiImage',
                    params: {
                        imageUrl: AIImage,
                        prompt: userInput
                    }
                })
            }
        })
    }

    return (
        <View style={{
            padding: 20,
            backgroundColor: Colors.WHITE,
            height: '100%'
        }}>
            <Text style={{
                fontSize: 20,
                fontWeight: 'bold'
            }}>{aiModel?.name}</Text>

            <View>
                {aiModel?.userImageUpload != "true" ?
                    <TextInput_ userInputValue={(value) => setUserInput(value)} /> :
                    <ImageUploadComponent uploadedImage={(value) => setUserImage(value)} />}

                <Text style={{
                    color: Colors.GRAY,
                    marginVertical: 5
                }}>Note: 1 Credit will use to generate AI Image</Text>

                <TouchableOpacity
                    onPress={() => OnGenerate()}
                    disabled={loading}
                    style={{
                        padding: 15,
                        backgroundColor: Colors.PRIMARY,
                        borderRadius: 15,
                        marginVertical: 15,
                        width: '100%',
                        marginVertical: 30
                    }}>
                    {loading ? <ActivityIndicator size={'large'}
                        color={'#fff'} /> : <Text style={{
                            textAlign: 'center',
                            color: Colors.WHITE,
                            fontSize: 20
                        }}>Generate</Text>}
                </TouchableOpacity>
            </View>

        </View>
    )
}
import Replicate from "replicate";

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_KEY
});

export async function POST(request) {

    const data = await request.json();
    
    try {

        const output = await replicate.run(data?.aiModelName, {
            input: {
                prompt: data?.inputPrompt + " " + data?.defaultPrompt
                // image: data?.userImageUrl,
                // scale:2
            }
        });
        console.log(output[0].url().href);
        return Response.json({ result: output[0].url().href });
    }
    catch (e) {
        return Response.json({ Error: e });
    }

}
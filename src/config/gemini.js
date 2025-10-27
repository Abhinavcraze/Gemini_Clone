//node --version (should be >=18)
//npm install @google/generative-ai (*****)

// const {
//     GoogleGenerativeAI,
//     HarmCategory,
//     HarmBlockThreshold,
// } = require("@google/generative-ai");

import {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
}  from "@google/generative-ai"

const MODEL_NAME = "gemini-2.5-flash";
const API_KEY = "AIzaSyAvP6uShdHxfjVcJpzkyu2KLi17QGgxPtA"; /*aistudio.google.com --> get API key */
// const API_KEY = Process.env.GEMINI_API_KEY;

async function runChat(prompt){
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({model : MODEL_NAME});

    const generationConfig = {
        temperature : 0.9,
        topK : 1,
        topP : 1,
        maxOutputTokens :2048,
    };

    const safetySettings = [
        {
            category : HarmCategory.HARM_CATEGORY_HARASSMENT,
            threshold : HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category : HarmCategory.HARM_CATEGORY_HATE_SPEECH,
            threshold : HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category : HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
            threshold : HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category : HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
            threshold : HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
    ];

    const chat = model.startChat({
        generationConfig,
        safetySettings,
        history:[],
    });

    // const result = await chat.sendMessage("YOUR_USER_INPUT");
    const result = await chat.sendMessage(prompt);
    const response = result.response;
    console.log(response.text());
    return response.text();   //to reflect in webpage
}
export default runChat;
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export async function getTutorReply(userText) {
//     const response = await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         messages: [
//         { role: "system", content: "You are a friendly AI tutor who explains clearly and encourages students." },
//         { role: "user", content: userText },
//         ],
//     });

//     return response.choices[0].message.content;
// }

export async function getTutorReply(userText) {
    const response = await fetch('https://api.aimlapi.com/v1/chat/completions', {
        method: 'POST',
        headers: {
        // insert your AIML API Key instead of <YOUR_AIMLAPI_KEY>
        'Authorization': 'Bearer e452059c53984a1f8caec9f7f2424322',
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
            { role: "system", content: "You are a friendly AI tutor who explains clearly and encourages students." },
            { role: "user", content: userText },
        ],
        }),
    });

    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
}

main();

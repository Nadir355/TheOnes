import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({
    id: "the-ones",
    name: "TheOnes",
    credenttials: {
        gemini: {
            apiKey: process.env.GEMINI_API_KEY,
        },
    },
});

import dotenv from "dotenv";

dotenv.config();

const run = async () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_key_here") {
    console.error("Error: GEMINI_API_KEY is not set correctly in server/.env");
    return;
  }

  console.log("Checking available models for your API key via direct REST call...");
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      console.error("\n❌ API ERROR:");
      console.error(`Status: ${data.error.status}`);
      console.error(`Message: ${data.error.message}`);
      if (data.error.message.includes("API key not valid")) {
         console.log("\n⚠️  ACTION REQUIRED: The key in your .env is invalid. Please get a fresh key from: https://aistudio.google.com/app/apikey");
      }
    } else {
      console.log("\n✅ MODELS FOUND:");
      console.log("-----------------------------------------");
      data.models.forEach(m => {
        console.log(m.name.replace("models/", ""));
      });
      console.log("-----------------------------------------");
      console.log("\nYour API key is valid! You can now use 'gemini-1.5-flash' in your service.");
    }
  } catch (error) {
    console.error("\n❌ NETWORK ERROR:");
    console.error(error.message);
  }
};

run();

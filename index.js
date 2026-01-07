require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async message => {
  if (message.author.bot) return;

  const content = message.content.toLowerCase();

  // Matches: hi, hello, hey, sup (as whole words only)
  const greetingRegex = /\b(hi|hello|hey|sup|yo|howdy)\b/;

  if (greetingRegex.test(content)) {
    await message.reply("Hello there fellow.");
    return;
  }

  if (content.trim() === "!ping") {
    message.reply("Pong!");
  }
});



client.login(process.env.TOKEN);
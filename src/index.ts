import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});


    app.event('member_joined_channel', async({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> WELCOME TO THIS ATELIER YOU CREATE YOUR SPELLS! JUST MAKE SURE YOU MAKE THEM SHINY!`)
        }
    });

app.message('Caw', async ({ message, say }) => {
 
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`<@${message.user}> CAW CAW! HERE! TAKE A COIN 🪙! ITS SHINY! CAW CAW 🐦‍⬛!`);
  }
});

app.command('/spell', async ({ command, ack, respond }) => {

  await ack();

  await respond(`WOW! YOU'VE SUMMONED MANY BIRDS PLUS A SPECIAL SOME SPECIES. 🦃🐔🐓🐥🐦🐧🕊️🦅🦆🦢🦉🦤🦩🦚🦜🐦‍⬛🪿🐦‍🔥 + 🦕🦖. ALL OF THEM ARE YOUR COMPANIONS FROM NOW ON! GOOD LUCK!`);
});

export default { fetch: receiver.fetch};
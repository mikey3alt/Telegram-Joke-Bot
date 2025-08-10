const TelegramBot = require('node-telegram-bot-api')
const dotenv = require('dotenv')
const axios = require('axios')

dotenv.config()
console.log(process.env.TELEGRAM_BOT_TOKEN)

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true })

// bot.on('message', msg => {
//   const chatId = msg.chat.id

//   bot.sendMessage(
//     chatId,
//     'Hii, Received your message. What would you like me to do?'
//   )
// })

bot.onText(/\/joke/, async (msg, match) => {
  const chatId = msg.chat.id
  try {
    const resp = await axios.get(
      'http://www.official-joke-api.appspot.com/random_joke'
    )
    bot.sendMessage(chatId, `${resp.data.setup} => ${resp.data.punchline}`)
  } catch (err) {
    bot.sendMessage(chatId, 'Sorry, I could not fetch a joke right now.')
  }
})

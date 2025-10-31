const positiveWords = ["happy", "good", "great", "calm", "relaxed", "awesome", "excited", "joyful", "pleased", "wonderful", "amazing", "fantastic", "delighted"]
const negativeWords = ["sad", "upset", "angry", "lonely", "anxious", "tired", "frustrated", "worried", "stressed", "down", "unhappy", "depressed", "overwhelmed"]
const distressWords = ["kill", "suicide", "die", "hurt", "worthless", "self-harm", "end it", "give up", "hopeless", "no point", "better off"]

export type Sentiment = "positive" | "negative" | "neutral" | "distress"

export function analyzeSentiment(message: string): Sentiment {
  const text = message.toLowerCase()
  
  // Check for distress first (highest priority)
  if (distressWords.some(w => text.includes(w))) {
    return "distress"
  }
  
  // Check for negative words
  if (negativeWords.some(w => text.includes(w))) {
    return "negative"
  }
  
  // Check for positive words
  if (positiveWords.some(w => text.includes(w))) {
    return "positive"
  }
  
  return "neutral"
}

export function generateBotResponse(message: string): string {
  const mood = analyzeSentiment(message)
  
  switch (mood) {
    case "positive":
      return "I'm really glad to hear that! Keep it up 🌟 Remember to celebrate the small victories — you're doing great!"
    case "negative":
      return "I'm sorry you're feeling that way. It's okay to take things slow — you're doing your best 💛 Remember, difficult feelings are temporary, and you have the strength to get through this."
    case "distress":
      return "It sounds like you're in deep pain right now. You're not alone — please reach out to someone you trust or call your local helpline. You matter, and there are people who want to help ❤️\n\nIf you're in immediate danger, please call emergency services right away."
    default:
      return "I'm here with you. Tell me more — what's been on your mind? 💙"
  }
}


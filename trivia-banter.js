// What your character says after each answer. Add, cut or rewrite lines freely.
// A line is not repeated until its whole list has been used.
window.AbTriviaBanter = {
  right: [
    'Correct. I’ll act surprised later.',
    'Look at you, using your whole brain at once.',
    'Right! Even a broken clock gets its moment.',
    'Correct. Please don’t put this on LinkedIn.',
    'Wow. Did you guess, or do you not get out much?',
    'Yes! Your one useless fact finally paid rent.',
    'Right answer. Suspiciously right answer.',
    'Correct. Somewhere, a teacher you ignored is smiling.',
    'Nailed it. I had a whole insult ready, too.',
    'Right. Your parents can stop asking what you do all day.',
    'Correct! Let’s all pretend you knew that.',
    'Well, well. The lights are on and somebody’s home.',
    'Yes. I’ve cancelled the search party for your brain.',
    'Correct. Try to look humble about it.',
    'Right! That’s going straight to your head, isn’t it?',
    'Good answer. Who’s whispering to you?'
  ],
  wrong: [
    'Bold choice. Wrong, but bold.',
    'So close. And by close, I mean not at all.',
    'Incorrect, but I admire the confidence.',
    'That answer has been forwarded to our comedy team.',
    'Have you tried turning your brain off and on again?',
    'Wrong. But you clicked it beautifully.',
    'Interesting theory. Reality disagrees.',
    'I’ve seen loading screens with better ideas.',
    'No. But thank you for your service.',
    'Somewhere, a search engine just sighed.',
    'Wrong. Let’s tell people your finger slipped.',
    'That was certainly one of the options.',
    'Nope. I’m not angry, just buffering.',
    'A random number generator would like a word.',
    'Wrong, with the energy of someone who skips the manual.',
    'Ah, the “I’ll just press something” method.'
  ],
  timeout: [
    'Take your time. Oh wait, you did.',
    'Dial-up was faster than this.',
    'Connection timed out. So did you.',
    'Were you reading the terms and conditions?',
    'I’ve seen software updates finish sooner.',
    'Silence. A brave strategy.'
  ],
  streak: [
    'A streak! Who are you, and what have you done with the other player?',
    'Still right? Fine. I’m starting to respect you. Slightly.',
    'On fire. Please don’t touch the server.',
    'Okay, show-off. The rest of us are trying to feel smart too.'
  ],
  lastLife: [
    'One life left. No pressure. Well, some pressure.',
    'Last life. Now would be a great time to know things.',
    'One heart left. Have you considered being right?',
    'Final life. I’ve started drafting your error message.'
  ],
  out: [
    'Fatal error: player ran out of brain cells.',
    'Game over. Have you considered a nice hobby, like staring at walls?',
    'You have crashed. Would you like to send a report to your ego?',
    'And that’s a blue screen. Thanks for playing.'
  ],
  win: [
    'A Transformer! Attention really was all you needed.',
    'You won. I’ve run out of sarcasm. Please hold.',
    'Fully evolved. Remember us when you’re hallucinating facts.',
    'Transformer unlocked. Now go and be insufferable at parties.'
  ],
  genres: {
    machines: {right:['Correct. Were you there when they built it?','Right! You have the knowledge of a very old mainframe.'],wrong:['Even the punched cards are embarrassed.','That machine had 5 MB of storage and still remembers more than you.']},
    code: {right:['Compiled on the first try. Deeply suspicious.','Correct. No Stack Overflow tab open? Sure.'],wrong:['Syntax error: line 1, your answer.','It works on your machine, I suppose.']},
    network: {right:['200 OK. Don’t get used to it.','Correct. Packet received, ego inflated.'],wrong:['404: knowledge not found.','Your answer got lost somewhere between two routers.']},
    ai: {right:['Correct. Are you sure you’re not a chatbot?','Right! Your training data is better than it looks.'],wrong:['That’s what we call a hallucination.','Confident and wrong. You’d make a great language model.']},
    games: {right:['Achievement unlocked: misspent youth.','Correct. All those “study breaks” were worth it.'],wrong:['Not even a cheat code can save that one.','You have died of not knowing things.']},
    bugs: {right:['Correct. I’m changing my password, just in case.','Right! Bug squashed. Do the rest of my backlog?'],wrong:['That’s not a bug. That’s just your answer.','Let me guess, your password is “password”.']},
    names: {right:['Correct. And yet you forget people’s names at parties.','Right! A truly unemployable skill. I love it.'],wrong:['I’d name a bug after you, but you’d get it wrong.','That origin story is pure fan fiction.']},
    india: {right:['Correct! Sharma ji’s kid is officially worried.','Right! Tell the family WhatsApp group immediately.'],wrong:['Sharma ji’s kid would have known that.','Payment failed. So did you.']},
    helpdesk: {right:['Ticket resolved. Please rate my surprise out of five.','Correct. You’ll now be fixing every relative’s printer.'],wrong:['PEBKAC confirmed.','Ticket closed. Reason: user.']},
    emoji: {right:['Fluent in tiny pictures. Your ancestors carved caves for this.','Correct 👏 Sarcastic claps, but claps.'],wrong:['🤦 Want to decode that one?','Two pictures. There were only two pictures.']},
    myths: {right:['Correct. Either wisdom or a coin toss. I’m not judging.','Right! You’re banned from forwarding rumours now.'],wrong:['A 50% chance, and you found the other 50%.','A coin would have done that for free.']},
    time: {right:['Correct. Nice try blending in, time traveller.','Right! So you did listen in history class.'],wrong:['Your time machine needs recalibrating.','Wrong era. Please return the DeLorean.']}
  }
};

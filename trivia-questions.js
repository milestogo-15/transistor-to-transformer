// Trivia questions. Each one is:
//   [source, question, [options, correct one first], explanation]
// source is a dossier id from catalog.js, or "w:Article_name" for a Wikipedia article.
// Use ['True','False'] or ['False','True'] for true-or-false questions (correct one first).
window.AbTrivia = [
  {id:'machines',icon:'🖲️',name:'Old machines',tagline:'Gears, relays and valves',reddit:'vintagecomputing',questions:[
    ['pascaline','What could Blaise Pascal’s 1642 calculator do by itself?',['Carry a digit to the next column','Print its answer on paper','Follow a stored program','Find square roots'],'Interlocking gears passed the carry along, so adding 1 to 999 rolled the wheels over.'],
    ['hollerith-tabulator','Which big job did Herman Hollerith’s punched-card machine do in 1890?',['Counting the US census','Breaking military codes','Routing telephone calls','Predicting tides'],'Electrical contacts read holes in the cards, then counted the census records.'],
    ['z3','Konrad Zuse’s Z3 ran in Berlin in 1941. What did it compute with?',['Electromechanical relays','Transistors','Integrated circuits','Steam-driven gears'],'It was automatic, programmable and binary, all with clicking relays.'],
    ['colossus','What was Colossus built to do at Bletchley Park?',['Help break encrypted messages','Design aircraft wings','Forecast the weather','Manage payroll'],'Tommy Flowers and his team built it with electronic valves for one codebreaking job.'],
    ['the-transistor','What was the first transistor made with, at Bell Labs in 1947?',['Germanium','Silicon','Copper','Graphene'],'Bardeen and Brattain’s device used germanium. Silicon took over later.'],
    ['ibm-ramac','IBM’s room-sized disk unit from 1956 stored about how much?',['5 million characters','5 thousand characters','5 billion characters','500 million characters'],'That is roughly one phone photo, in a machine the size of a room.'],
    ['intel-4004','The Intel 4004 began as a chip for which product?',['A calculator','A game console','A digital watch','A missile'],'Busicom wanted calculator chips. The project produced a programmable CPU on one chip.'],
    ['ibm-system-360','What was the big idea behind IBM’s System/360 in 1964?',['Different models could run the same software','It fitted on a desk','It had a colour screen','It needed no electricity'],'Customers could move up to a bigger machine without rewriting everything.'],
    ['edsac','How did researchers feed programs into EDSAC in 1949?',['On punched tape','On floppy disks','With a mouse','By voice'],'Maurice Wilkes and his Cambridge team ran it as a service for researchers.'],
    ['ibm-pc','Why was the 1981 IBM PC so easy for rivals to copy?',['It used off-the-shelf parts','IBM gave it away free','It had no software','Its design was leaked'],'Standard parts and a documented design led to a wave of compatible machines.']
  ]},
  {id:'code',icon:'⌨️',name:'Code & software',tagline:'Languages and the people behind them',reddit:'computerscience',questions:[
    ['sql','What was SQL first called?',['SEQUEL','QUEL','ASK','TABLETALK'],'It was named at IBM in the 1970s. QUEL was the rival language used by Ingres.'],
    ['git','Who started both Linux and Git?',['Linus Torvalds','Ken Thompson','Richard Stallman','Guido van Rossum'],'The first Linux kernel arrived in 1991 and Git followed in 2005.'],
    ['basic','Which college created BASIC so beginners could write programs?',['Dartmouth','Stanford','Cambridge','Harvard'],'John Kemeny and Thomas Kurtz got it running in 1964.'],
    ['rust','Which language uses ownership and borrowing to catch memory errors early?',['Rust','C','PHP','Ruby'],'The compiler checks who owns each piece of memory before the program runs.'],
    ['visicalc','VisiCalc, the 1979 spreadsheet, first sold for which computer?',['Apple II','IBM PC','Macintosh','Commodore 64'],'The other three did not exist yet.'],
    ['fortran','What was FORTRAN designed to make easier?',['Scientific formulas','Business letters','Video games','Web pages'],'The name comes from “formula translation”.'],
    ['c','Which operating system was rewritten in C, making it easier to move between machines?',['Unix','MS-DOS','Windows','iOS'],'Dennis Ritchie created C at Bell Labs, where Unix was born.'],
    ['javascript','Roughly how long did Brendan Eich take to write the first version of JavaScript?',['10 days','10 months','3 years','One afternoon'],'Netscape was in a hurry in 1995, and the web has lived with the result ever since.'],
    ['sqlite','What makes SQLite different from most databases?',['It needs no separate server','It stores only numbers','It works only online','It cannot run SQL'],'The whole engine sits inside the app that uses it.'],
    ['typescript','What does TypeScript add to JavaScript?',['Types checked before the code runs','A built-in database','Faster Wi-Fi','Its own web browser'],'The types disappear afterwards, and ordinary JavaScript is what runs.']
  ]},
  {id:'network',icon:'🌐',name:'Internet & web',tagline:'How everything got connected',reddit:'sysadmin',questions:[
    ['worldwideweb-browser','The first web browser was called WorldWideWeb. What was it renamed?',['Nexus','Mosaic','Navigator','Mozilla'],'The new name stopped people mixing up the program with the Web itself.'],
    ['dns','What does DNS do when you type a web address?',['Finds the network address for a name','Encrypts the page','Compresses the images','Blocks unsafe sites'],'Think of it as the internet’s contacts list.'],
    ['tcp-ip','In which year did ARPANET switch to TCP/IP?',['1983','1969','1991','1975'],'IP moves packets between networks. TCP turns them into a reliable stream.'],
    ['tls','TLS replaced which older security protocol?',['SSL','HTML','FTP','USB'],'TLS arrived in 1999, but many people still say “SSL certificate”.'],
    ['http-3','HTTP/3 runs on top of which protocol?',['QUIC','TCP','FTP','SMTP'],'With QUIC, one lost packet need not hold up everything else.'],
    ['arpanet','The first ARPANET message went from UCLA to where?',['SRI','MIT','CERN','Bell Labs'],'It travelled between two Californian sites on 29 October 1969.'],
    ['websocket','Why would a chat app use WebSocket?',['It keeps a two-way connection open','It stores messages offline','It translates messages','It hides your address'],'Either side can send at any time, with no need to keep asking for updates.'],
    ['css','What does the C in CSS stand for?',['Cascading','Coded','Colour','Central'],'Styles cascade: several rules can apply, and the browser works out which one wins.'],
    ['the-first-website','Where did the first website live?',['CERN, near Geneva','NASA, in Houston','Microsoft, near Seattle','MIT, near Boston'],'Tim Berners-Lee built the Web to help physicists share documents.'],
    ['oauth-2-0','“Let this app see your calendar?” Which standard is usually behind that screen?',['OAuth','CSS','DNS','Ethernet'],'It gives an app limited access without handing over your password.']
  ]},
  {id:'ai',icon:'🤖',name:'AI',tagline:'From ELIZA to GPT',reddit:'MachineLearning',questions:[
    ['transformer','Which task did the original 2017 Transformer paper focus on?',['Machine translation','Image generation','Playing chess','Speech recognition'],'Chatbots came later. The paper reported results on translating between languages.'],
    ['eliza','ELIZA’s famous 1966 script imitated which kind of person?',['A psychotherapist','A travel agent','A chess coach','A librarian'],'It turned your sentence into a question. You can try a version in the Lab.'],
    ['alexnet','In 2012, AlexNet cut errors sharply on which benchmark?',['ImageNet','MNIST','The Turing test','SQuAD'],'It showed what a deep network, lots of data and GPUs could do together.'],
    ['bert','How did BERT learn from text?',['By predicting hidden words','By copying human ratings','By playing against itself','By reading images'],'It was fill-in-the-blanks at enormous scale.'],
    ['lora','What does LoRA do to the original model while fine-tuning?',['Keeps its weights frozen','Deletes half its layers','Retrains every weight','Translates it to C'],'It trains small add-on updates instead, so there is far less to tune.'],
    ['retrieval-augmented-generation','What does the “R” in RAG add to a language model?',['It looks up relevant records first','It repeats the question','It ranks other models','It makes the model smaller'],'Retrieval turns it into an open-book exam.'],
    ['gpt-3','What does the P in GPT stand for?',['Pre-trained','Python','Predictive','Parallel'],'Generative Pre-trained Transformer. Your ladder ends on that last word.'],
    ['w:Deep_Blue_(chess_computer)','Which chess champion lost a match to IBM’s Deep Blue in 1997?',['Garry Kasparov','Magnus Carlsen','Bobby Fischer','Viswanathan Anand'],'Kasparov had won their first match a year earlier.'],
    ['w:AlphaGo','DeepMind’s AlphaGo beat Lee Sedol at which game in 2016?',['Go','Chess','Poker','StarCraft'],'Go has far more possible positions than chess, so brute force was never going to work.'],
    ['whisper','What is OpenAI’s Whisper model for?',['Turning speech into text','Making images','Writing code','Searching the web'],'It transcribes many languages, and its code and models were released publicly.']
  ]},
  {id:'games',icon:'🕹️',name:'Video games',tagline:'Arcades, cartridges and cheat codes',reddit:'retrogaming',questions:[
    ['w:Pac-Man','What was Pac-Man first called in Japan?',['Puck Man','Pizza Man','Maze Man','Ghost Eater'],'It was changed abroad, partly over fears that vandals would alter the P on the cabinets.'],
    ['w:Tetris','In which city did Alexey Pajitnov create Tetris?',['Moscow','Tokyo','London','Helsinki'],'He was working at a Soviet research centre in the 1980s.'],
    ['w:Konami_Code','How does the Konami Code begin?',['Up, up, down, down','Left, left, right, right','A, B, A, B','Start, select, start'],'In Contra, it gave players 30 lives.'],
    ['w:Mario','In which game did Mario first appear?',['Donkey Kong','Super Mario Bros.','Pong','Duck Hunt'],'In the 1981 arcade game he was simply called Jumpman.'],
    ['doom','How did players first get their hands on Doom in 1993?',['As shareware','On vinyl','Free with Windows','In cereal boxes'],'The first episode was free to copy and share. You paid for the rest.'],
    ['spacewar','Spacewar! was written in 1962 for which computer?',['PDP-1','Apple II','ENIAC','IBM PC'],'Steve Russell and friends at MIT built the two-player space duel.'],
    ['w:Atari_video_game_burial','What did Atari bury in a New Mexico landfill in 1983?',['Unsold game cartridges','A supercomputer','Secret prototypes of the iPhone','Gold coins'],'A 2014 dig found copies of E.T. and other games.'],
    ['w:Pong','Which sport is Pong based on?',['Table tennis','Football','Squash','Ice hockey'],'Atari released it in 1972.'],
    ['w:Minecraft','Who first created Minecraft?',['Markus “Notch” Persson','Shigeru Miyamoto','John Carmack','Gabe Newell'],'The Swedish programmer began it as a side project in 2009.'],
    ['w:Nokia_6110','Which phone brand made Snake a pocket hit in the late 1990s?',['Nokia','Motorola','BlackBerry','Sony Ericsson'],'It came with the Nokia 6110 in 1997.']
  ]},
  {id:'bugs',icon:'🐛',name:'Bugs & hacks',tagline:'When it all went wrong',reddit:'cybersecurity',questions:[
    ['w:Software_bug','In 1947, what did engineers find stuck in the Harvard Mark II?',['A moth','A coin','A mouse','A sandwich'],'They taped it into the logbook as the “first actual case of bug being found”. The word was already in use.'],
    ['w:Year_2000_problem','What caused the Y2K scare?',['Years stored as two digits','A solar storm','A computer virus','A shortage of chips'],'To many programs, “00” could mean 1900.'],
    ['w:Morris_worm','Who released the Morris worm in 1988?',['A graduate student','A rival company','A government agency','A bored teenager'],'Robert Tappan Morris was at Cornell. The worm slowed thousands of machines.'],
    ['w:ILOVEYOU','The 2000 ILOVEYOU worm spread by pretending to be what?',['A love letter','A lottery win','A bank alert','A pop song'],'Opening the email attachment sent it on to everyone in your address book.'],
    ['w:Stuxnet','What did the Stuxnet worm damage?',['Uranium centrifuges','Cash machines','Traffic lights','Mobile phones'],'It targeted industrial controllers in Iran’s nuclear programme.'],
    ['w:Heartbleed','Heartbleed was a flaw in which widely used software?',['OpenSSL','Microsoft Word','Photoshop','Bluetooth'],'It let attackers read bits of a server’s memory, which could include passwords and keys.'],
    ['w:Mars_Climate_Orbiter','Why did NASA lose the Mars Climate Orbiter in 1999?',['Metric and imperial units were mixed up','It ran out of fuel','It hit a satellite','Someone forgot to charge it'],'One piece of software gave results in pound-force seconds. Another expected newton-seconds.'],
    ['w:WannaCry_ransomware_attack','How did a researcher slow down WannaCry in 2017?',['He registered a web address','He paid the ransom','He switched off the internet','He guessed the password'],'The malware checked an unregistered address. Once it existed, the malware stopped.'],
    ['w:2024_CrowdStrike-related_IT_outages','Why did millions of Windows PCs show a blue screen in July 2024?',['A faulty security update','A cyberattack','A power cut','A leap-year bug'],'CrowdStrike’s update hit airlines, banks and hospitals around the world.'],
    ['w:Ariane_flight_V88','What went wrong on the first Ariane 5 rocket flight in 1996?',['A number was too big for its space','The countdown was skipped','The computer was unplugged','The map was upside down'],'Code from Ariane 4 tried to squeeze a 64-bit number into 16 bits. The rocket was lost within a minute.']
  ]},
  {id:'names',icon:'🏷️',name:'Name origins',tagline:'Why is it called that?',reddit:'etymology',questions:[
    ['w:Bluetooth','Who is Bluetooth named after?',['A Scandinavian king','An IBM engineer','A blue whale','A dentist'],'Harald “Bluetooth” Gormsson united Danish tribes. Its logo combines his initials in runes.'],
    ['w:Google','Google is a play on a word for what?',['A huge number','A pair of glasses','A type of fish','A Greek god'],'A googol is 1 followed by 100 zeros.'],
    ['w:Java_(programming_language)','What was Java first called?',['Oak','Mocha','Espresso','Pine'],'James Gosling named it after a tree outside his office. The coffee came later.'],
    ['w:Wi-Fi','What does Wi-Fi stand for?',['Nothing, it’s a brand name','Wireless Fidelity','Wide Field','Wired Finder'],'A branding agency coined it. It only sounds like hi-fi.'],
    ['c-plus-plus','Where does the ++ in C++ come from?',['C’s “add one” operator','Its two inventors','A grade of A++','Two plus signs on a logo'],'In C, x++ raises x by one. So C++ is one step up from C.'],
    ['amazon-store','What did Jeff Bezos first call Amazon?',['Cadabra','Bookworm','Everest','MegaStore'],'It was short for abracadabra, but a lawyer misheard it as “cadaver”.'],
    ['yahoo','What was Yahoo first called?',['Jerry and David’s Guide to the World Wide Web','The Big List','WebCrawler 1','Start Here'],'Jerry Yang and David Filo began it as students at Stanford.'],
    ['w:Robot','The word “robot” comes from a Czech word for what?',['Forced labour','Metal man','Clever toy','Lightning'],'Karel Čapek’s 1920 play R.U.R. introduced it to the world.'],
    ['w:Wiki','“Wiki” comes from which language?',['Hawaiian','Latin','Swahili','Finnish'],'It means quick. Ward Cunningham remembered the Wiki Wiki airport bus in Honolulu.'],
    ['w:Email_spam','Junk email is called spam because of what?',['A Monty Python sketch','A filing error','A street in Boston','A surname'],'In the sketch, the word “spam” drowns out every other conversation.']
  ]},
  {id:'india',icon:'🇮🇳',name:'India tech',tagline:'From PARAM to UPI',reddit:'developersIndia',questions:[
    ['w:Unified_Payments_Interface','Which organisation runs UPI?',['NPCI','SEBI','ISRO','TRAI'],'The National Payments Corporation of India launched it in 2016.'],
    ['w:Aadhaar','How many digits are in an Aadhaar number?',['12','10','16','8'],'UIDAI issues them.'],
    ['w:PARAM','What is PARAM, first delivered by C-DAC in 1991?',['A supercomputer','A satellite','A programming language','A mobile network'],'India built its own after struggling to buy one from the US.'],
    ['w:Wipro','What did Wipro sell before computers?',['Vegetable oil','Bicycles','Textiles','Tea'],'The name began as Western India Vegetable Products.'],
    ['w:Infosys','In which city was Infosys founded in 1981?',['Pune','Bengaluru','Hyderabad','Chennai'],'Seven engineers started it there. It moved to Bengaluru in 1983.'],
    ['w:Flipkart','What did Flipkart sell when it started?',['Books','Phones','Shoes','Groceries'],'Sachin and Binny Bansal launched it in 2007.'],
    ['w:Ajay_Bhatt','Ajay Bhatt is best known for helping to create what?',['USB','Bluetooth','The mouse','Email'],'He worked on it at Intel with a wider team.'],
    ['w:Sabeer_Bhatia','Which email service did Sabeer Bhatia co-found?',['Hotmail','Gmail','Rediffmail','Yahoo Mail'],'He and Jack Smith launched it in 1996. Microsoft bought it the next year.'],
    ['w:Sundar_Pichai','Where did Sundar Pichai study engineering?',['IIT Kharagpur','IIT Bombay','IISc Bengaluru','BITS Pilani'],'His subject was metallurgical engineering, not computer science.'],
    ['w:Chandrayaan-3','Where on the Moon did Chandrayaan-3 land in 2023?',['Near the south pole','Near the north pole','On the far side','On the equator'],'India became the first country to land in that region.']
  ]},
  {id:'helpdesk',icon:'☕',name:'IT life',tagline:'Error codes, ports and rubber ducks',reddit:'talesfromtechsupport',questions:[
    ['w:HTTP_404','What does error 404 mean?',['Page not found','Server on fire','Password expired','Payment needed'],'The server is fine. The page you asked for just isn’t there.'],
    ['w:Hyper_Text_Coffee_Pot_Control_Protocol','Which status code means “I’m a teapot”?',['418','404','500','301'],'It began as an April Fools’ joke in 1998. A teapot should refuse to brew coffee.'],
    ['w:Localhost','“There’s no place like 127.0.0.1.” Where is that?',['Your own computer','The office router','Google’s homepage','The dark web'],'It is the address a computer uses to talk to itself.'],
    ['w:Rubber_duck_debugging','What do you do in rubber duck debugging?',['Explain your code to a duck','Squeeze a duck when it fails','Name every bug “duck”','Test code in the bath'],'Saying each line aloud is often enough to spot the mistake.'],
    ['w:User_error','A support ticket says “PEBKAC”. Where is the problem?',['Between keyboard and chair','In the power cable','On the server','In the printer'],'Problem Exists Between Keyboard And Chair. In other words, you.'],
    ['w:HTTPS','Which port does HTTPS use by default?',['443','80','22','8080'],'Port 80 is for plain HTTP and 22 is for SSH.'],
    ['w:Control-Alt-Delete','Which shortcut did IBM engineer David Bradley create?',['Ctrl + Alt + Delete','Ctrl + C','Alt + F4','Ctrl + Z'],'He joked: “I may have invented it, but Bill made it famous.”'],
    ['w:Sudo','What does “sudo” let you do on Linux?',['Run a command with admin rights','Undo your last command','Speed up the computer','Play Sudoku'],'With great power comes a password prompt.'],
    ['w:Google_Public_DNS','Who runs the DNS server at 8.8.8.8?',['Google','Microsoft','Cloudflare','Apple'],'Cloudflare’s is 1.1.1.1.'],
    ['w:CAPTCHA','Whose name is the T in CAPTCHA?',['Turing','Tesla','Torvalds','Thompson'],'It is a test to tell computers and humans apart, named for Alan Turing.']
  ]},
  {id:'emoji',icon:'🧩',name:'Emoji decoder',tagline:'Name the tech from the emoji',reddit:'ProgrammerHumor',questions:[
    ['w:Bluetooth',['🔵🦷','Which tech is this?'],['Bluetooth','Blu-ray','Deep Blue','BlueStacks'],'Blue plus tooth.'],
    ['firefox',['🔥🦊','Which browser is this?'],['Firefox','Chrome','Opera','Safari'],'Its name is also a nickname for the red panda.'],
    ['w:Firewall_(computing)',['🔥🧱','What keeps your network safe?'],['Firewall','Backup','Router','Antivirus'],'In buildings, a firewall stops flames. On networks, it stops unwanted traffic.'],
    ['docker',['🐳📦','Which tool is this?'],['Docker','Git','MySQL','Jenkins'],'The whale carries containers.'],
    ['w:Phishing',['🎣📧','What kind of scam is this?'],['Phishing','Spyware','Catfishing','Brute force'],'The email is the bait and your password is the catch.'],
    ['w:Trojan_horse_(computing)',['🐴🏛️','Which kind of malware is this?'],['Trojan horse','Worm','Ransomware','Rootkit'],'It looks like a gift and hides an attack.'],
    ['w:Bug_bounty_program',['🐛💰','How do hackers get paid legally?'],['Bug bounty','Bitcoin mining','Pen pals','Open source'],'Companies pay people who find flaws and report them responsibly.'],
    ['w:HTTP_cookie',['🍪👀','What is following you around the web?'],['Tracking cookies','Pop-ups','Web crawlers','Chatbots'],'Cookies also do useful jobs, such as keeping you signed in.'],
    ['w:Raspberry_Pi',['🫐🥧','Which tiny computer is nearly this?'],['Raspberry Pi','Apple Pie','Arduino','BlackBerry'],'There’s no raspberry emoji, so a blueberry is standing in.'],
    ['w:Dark_web',['🌑🕸️','Where are we?'],['The dark web','Night mode','The cloud','Moon OS'],'It needs special software such as Tor to reach.']
  ]},
  {id:'myths',icon:'🤔',name:'True or false',tagline:'Tech myths, tested',reddit:'todayilearned',questions:[
    ['python','Python was named after the snake.',['False','True'],'Guido van Rossum was reading scripts from Monty Python’s Flying Circus.'],
    ['arpanet','The first message sent over ARPANET was cut short to “LO”.',['True','False'],'UCLA was typing LOGIN. The other computer stopped responding after two letters.'],
    ['the-on-line-system-demo','An early computer mouse had a wooden case.',['True','False'],'Douglas Engelbart’s prototype wrapped two wheels in a wooden shell.'],
    ['unix','A space game helped lead to Unix.',['True','False'],'Moving the game Space Travel to a PDP-7 was part of how Unix began.'],
    ['eniac','ENIAC’s early programmers were a team of women.',['True','False'],'The mathematicians set up problems with switches and plugboard wiring.'],
    ['netflix','Netflix began as a streaming service.',['False','True'],'It started in 1997 with DVD rentals. Streaming came later.'],
    ['the-first-website','The internet and the World Wide Web are the same thing.',['False','True'],'The Web, announced in 1991, is one service that runs on the older internet.'],
    ['w:Nintendo','Nintendo started out making playing cards.',['True','False'],'It was founded in 1889, long before video games.'],
    ['w:Private_browsing','Incognito mode hides your browsing from your office network.',['False','True'],'It mainly stops your own browser from keeping the history.'],
    ['lovelace-s-note-g','Someone published a method for a computer before a computer was ever built.',['True','False'],'Ada Lovelace’s 1843 notes described one for Babbage’s unbuilt Analytical Engine.']
  ]},
  {id:'time',icon:'⏳',name:'Time machine',tagline:'Guess the year, or what came first',reddit:'retrobattlestations',generated:true}
];

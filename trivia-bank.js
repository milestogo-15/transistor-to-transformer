// The big question bank: one question per line, parts separated by |
// The last part is the source: a Wikipedia article name, or @ and a dossier id from catalog.js.
//
//   Question | right answer | wrong | wrong | wrong | explanation | source
//   T: true statement | explanation | source          (F: for a false one)
//   #: question | number | lowest | highest | how close counts | unit | explanation | source
//   ?: question to type | answer / other spelling | explanation | source
//   >: order prompt | first | second | third | fourth | explanation | source
//   =: match prompt | a ~ 1 | b ~ 2 | c ~ 3 | d ~ 4 | explanation | source
//
// In "time", each line is simply: what happened | year | source
window.AbTriviaBank = {
machines: `
What controlled the patterns on a Jacquard loom?|Punched cards|Magnetic tape|Light bulbs|Water pressure|The same idea later fed data into computers.|Jacquard_machine
What did the ancient Greek Antikythera mechanism predict?|Positions of the Sun and Moon|Harvest prices|Earthquakes|Election results|Divers found its bronze gears in a shipwreck.|Antikythera_mechanism
What did a UNIVAC famously predict on US television in 1952?|The presidential election|A moon landing|The World Series|A stock market crash|It called a landslide for Eisenhower early in the evening.|UNIVAC_I
What was the Apollo Guidance Computer’s main job?|Navigating to the Moon|Filming the landing|Cooking meals|Playing music|It managed with about 4 KB of working memory.|Apollo_Guidance_Computer
How was Apollo’s permanent software stored?|Woven into wires|On vinyl records|On paper tape|In a tiny hard drive|Workers threaded wires through or around magnetic cores, one bit at a time.|Core_rope_memory
Magnetic-core memory kept each bit in what?|A tiny magnetic ring|A drop of mercury|A light bulb|A paper hole|It ruled computer memory from the 1950s to the 1970s.|Magnetic-core_memory
Which idea did the Xerox Alto help pioneer?|Windows and a mouse|Touchscreens|Voice assistants|Wireless charging|It was a research machine, and it inspired many that followed.|Xerox_Alto
How did you enter a program on a basic Altair 8800?|By flipping switches|With a mouse|By voice|With a touchscreen|The results came back as blinking lights.|Altair_8800
What does the 64 in Commodore 64 stand for?|Kilobytes of memory|Colours on screen|Its price in dollars|Bits in its processor|The processor itself was 8-bit.|Commodore_64
How did most people load games on a ZX Spectrum?|From cassette tapes|From CDs|Over Wi-Fi|From USB sticks|It took minutes, and it screeched the whole time.|ZX_Spectrum
What unkind nickname did the TRS-80 get?|Trash-80|Turtle-80|Terrible-80|Toaster-80|It still sold in huge numbers through Radio Shack.|TRS-80
What was the Osborne 1 of 1981 sold as?|A portable computer|A games console|A smartwatch|A supercomputer|“Portable” meant about 11 kg with a tiny screen.|Osborne_1
What did the Cray-1 supercomputer look like?|A C-shaped tower with a bench|A pyramid|A grand piano|A red telephone box|The padded seat around the base hid its power supplies.|Cray-1
The Curta looked like a pepper grinder. What was it?|A pocket calculator|A camera|A radio|An actual pepper grinder|You set sliders, then turned the crank.|Curta
What scrambled the letters inside an Enigma machine?|Turning rotors|Punched cards|Magnets|A hidden typist|The rotors moved with each key press, so the code kept changing.|Enigma_machine
What was ENIAC first designed to calculate?|Artillery firing tables|Lottery odds|Train times|Tax returns|The US Army paid for it during the Second World War.|ENIAC
What did PDP stand for in DEC’s famous computers?|Programmed Data Processor|Personal Desktop PC|Public Domain Project|Printed Digital Paper|DEC avoided the word “computer”, which sounded big and expensive.|Programmed_Data_Processor
How much did the first Zip disks hold in 1994?|100 MB|1 MB|10 GB|1 TB|That was about 70 floppy disks’ worth.|Zip_drive
What made a dot-matrix printer so noisy?|Pins hitting a ribbon|A jet engine|Boiling ink|A loose fan|Each letter was built from tiny hammered dots.|Dot_matrix_printing
The IBM Model M is a much-loved what?|Keyboard|Mainframe|Monitor|Printer|Its loud buckling springs still have devoted fans.|Model_M_keyboard
Who finally built Babbage’s Difference Engine No. 2?|London’s Science Museum|Babbage’s son|IBM|NASA|They finished the calculating part in 1991, using his original plans. It worked.|Difference_engine
What did you get when you bought an Apple I?|A bare circuit board|A laptop|A sealed white box|A kit of wooden parts|You had to add your own case, keyboard and screen.|Apple_I
What did Apple’s 1983 Lisa bring to the office?|A graphical interface|A built-in phone|Colour printing|The internet|It cost nearly $10,000, and sales suffered.|Apple_Lisa
Which British business built the LEO computer in 1951?|A tea shop company|A car maker|A bank|A football club|J. Lyons used it to run its bakery and tea shop orders.|LEO_(computer)
What did Alan Turing’s wartime Bombe help to do?|Find Enigma settings|Aim missiles|Forecast storms|Count votes|It tested possible rotor settings far faster than people could.|Bombe
Who wrote what is often called the first published computer program?|Ada Lovelace|Grace Hopper|Alan Turing|Bill Gates|Her 1843 notes described a method for Babbage’s unbuilt engine.|Ada_Lovelace
T: Floppy disks were once 8 inches wide.|They shrank to 5¼ and then 3½ inches.|Floppy_disk
F: ENIAC was small enough to fit in a car.|It filled a large room.|ENIAC
T: The first Macintosh had a black-and-white screen.|It was 9 inches across.|Macintosh_128K
T: Companies still store data on magnetic tape today.|It is cheap and lasts well for backups.|Magnetic-tape_data_storage
F: Charles Babbage finished building his Analytical Engine.|He died with only parts of it made.|Analytical_engine
T: Some early computers stored data in tubes of liquid mercury.|Bits travelled through it as ripples of sound.|Delay-line_memory
#: In which year did the first Macintosh go on sale?|1984|1970|2000|2||The Super Bowl advert that introduced it ran in January.|Macintosh_128K
#: About how many vacuum tubes did ENIAC have?|18000|1000|40000|4000|tubes|Several burned out every week in the early days.|ENIAC
#: How many columns did a standard IBM punched card have?|80|20|160|10|columns|That is why many old terminals showed 80 characters per line.|Punched_card
#: About how many tonnes did ENIAC weigh?|27|1|100|8|tonnes|That is roughly four or five elephants.|ENIAC
#: How many kilobytes of memory did the cheapest original IBM PC have?|16|1|128|8|KB|A single emoji image can be bigger.|IBM_Personal_Computer
?: Finish the name of the 1975 kit computer: the ___ 8800|Altair|Microsoft’s first product was a BASIC for it.|Altair_8800
?: Which company made the PDP-11? Its initials will do.|DEC/Digital/Digital Equipment/Digital Equipment Corporation|Unix and C grew up on PDP machines.|PDP-11
?: Which company built the BBC Micro?|Acorn/Acorn Computers|Its engineers went on to design the first ARM chip.|BBC_Micro
?: What object does the classic “save” icon show?|Floppy disk/Floppy/Floppy disc/Diskette/Disk|Many people who click it have never used one.|Floppy_disk
?: Who designed the Analytical Engine? A surname is fine.|Babbage/Charles Babbage|He grew tired of mistakes in printed maths tables.|Charles_Babbage
>: Put these storage types in order, oldest first|Punched card|Magnetic tape|Floppy disk|USB flash drive|Cards date back to the 1800s. Flash drives arrived around 2000.|Computer_data_storage
>: Put these machines in order, oldest first|Pascaline|ENIAC|IBM System/360|IBM PC|They span 1642 to 1981.|History_of_computing_hardware
>: Put these building blocks in order, oldest first|Vacuum tube|Transistor|Integrated circuit|Microprocessor|Each one packed more into less space.|History_of_computing_hardware
>: Put these home computers in order, oldest first|Altair 8800|Apple II|IBM PC|Macintosh|1975, 1977, 1981 and 1984.|History_of_personal_computers
=: Match the computer to its maker|Macintosh ~ Apple|Amiga ~ Commodore|PDP-8 ~ DEC|System/360 ~ IBM|All four names still make collectors emotional.|History_of_personal_computers
=: Match the person to the machine|Konrad Zuse ~ Z3|Charles Babbage ~ Analytical Engine|Blaise Pascal ~ Pascaline|Tommy Flowers ~ Colossus|Only one of these machines was never finished.|History_of_computing_hardware
=: Match the part to its job|CPU ~ Runs instructions|RAM ~ Holds data in use|Hard drive ~ Keeps files|Power supply ~ Feeds electricity|Turn off the power and RAM forgets everything.|Computer_hardware
=: Match the machine to its country|Colossus ~ United Kingdom|Z3 ~ Germany|ENIAC ~ United States|CSIRAC ~ Australia|CSIRAC was also one of the first computers to play music.|CSIRAC
`,
code: `
What does HTML stand for?|HyperText Markup Language|High Tech Modern Language|Home Tool Markup Language|Hyper Transfer Main Link|It describes what is on a page, rather than giving orders.|HTML
Which symbol starts a comment in Python?|#|//|--|;|Anything after it on the line is ignored.|Python_syntax_and_semantics
What causes a stack overflow?|Calls that run out of stack space|Too many open tabs|A full hard drive|A slow keyboard|The famous question site took its name from the error.|Stack_overflow
What is recursion?|A function calling itself|Copying old code|Deleting a loop|Running code twice by mistake|To understand recursion, you must first understand recursion.|Recursion_(computer_science)
Which book made “hello, world” famous?|The C Programming Language|Clean Code|The Hobbit|Design Patterns|Kernighan and Ritchie’s book came out in 1978.|The_C_Programming_Language
In most languages, what number does a list start counting from?|0|1|-1|10|The number is how far you are from the start.|Zero-based_numbering
What was COBOL designed for?|Business data|Video games|Weather maps|Music|Banks and governments still rely on plenty of it.|COBOL
What did Grace Hopper help to pioneer?|Compilers|Touchscreens|Search engines|Spreadsheets|She wanted people to write programs in something closer to English.|Grace_Hopper
What does a compiler do?|Translates source code|Fixes every bug|Stores passwords|Draws icons|It usually turns code into something a machine can run.|Compiler
When does Git report a merge conflict?|Two edits clash|The internet drops|You type too fast|The repo is too old|Git leaves the final decision to you. Good luck.|Merge_(version_control)
What does Python use to mark blocks of code?|Indentation|Curly brackets|Semicolons|Emojis|One stray space can ruin your evening.|Python_syntax_and_semantics
In FizzBuzz, what do you say for 15?|FizzBuzz|Fizz|Buzz|15|It divides by both 3 and 5.|Fizz_buzz
What is binary 101 in everyday numbers?|5|3|101|7|One four, no twos and one unit.|Binary_number
What is hexadecimal FF in everyday numbers?|255|15|100|1024|It is the largest value that fits in one byte.|Hexadecimal
Which of these grows slowest as your data grows?|O(log n)|O(n)|O(n²)|O(2ⁿ)|Binary search is the classic example.|Big_O_notation
Which structure works like a pile of plates: last in, first out?|Stack|Queue|Tree|Graph|Undo buttons often use one.|Stack_(abstract_data_type)
Which company created React?|Facebook|Google|Microsoft|Netflix|Jordan Walke built it there, and it went public in 2013.|React_(software)
npm is a package manager for which language?|JavaScript|Python|C|Java|Deleting one tiny package, left-pad, once broke builds worldwide.|Npm
What does API stand for?|Application programming interface|Automatic program installer|Advanced page index|All people invited|It is how one program asks another for something.|API
Who wrote the first GNU General Public License?|Richard Stallman|Bill Gates|Steve Jobs|Larry Ellison|It lets you use, change and share software, as long as you pass on those rights.|GNU_General_Public_License
What animal is the Linux mascot?|A penguin|A gnu|A camel|A fox|His name is Tux.|Tux_(mascot)
What is GitHub’s mascot?|An Octocat|A squirrel|A robot dog|A penguin|It is part octopus, part cat.|GitHub
How do you quit Vim without saving?|:q!|Ctrl + S|exit()|Pull the plug|Thousands of developers have had to look this up.|Vim_(text_editor)
In regular expressions, what does ^ usually match?|The start of a line|The end of a line|Any number|A space|The $ sign matches the end.|Regular_expression
Which SQL word reads rows from a table?|SELECT|GRAB|OPEN|TAKE|DELETE is the one to be careful with.|SQL
In most languages, what does 0.1 + 0.2 give?|0.30000000000000004|0.3 exactly|0.12|An error|Binary fractions cannot store 0.1 exactly.|Floating-point_arithmetic
What does “open source” mean?|Anyone can see and reuse the code|It has no owner|It is always free of bugs|It only runs online|The licence sets out the details.|Open-source_software
T: Python is older than Java.|Python appeared in 1991 and Java in 1995.|Python_(programming_language)
F: Java and JavaScript are the same language.|They share a name mainly for marketing reasons.|JavaScript
T: There is a programming language made only of spaces, tabs and line breaks.|It is called Whitespace. Printing the code saves ink.|Whitespace_(programming_language)
F: You need a GitHub account to use Git.|Git works entirely on your own computer.|Git
T: Linux runs on all of the world’s 500 fastest supercomputers.|It has done so since 2017.|TOP500
F: Every programming language uses semicolons to end lines.|Python, Ruby and many others manage without.|Comparison_of_programming_languages_(syntax)
#: How many bits are in a byte?|8|1|32|0|bits|Half a byte is called a nibble.|Byte
#: What is 2 to the power of 10?|1024|100|5000|50||That is why 1,024 turns up everywhere in computing.|Power_of_two
#: In which year did GitHub launch?|2008|1990|2020|2||Microsoft bought it ten years later.|GitHub
#: In which year did Python first appear?|1991|1970|2010|3||Guido van Rossum began it as a holiday project.|Python_(programming_language)
?: What is the surname of the person who started Linux?|Torvalds/Linus Torvalds|He announced it as “just a hobby”.|Linus_Torvalds
?: Which language did Guido van Rossum create?|Python|He led it for decades as “benevolent dictator for life”.|Guido_van_Rossum
?: Finish the command that saves a snapshot in Git: git ___|commit/git commit|Then write a message better than “fix stuff”.|Git
?: What three-letter word means a mistake in software?|Bug|Engineers used it long before computers existed.|Software_bug
?: Which company makes the Swift programming language?|Apple|It replaced Objective-C for most new iPhone apps.|Swift_(programming_language)
>: Put these languages in order, oldest first|FORTRAN|C|Java|Go|1957, 1972, 1995 and 2009.|History_of_programming_languages
>: Put a simple Git workflow in order|Edit a file|git add|git commit|git push|Skipping a step is how Friday evenings get ruined.|Git
>: Put these in order, smallest first|Bit|Byte|Kilobyte|Megabyte|A bit is a single 0 or 1.|Units_of_information
>: Put these Microsoft products in order, oldest first|MS-DOS|Windows 95|C#|TypeScript|1981, 1995, 2000 and 2012.|Microsoft
=: Match the language to its creator|C++ ~ Bjarne Stroustrup|Ruby ~ Yukihiro Matsumoto|PHP ~ Rasmus Lerdorf|JavaScript ~ Brendan Eich|Four people to thank, or blame.|History_of_programming_languages
=: Match the language to the company behind it|Swift ~ Apple|Go ~ Google|TypeScript ~ Microsoft|Kotlin ~ JetBrains|All four are open source today.|List_of_programming_languages
=: Match the file ending to the language|.py ~ Python|.rb ~ Ruby|.js ~ JavaScript|.rs ~ Rust|A file ending is a hint, not a guarantee.|List_of_file_formats
=: Match the symbol to its usual meaning in code|== ~ Is equal to|!= ~ Is not equal to|&& ~ And|% ~ Remainder|Mixing up = and == is a rite of passage.|Operator_(computer_programming)
`,
network: `
What does WWW stand for?|World Wide Web|World Web Window|Wide Web World|Web Without Wires|Saying “www” takes longer than saying the full name.|World_Wide_Web
What does HTTP stand for?|Hypertext Transfer Protocol|High Text Transfer Page|Home Tool Transfer Protocol|Hyper Terminal Text Program|It is how browsers ask servers for pages.|HTTP
What is an IP address?|A number that identifies a device on a network|A password|A type of email|A website’s name|DNS turns names into these.|IP_address
Why was IPv6 created?|IPv4 addresses were running out|IPv4 was too colourful|Phones needed more storage|To block adverts|IPv4 has only about 4.3 billion addresses.|IPv6
What does a router do?|Moves traffic between networks|Stores websites|Writes emails|Charges phones|Turning it off and on again remains undefeated.|Router_(computing)
What does a CDN do?|Serves files from nearby servers|Writes code|Blocks every advert|Creates passwords|A shorter trip means a faster page.|Content_delivery_network
Who sent the first network email in 1971?|Ray Tomlinson|Bill Gates|Tim Berners-Lee|Steve Wozniak|He also chose the @ sign for addresses.|Ray_Tomlinson
What does a VPN create?|An encrypted tunnel|A faster processor|A new email address|A backup disk|Your traffic then appears to come from the other end.|Virtual_private_network
What carries most internet traffic between continents?|Undersea cables|Satellites|Weather balloons|Radio towers|They are bundles of glass fibre on the ocean floor.|Submarine_communications_cable
What travels through fibre-optic cables?|Light|Sound|Steam|Magnetism|The glass fibres are about as thin as a hair.|Optical_fiber
What does a web crawler do?|Visits pages automatically|Cleans your keyboard|Repairs broken links|Plays videos|Search engines use crawlers to find pages.|Web_crawler
What was AltaVista?|A search engine|A browser|An email app|An antivirus|It was a favourite before Google took over.|AltaVista
What was GeoCities known for?|Free personal websites|Online maps|Stock trading|Weather reports|Expect glitter, visitor counters and “under construction” signs.|Yahoo_GeoCities
What was Napster used for in 1999?|Sharing music files|Booking flights|Video calls|Online dating|The music industry was not amused.|Napster
What does “phishing” try to get from you?|Passwords and personal details|Old photos|Computer parts|Screen time|If the email says “URGENT”, slow down.|Phishing
What is a DDoS attack?|Flooding a service with traffic|Stealing a laptop|Guessing a PIN|Deleting a font|The requests come from many machines at once.|Denial-of-service_attack
What does the padlock in a browser tell you?|The connection is encrypted|The site is honest|The site is free|The page is finished|Scam sites can have one too.|HTTPS
What does SMTP handle?|Sending email|Streaming video|Printing|Map directions|It dates back to the early 1980s.|Simple_Mail_Transfer_Protocol
What does a DHCP server hand out?|IP addresses|Passwords|Adverts|Domain names|It is why you rarely need to type one in.|Dynamic_Host_Configuration_Protocol
Which body looks after the web’s technical standards?|W3C|FIFA|NATO|UNICEF|Tim Berners-Lee founded it in 1994.|World_Wide_Web_Consortium
What does latency measure?|Delay|Storage|Brightness|Battery life|Gamers blame it for everything.|Latency_(engineering)
What does a URL give you?|The address of something on the web|The age of a website|The owner’s phone number|The page’s file size|It stands for uniform resource locator.|URL
Which protocol is used to log in securely to a remote server?|SSH|FTP|HTTP|POP3|It replaced Telnet, which sent passwords in plain text.|Secure_Shell
What was the first widely recognised computer worm on ARPANET called?|Creeper|Sleeper|Viper|Dragon|It printed “I’m the creeper, catch me if you can!”|Creeper_and_Reaper
What was the Trojan Room coffee pot famous for?|Starring in an early webcam|Exploding online|Making tea by mistake|Running Linux|Cambridge researchers wanted to know if the pot was empty.|Trojan_Room_coffee_pot
Which browser did Google release in 2008?|Chrome|Safari|Opera|Edge|It is named after the visible frame around a page.|Google_Chrome
What does “bandwidth” describe?|How much data can flow at once|How old a cable is|How secure a site is|How many tabs are open|Think of a wider pipe, not faster water.|Bandwidth_(computing)
T: The first webcam watched a coffee pot.|It saved Cambridge researchers pointless walks.|Trojan_Room_coffee_pot
F: The cloud stores your files in the sky.|They sit in data centres, on the ground, on someone else’s computers.|Cloud_computing
T: The @ sign was used before email existed.|It appeared in trade records centuries earlier.|At_sign
F: The internet runs mostly on satellites.|Cables carry the vast majority of traffic.|Submarine_communications_cable
T: An internet standard describes sending data by carrier pigeon.|It began as a joke in 1990. A real test in 2001 lost more than half the packets.|IP_over_Avian_Carriers
F: Tim Berners-Lee patented the Web and became a billionaire.|CERN made the technology free for everyone in 1993.|Tim_Berners-Lee
#: In which year was the first ARPANET message sent?|1969|1940|2000|3||It was the same year as the first Moon landing.|ARPANET
#: How many bits long is an IPv4 address?|32|4|128|4|bits|IPv6 addresses have 128.|IPv4
#: In which year did Wikipedia launch?|2001|1990|2015|2||It went live in January.|Wikipedia
#: HTTP uses which port by default?|80|1|500|0||HTTPS uses 443.|List_of_TCP_and_UDP_port_numbers
#: In which year was the first .com domain registered?|1985|1970|2005|3||It was symbolics.com, for a computer maker.|.com
?: Who invented the World Wide Web? A surname is fine.|Berners-Lee/Tim Berners-Lee/Berners Lee|He built the first website at CERN.|Tim_Berners-Lee
?: Which symbol sits in the middle of every email address?|@/At/At sign/At symbol|Ray Tomlinson picked it because hardly anyone was using it.|At_sign
?: Which browser’s icon was a big blue letter “e”?|Internet Explorer/IE/Explorer|Microsoft retired it in 2022.|Internet_Explorer
?: Which free encyclopaedia can almost anyone edit?|Wikipedia|Its name mixes “wiki” and “encyclopedia”.|Wikipedia
?: Which research centre near Geneva gave us the Web?|CERN|It is better known for smashing particles together.|CERN
>: Put these browsers in order, oldest first|Mosaic|Internet Explorer|Firefox|Chrome|1993, 1995, 2004 and 2008.|History_of_the_web_browser
>: Put these mobile networks in order, oldest first|2G|3G|4G|5G|The marketing department made this one easy.|List_of_mobile_phone_generations
>: What happens when you open a website? Put it in order|Look up the name|Connect to the server|Request the page|Draw the page|It usually takes less than a second or two.|Web_browser
>: Put these sites in order, oldest first|Yahoo|Google|Facebook|Instagram|1994, 1998, 2004 and 2010.|History_of_the_World_Wide_Web
=: Match the port to the service|80 ~ HTTP|443 ~ HTTPS|22 ~ SSH|25 ~ SMTP|Memorise these for instant respect.|List_of_TCP_and_UDP_port_numbers
=: Match the ending to the country|.in ~ India|.de ~ Germany|.jp ~ Japan|.ch ~ Switzerland|.ch comes from Confoederatio Helvetica, the Latin name.|Country_code_top-level_domain
=: Match the term to its meaning|Upload ~ Send to a server|Download ~ Get from a server|Stream ~ Play as it arrives|Cache ~ Keep a nearby copy|Buffering is what happens when streaming loses.|Streaming_media
=: Match the person to the idea|Vint Cerf ~ TCP/IP|Ray Tomlinson ~ Email|Tim Berners-Lee ~ The Web|Robert Metcalfe ~ Ethernet|You used the work of all four to read this.|History_of_the_Internet
`,
ai: `
What does a neural network loosely imitate?|The brain|The stomach|A beehive|A filing cabinet|Very loosely. Your brain runs on sandwiches.|Neural_network_(machine_learning)
Who proposed the “imitation game” in 1950?|Alan Turing|John McCarthy|Isaac Asimov|Geoffrey Hinton|We now call it the Turing test.|Turing_test
Who coined the term “artificial intelligence”?|John McCarthy|Alan Turing|Elon Musk|Ada Lovelace|It appeared in the proposal for a 1956 Dartmouth workshop.|John_McCarthy_(computer_scientist)
What is it called when a chatbot states false things confidently?|Hallucination|Compilation|Buffering|Overclocking|People do it too, usually at dinner parties.|Hallucination_(artificial_intelligence)
What does LLM stand for?|Large language model|Long learning machine|Logical link module|Little lying machine|That last one is only true sometimes.|Large_language_model
What is a token to a language model?|A chunk of text|A password|A coin|A reward sticker|It can be a word, part of a word or a symbol.|Large_language_model
What is “training data”?|Examples a model learns from|A gym schedule|The final answers|A type of chip|Bad examples in, bad answers out.|Training,_validation,_and_test_data_sets
What is overfitting?|Memorising instead of learning|Using too little power|Buying too many GPUs|Working too slowly|The model aces practice questions, then fails new ones.|Overfitting
How does reinforcement learning teach a system?|With rewards and penalties|With lectures|By copying files|With punched cards|It is much like training a dog with treats.|Reinforcement_learning
Why are GPUs so useful for AI?|They do many sums at once|They never get hot|They are free|They understand English|They were built to draw game graphics.|Graphics_processing_unit
What did AlphaFold learn to predict?|Protein shapes|Stock prices|Football scores|The weather|Its makers shared the 2024 Nobel Prize in Chemistry.|AlphaFold
Which quiz show did IBM’s Watson win in 2011?|Jeopardy!|Who Wants to Be a Millionaire|The Weakest Link|Mastermind|It beat two of the show’s greatest champions.|IBM_Watson
Which paper introduced the Transformer?|Attention Is All You Need|Hello, World|Deep Blue Sea|Computers and Thought|Its title nods to a Beatles song.|Attention_Is_All_You_Need
What does a diffusion model start from when making an image?|Random noise|A blank page|A photo of a cat|A sketch by an artist|It removes the noise step by step.|Diffusion_model
In a GAN, what do the two networks do?|Compete with each other|Share one brain|Take turns sleeping|Write poetry|One makes fakes and the other tries to spot them.|Generative_adversarial_network
What is an “AI winter”?|A time when funding and interest fall|A cooling system|A chess opening|Snow made by robots|There have been at least two.|AI_winter
What was Microsoft’s Tay, taken offline in 2016?|A Twitter chatbot|A search engine|A robot dog|A phone|Trolls taught it terrible things in under a day.|Tay_(chatbot)
What was Shakey in the late 1960s?|A mobile robot|A chess program|A spam filter|An earthquake detector|It could plan its own actions, slowly.|Shakey_the_robot
What does “fine-tuning” mean?|Training an existing model further|Cleaning the keyboard|Turning down the volume|Deleting a model|It is cheaper than starting from zero.|Fine-tuning_(deep_learning)
What is a prompt?|The input you give a model|The model’s battery|A bug report|A legal contract|Being clear helps. So does saying what you actually want.|Prompt_engineering
What does OCR turn into text?|Images of writing|Songs|Smells|Maps|It stands for optical character recognition.|Optical_character_recognition
What was the perceptron, built in the 1950s?|An early neural network|A type of battery|A satellite|A video game|Frank Rosenblatt’s machine learned to classify simple images.|Perceptron
Which company makes the CUDA platform used for much AI work?|Nvidia|Intel|Nokia|Sony|It opened graphics chips to general computing.|CUDA
What does NLP stand for in AI?|Natural language processing|New logic program|Neural light panel|Non-linear printing|It covers translation, chatbots and much more.|Natural_language_processing
What is an embedding?|Meaning stored as a list of numbers|A hidden camera|A type of cable|A password hint|Similar meanings end up close together.|Word_embedding
What does “open-weight” tell you about a model?|You can download its parameters|It is very light|It has no limits|It weighs nothing|It does not always mean the training data is public.|Large_language_model
What is computer vision about?|Understanding images|Better monitors|Glasses for robots|Faster typing|Your phone uses it to sort your photos.|Computer_vision
T: The term “artificial intelligence” dates from the 1950s.|The Dartmouth workshop took place in 1956.|Dartmouth_workshop
F: Chatbots always know when they are wrong.|They can be confidently mistaken, so check important facts.|Hallucination_(artificial_intelligence)
T: Checkers has been solved by computers.|With perfect play on both sides, it ends in a draw.|Chinook_(computer_program)
F: The Turing test measures how fast a computer is.|It asks whether a machine can pass as human in conversation.|Turing_test
T: GPUs were first made for graphics, not AI.|Researchers noticed the sums were very similar.|Graphics_processing_unit
F: The first chatbot appeared in the 2010s.|ELIZA was chatting in the 1960s.|ELIZA
#: In which year did ChatGPT launch?|2022|2000|2025|1||It arrived on 30 November.|ChatGPT
#: In which year was the Transformer paper published?|2017|1990|2025|1||Eight authors at Google wrote it.|Attention_Is_All_You_Need
#: How many billion parameters did GPT-3 have?|175|1|1000|35|billion|GPT-2 had 1.5 billion.|GPT-3
#: In which year did Deep Blue beat Garry Kasparov in a match?|1997|1970|2020|2||The rematch was held in New York.|Deep_Blue_versus_Garry_Kasparov
?: Which company created ChatGPT?|OpenAI/Open AI|It was founded in 2015.|OpenAI
?: What is the name of Apple’s voice assistant?|Siri|It arrived on the iPhone 4S in 2011.|Siri
?: What is the name of Amazon’s voice assistant?|Alexa|The name nods to the ancient Library of Alexandria.|Amazon_Alexa
?: The T in GPT stands for what?|Transformer/Transformers|It is also where your ladder ends.|Generative_pre-trained_transformer
?: Which three-letter chip, first made for graphics, powers most AI?|GPU/GPUs|It stands for graphics processing unit.|Graphics_processing_unit
>: Put these AI moments in order, oldest first|ELIZA|Deep Blue beats Kasparov|AlphaGo beats Lee Sedol|ChatGPT launches|1966, 1997, 2016 and 2022.|Timeline_of_artificial_intelligence
>: Put these assistants in order, oldest first|Siri|Alexa|Google Assistant|ChatGPT|2011, 2014, 2016 and 2022.|Virtual_assistant
>: Put the steps of making a model in order|Collect data|Train the model|Test the model|Release the model|Skipping step three is a popular mistake.|Machine_learning
>: Put these in order, smallest first|GPT-1|GPT-2|GPT-3|GPT-4|OpenAI never officially confirmed GPT-4’s size, but it is widely believed to be the largest here.|Generative_pre-trained_transformer
=: Match the model to its maker|Claude ~ Anthropic|Gemini ~ Google|Llama ~ Meta|GPT ~ OpenAI|All four are families of models.|Large_language_model
=: Match the AI to its game|Deep Blue ~ Chess|AlphaGo ~ Go|Watson ~ Jeopardy!|Chinook ~ Checkers|Chinook won a world title in 1994.|Artificial_intelligence_in_video_games
=: Match the term to its meaning|Prompt ~ What you ask|Token ~ A piece of text|Training ~ Learning from data|Inference ~ Producing an answer|Now you can survive any AI meeting.|Machine_learning
=: Match the person to the idea|Alan Turing ~ Imitation game|Joseph Weizenbaum ~ ELIZA|Frank Rosenblatt ~ Perceptron|John McCarthy ~ The name “AI”|They did all this between 1950 and 1966.|History_of_artificial_intelligence
`,
games: `
What colour is Pac-Man’s ghost Blinky?|Red|Blue|Orange|Pink|The others are Pinky, Inky and Clyde.|Ghosts_(Pac-Man)
Which company makes the PlayStation?|Sony|Nintendo|Sega|Atari|It began after a planned project with Nintendo fell apart.|PlayStation
What kind of animal is Sonic?|A hedgehog|A fox|A porcupine|A cat|His friend Tails is the fox.|Sonic_the_Hedgehog_(character)
What was Mario’s job in the original Donkey Kong?|Carpenter|Plumber|Chef|Doctor|He took up plumbing in Mario Bros.|Mario
Who is the hero of The Legend of Zelda?|Link|Zelda|Ganon|Epona|Zelda is the princess. This has started many arguments.|The_Legend_of_Zelda
Which game came in the box with most Wii consoles?|Wii Sports|Mario Kart|Zelda|Pokémon|Grandparents everywhere took up bowling.|Wii_Sports
What falls from the top in Tetris?|Blocks made of four squares|Fruit|Bubbles|Coins|They are called tetrominoes.|Tetris
Which handheld came with Tetris in many countries?|Game Boy|PSP|Game Gear|Nintendo DS|It helped sell the console to people of every age.|Game_Boy
What are you building with in Minecraft?|Blocks|Pipes|Cards|Magnets|Please do not dig straight down.|Minecraft
What does NPC stand for?|Non-player character|New power card|Next play choice|No points counted|They will repeat the same line forever.|Non-player_character
What does RPG stand for?|Role-playing game|Rapid play game|Real player group|Random point generator|Dungeons & Dragons inspired many of them.|Role-playing_video_game
Which game is set in a city called Rapture?|BioShock|Halo|Portal|Doom|It sits at the bottom of the ocean.|BioShock
Which game promised that there would be cake?|Portal|Half-Life|Minecraft|The Sims|The cake is a lie.|Portal_(video_game)
Who is the hero of Halo?|Master Chief|Solid Snake|Gordon Freeman|Duke Nukem|His rank and number are John-117.|Master_Chief_(Halo)
What is Lara Croft’s job?|Archaeologist|Pilot|Scientist|Detective|Very few archaeologists carry two pistols.|Lara_Croft
Which game series lets you control the lives of little people called Sims?|The Sims|SimCity|Civilization|Spore|Removing the pool ladder was a popular crime.|The_Sims
Which strategy game asks you to build an empire “to stand the test of time”?|Civilization|Age of Empires|StarCraft|Command & Conquer|One more turn, and then suddenly it is 3 a.m.|Civilization_(series)
What was the first commercially sold home video game console?|Magnavox Odyssey|Atari 2600|NES|Sega Genesis|It launched in 1972, with plastic overlays for your TV.|Magnavox_Odyssey
What was the Power Glove?|A Nintendo controller you wore|A boxing game|A Sega console|A repair tool|It looked amazing and barely worked.|Power_Glove
Which company made Angry Birds?|Rovio|King|Zynga|Supercell|The Finnish studio had already made dozens of games.|Angry_Birds
Which creature is number 25 in the Pokédex?|Pikachu|Bulbasaur|Charizard|Mewtwo|Bulbasaur is number 1.|Pikachu
Which game has teams hunting for an impostor on a spaceship?|Among Us|Fortnite|Overwatch|Fall Guys|It came out in 2018 and exploded in 2020.|Among_Us
Which arcade game had players defend Earth from rows of aliens in 1978?|Space Invaders|Galaga|Asteroids|Defender|The aliens sped up because fewer of them were left to draw.|Space_Invaders
Which hidden message is often called the first famous Easter egg?|A creator’s name in Adventure|A cow level in Diablo|A recipe in Pong|A phone number in Tetris|Warren Robinett hid it because Atari gave no credits.|Adventure_(1980_video_game)
What do you collect in Sonic games?|Rings|Coins|Stars|Bananas|Getting hit sends them flying everywhere.|Sonic_the_Hedgehog
What is the currency in Fortnite called?|V-Bucks|Gil|Rupees|Gold|Parents know this answer painfully well.|Fortnite
T: Doom has been made to run on a pregnancy test.|The programmer had to replace the display and the chip inside the case.|Doom_(1993_video_game)
F: Nintendo made the first video game console.|The Magnavox Odyssey came first, in 1972.|Magnavox_Odyssey
T: Minecraft is one of the best-selling video games ever made.|It has sold hundreds of millions of copies.|Minecraft
F: Sonic was created by Nintendo.|He was Sega’s answer to Mario.|Sonic_the_Hedgehog
T: Tetris was created in the Soviet Union.|Alexey Pajitnov made it in 1984 or 1985.|Tetris
F: Pac-Man’s ghosts all chase you in the same way.|Each one follows its own rules.|Ghosts_(Pac-Man)
#: In which year did the first PlayStation go on sale in Japan?|1994|1980|2010|2||It reached the rest of the world in 1995.|PlayStation_(console)
#: How many squares are in one Tetris piece?|4|1|10|0|squares|“Tetra” is Greek for four.|Tetromino
#: How many Pokémon were in the first games?|151|50|500|15|Pokémon|The last, Mew, was a secret.|Pokémon_Red,_Blue,_and_Yellow
#: In which year was Pong released?|1972|1960|1995|3||The test machine broke down because it was too full of coins.|Pong
#: Donkey Kong came out in which year?|1981|1965|2000|3||Shigeru Miyamoto designed it.|Donkey_Kong_(1981_video_game)
?: What is the name of Mario’s brother?|Luigi|He usually wears green.|Luigi
?: Which company created Sonic the Hedgehog?|Sega|The company stopped making consoles in 2001.|Sega
?: Which game has blocks, Creepers and Endermen?|Minecraft|The Creeper began as a pig model gone wrong.|Minecraft
?: Which Nintendo console, released in 2017, works on the TV and in your hands?|Switch/Nintendo Switch|Its first big game was Breath of the Wild.|Nintendo_Switch
?: Which yellow character eats dots in a maze?|Pac-Man/Pacman/Pac man|He first appeared in 1980.|Pac-Man
>: Put these consoles in order, oldest first|NES|Nintendo 64|Wii|Switch|1983 in Japan, 1996, 2006 and 2017.|Nintendo_video_game_consoles
>: Put these games in order, oldest first|Pong|Space Invaders|Pac-Man|Tetris|1972, 1978, 1980 and the mid-1980s.|History_of_video_games
>: Put these PlayStation consoles in order, oldest first|PlayStation|PlayStation 2|PSP|PlayStation 4|1994, 2000, 2004 and 2013.|PlayStation
>: Put these games in order, oldest first|Doom|The Sims|Minecraft|Fortnite|1993, 2000, 2011 and 2017.|History_of_video_games
=: Match the character to the game|Master Chief ~ Halo|Lara Croft ~ Tomb Raider|Link ~ Zelda|Kratos ~ God of War|Only one of them throws chickens around.|List_of_video_game_mascots
=: Match the console to its maker|Xbox ~ Microsoft|PlayStation ~ Sony|Game Boy ~ Nintendo|Dreamcast ~ Sega|Arguments about which is best continue to this day.|Video_game_console
=: Match the creator to the game|Shigeru Miyamoto ~ Donkey Kong|Alexey Pajitnov ~ Tetris|Will Wright ~ The Sims|Toru Iwatani ~ Pac-Man|Iwatani said a missing pizza slice inspired him.|List_of_video_game_designers
=: Match the term to its meaning|Boss ~ Tough enemy|Spawn ~ Appear in the game|Nerf ~ Make weaker|Lag ~ Annoying delay|“Nerf” comes from the soft foam toys.|Glossary_of_video_game_terms
`,
bugs: `
What does ransomware do?|Locks files and demands money|Speeds up games|Cleans your disk|Sends birthday cards|Backups are the best revenge.|Ransomware
What did the 2017 Equifax breach expose?|Personal data of millions of people|A new iPhone|A secret film|Nuclear codes|The company had missed a software patch.|2017_Equifax_data_breach
What was Log4Shell, found in 2021?|A flaw in a Java logging library|A seashell phone case|A new laptop|A Linux shell|A single line of text could take over a server.|Log4Shell
How did the 2020 SolarWinds attackers get in?|Through a poisoned software update|Through a window|By guessing “1234”|By post|Customers installed the trap themselves, trusting the vendor.|2020_United_States_federal_government_data_breach
What is social engineering?|Tricking people instead of machines|Designing social networks|Building bridges|Fixing group chats|The weakest link often has a name badge.|Social_engineering_(security)
What is a zero-day vulnerability?|A flaw nobody has had time to fix|A bug that lasts a day|A virus from the year 2000|A free trial|Defenders have had zero days to prepare.|Zero-day_vulnerability
What is a “white hat”?|An ethical hacker|A chef|A beginner coder|A type of firewall|They ask for permission first.|White_hat_(computer_security)
What does two-factor authentication add?|A second proof it’s you|A second password for friends|Two keyboards|Twice the adverts|A stolen password is then not enough.|Multi-factor_authentication
What does a keylogger record?|What you type|Your voice|Your location|Your heart rate|That includes passwords.|Keystroke_logging
What is a botnet?|A network of hijacked devices|A fishing tool|A robot football league|A chat app|The owners often have no idea.|Botnet
What did the Mirai malware mainly infect?|Cameras and home routers|Mainframes|Printers’ paper trays|Electric cars|Factory-set passwords made it easy.|Mirai_(malware)
What is SQL injection?|Sneaking database commands into input|A vaccine for servers|A way to speed up queries|A type of backup|Cleaning your inputs stops it.|SQL_injection
What destroyed $440 million of Knight Capital’s money in 45 minutes?|Faulty trading software|A bank robbery|A flood|A spelling mistake|Old code woke up in 2012 and began trading wildly.|Knight_Capital_Group
What was the Therac-25?|A radiation machine with deadly bugs|A fast computer|A virus|A robot arm|It became a key lesson in software safety.|Therac-25
What did the Pentium FDIV bug get wrong?|Some division sums|The date|Spelling|Colours|Replacing the chips cost Intel about $475 million.|Pentium_FDIV_bug
What did NASA’s Mariner 1 suffer from in 1962?|A tiny error in its instructions|A stowaway|A flat battery|A lost key|It is often blamed on a missing overbar, or “hyphen”.|Mariner_1
What will trouble some computers in the year 2038?|Their clocks will run out of numbers|The sun will be too bright|USB will expire|Passwords will end|Old 32-bit systems count seconds from 1970.|Year_2038_problem
What does “patching” mean?|Fixing software with an update|Covering your webcam|Sewing cables|Deleting old emails|Yes, you should restart your computer now.|Patch_(computing)
What was Pegasus, revealed in 2016?|Phone spyware|A flying robot|A game console|A password manager|It could infect some phones without a click.|Pegasus_(spyware)
What did the Cambridge Analytica scandal involve?|Misused Facebook data|A stolen telescope|A hacked exam|A broken bridge|Data on tens of millions of people was collected.|Facebook–Cambridge_Analytica_data_scandal
What is a honeypot in security?|A decoy to lure attackers|A jar of cookies|A password list|A sweet reward for staff|It lets defenders watch how attackers behave.|Honeypot_(computing)
What does “brute force” mean in hacking?|Trying every possibility|Kicking the computer|Shouting at IT|Stealing the hardware|Longer passwords make it hopeless.|Brute-force_attack
What is a rubber ducky, to a security tester?|A USB stick that types by itself|A bath toy|A lost password|A fake website|Never plug in a USB stick you found in a car park.|USB_flash_drive_security
Which country suffered major cyberattacks in 2007 after moving a statue?|Estonia|Iceland|Portugal|Norway|Banks, newspapers and government sites were knocked offline.|2007_cyberattacks_on_Estonia
What did hackers do to Sony Pictures in 2014?|Leaked films and emails|Renamed the studio|Stole its cameras|Deleted Spider-Man|The US government blamed North Korea.|2014_Sony_Pictures_hack
What caused Facebook to vanish from the internet for hours in October 2021?|A mistake in its network settings|A shark bite|A power cut|An unpaid bill|Staff reportedly struggled to get into the buildings to fix it.|2021_Facebook_outage
What is a “race condition”?|A bug that depends on timing|A fast computer|A gaming contest|A type of keyboard|It vanishes the moment you start looking.|Race_condition
T: Password managers are generally safer than reusing one password.|Reused passwords turn one leak into many.|Password_manager
F: Macs cannot get malware.|They are targeted less often, but not never.|MacOS_malware
T: A casino was reportedly hacked through a fish tank thermometer.|It was connected to the internet, as everything apparently must be.|Internet_of_things
F: Deleting a file always removes it from the disk straight away.|Often the space is only marked as free.|Data_recovery
T: The word “hacker” was not always an insult.|At MIT it meant a clever, playful programmer.|Hacker_culture
F: A longer password is easier to crack than a short one.|Every extra character multiplies the work.|Password_strength
#: In which year was the Heartbleed bug revealed?|2014|1995|2025|2||It even had its own logo.|Heartbleed
#: How many minutes did Knight Capital’s trading disaster last?|45|1|300|15|minutes|That is roughly $10 million a minute.|Knight_Capital_Group
#: In which year did the Morris worm spread?|1988|1970|2010|3||The internet had only tens of thousands of machines then.|Morris_worm
#: About how many million Windows devices did the 2024 CrowdStrike update crash?|8.5|1|50|3|million|Microsoft gave the estimate.|2024_CrowdStrike-related_IT_outages
?: What do we call malware that copies itself across networks? It’s also a garden animal.|Worm/Worms|Unlike a virus, it needs no host file.|Computer_worm
?: Which year was the “millennium bug” about?|2000/Y2K|The Y stands for year, 2 for two and K for thousand.|Year_2000_problem
?: What colour is Windows’ famous screen of death?|Blue|Microsoft switched to a black one in 2025.|Blue_screen_of_death
?: Email scams that “fish” for passwords are called what?|Phishing/Phish/Fishing|If it targets one person, it is “spear phishing”.|Phishing
?: What do you call a secret copy of your files, kept in case of disaster?|Backup/Back up/Back-up/Backups|One copy is no copies.|Backup
>: Put these attacks in order, oldest first|Morris worm|ILOVEYOU|Stuxnet|WannaCry|1988, 2000, 2010 and 2017.|Timeline_of_computer_viruses_and_worms
>: Put these passwords in order, weakest first|1234|monkey12|Tr1cky!Fox|correct-purple-tractor-cloud|Length beats cleverness.|Password_strength
>: How should a bug get fixed? Put it in order|Report it|Reproduce it|Fix it|Test it|The unofficial version begins with “works on my machine”.|Debugging
>: Put these disasters in order, oldest first|Mariner 1|Ariane 5|Mars Climate Orbiter|CrowdStrike outage|1962, 1996, 1999 and 2024.|List_of_software_bugs
=: Match the threat to what it does|Ransomware ~ Locks your files|Spyware ~ Watches you|Adware ~ Shows adverts|Trojan ~ Pretends to be useful|Collect all four. Actually, please don’t.|Malware
=: Match the hat to the hacker|White ~ Has permission|Black ~ Breaks the law|Grey ~ Somewhere between|Red team ~ Tests its own side|Old cowboy films inspired the colours.|Security_hacker
=: Match the disaster to its cause|Y2K ~ Two-digit years|Mars Climate Orbiter ~ Mixed units|Ariane 5 ~ Number too big|CrowdStrike ~ Bad update|All four were avoidable, which is the painful part.|List_of_software_bugs
=: Match the defence to its job|Firewall ~ Filters traffic|Antivirus ~ Finds malware|Encryption ~ Scrambles data|Backup ~ Restores files|You need more than one of them.|Computer_security
`,
names: `
Why is Apple called Apple?|Steve Jobs had visited an apple orchard|Newton was an investor|It came first in a spelling test|The office was in an orchard|He also thought it sounded fun and not intimidating.|Apple_Inc.
What does “Microsoft” combine?|Microcomputer and software|Micro and softball|Microscope and soft|Microwave and loft|It was once written “Micro-Soft”.|Microsoft
What does “modem” combine?|Modulator and demodulator|Modern and emblem|Mode and memory|Mobile and emperor|It turns data into signals and back again.|Modem
What does “pixel” combine?|Picture and element|Pixie and excel|Pick and cell|Piece and label|“Pix” was slang for pictures.|Pixel
What does “malware” combine?|Malicious and software|Mail and hardware|Male and aware|Mallet and ware|It covers viruses, worms and the rest.|Malware
What does “bit” come from?|Binary digit|Built-in text|A small bite|Basic item|Claude Shannon’s 1948 paper made it popular.|Bit
What does “emoji” mean in Japanese?|Picture character|Happy face|Electronic emotion|Small message|Any likeness to “emotion” is a coincidence.|Emoji
Why is the computer mouse called a mouse?|It looked like one with a tail|It squeaked|Its inventor was called Mouse|It was found by a cat|The cable was the tail.|Computer_mouse
What does “blog” come from?|Weblog|Big log|Block page|Bob’s log|Peter Merholz jokingly split it into “we blog”.|Blog
What does “vlog” stand for?|Video blog|Very long blog|Voice log|Viral log|Now it describes half the internet.|Vlog
What was Instagram’s app called before its relaunch?|Burbn|Snapgram|Pictr|Lomo|It was a check-in app, named after a founder’s taste in whiskey.|Instagram
What was Twitter’s early name, without vowels?|twttr|twtr|tweetr|twittr|Short names were useful for text messages.|Twitter
What does the name eBay come from?|Echo Bay|Electronic Bay|Easy Buy|Extra Bay|Echobay.com was already taken.|EBay
What does “Adobe” refer to?|A creek near a founder’s home|A type of font|A mountain|A famous painter|Adobe Creek ran behind John Warnock’s house.|Adobe_Inc.
What does “Cisco” come from?|San Francisco|Crisco|A founder’s dog|Computer Info Systems Co|Its logo hints at the Golden Gate Bridge.|Cisco
What does “Intel” come from?|Integrated Electronics|Intelligence|International Telephone|Inner Tel|The founders first thought of using their own names.|Intel
Which word gave Lego its name?|Danish for “play well”|Latin for “brick”|German for “small”|English for “leg”|It comes from “leg godt”.|Lego
Where does the name “Skype” come from?|Sky peer-to-peer|Skipping type|Skyline pipe|Estonian for “call”|It was first shortened to “Skyper”.|Skype
What does “captcha” play on?|Capture|Cap|Catch-up|Cappuccino|It is also a very stretched acronym.|CAPTCHA
Why is a “cookie” called that?|From “magic cookie”, a packet of data|A hungry programmer|Its round shape|It was first used by a bakery|Programmers already used “magic cookie” for passed-around data.|HTTP_cookie
What was BackRub?|An early name for Google search|A massage chair|A Yahoo game|A browser|It ranked pages by looking at their “back links”.|Google_Search
Which instrument or animal is the GNU project named after?|A gnu, the animal|A guitar|A gnat|A gong|Officially it means “GNU’s Not Unix”, which never ends.|GNU
What is Debian named after?|Its founder and his girlfriend|A town in France|A type of shoe|A Greek letter|Debra plus Ian.|Debian
Where does “spam”, the tinned food, get its name?|Probably “spiced ham”|A Spanish ham|Its inventor, Sam Pam|A street name|Hormel introduced it in 1937.|Spam_(food)
What is an “avatar” originally?|A Hindu god in earthly form|A Greek mask|A blue alien|A Roman coin|The word comes from Sanskrit.|Avatar
Which maths term comes from al-Khwarizmi’s name?|Algorithm|Algebra|Arithmetic|Average|“Algebra” comes from the title of one of his books.|Algorithm
What does “Amazon Alexa” hint at?|The Library of Alexandria|Alexander the Great|A founder’s cat|Alexander Graham Bell|The hard X sound also helps it hear its name.|Amazon_Alexa
T: Asus gets its name from Pegasus, the winged horse.|They dropped “Peg” to appear higher in alphabetical lists.|Asus
F: Nokia is named after a Finnish snowstorm.|It is named after a town.|Nokia
T: Samsung means “three stars” in Korean.|The founder wanted something big and lasting.|Samsung
F: Android is named after its inventor, Andrew Droid.|Co-founder Andy Rubin’s nickname was Android, because he loved robots.|Android_(operating_system)
T: Reddit’s name is a play on “read it”.|As in, “I read it on Reddit”.|Reddit
F: PDF stands for Printed Document File.|It means Portable Document Format.|PDF
T: The Amazon logo’s arrow points from A to Z.|It also looks like a smile.|Amazon_(company)
#: A googol is 1 followed by how many zeros?|100|10|1000|5|zeros|A nine-year-old boy came up with the word.|Googol
#: In which year was Apple founded?|1976|1950|2000|2||It was set up on April Fools’ Day.|Apple_Inc.
#: How many letters are in the full name of the A in ASCII?|8|1|20|0|letters|A is for American, in American Standard Code for Information Interchange.|ASCII
#: In which year did Emoji get its first “Word of the Year” from Oxford?|2015|1995|2025|2||The winner was the “tears of joy” face.|Face_with_Tears_of_Joy_emoji
?: What does the “e” in “email” stand for?|Electronic|Some newspapers kept the hyphen for decades.|Email
?: Which fruit company did the Beatles’ record label argue with over a name?|Apple|The Beatles’ company was Apple Corps.|Apple_Corps_v_Apple_Computer
?: What does the U in USB stand for?|Universal|And yet it never fits the first time.|USB
?: What does the P in PDF stand for?|Portable|Adobe introduced the format in 1993.|PDF
?: Which river shares its name with the biggest online shop?|Amazon/The Amazon|Bezos wanted a name that sounded huge and started with A.|Amazon_(company)
>: Put these Android versions in order, oldest first|Cupcake|Donut|KitKat|Oreo|They went up the alphabet, one dessert at a time.|Android_version_history
>: Put these company names in alphabetical order by their old names: BackRub, Burbn, Cadabra, Jerry’s Guide|Google|Instagram|Amazon|Yahoo|This one rewards both memory and patience.|List_of_company_name_etymologies
>: Put these words in order of age, oldest first|Algorithm|Robot|Pixel|Selfie|From medieval Latin to the 2000s.|Lists_of_etymologies
>: Put these macOS names in order, oldest first|Cheetah|Tiger|Yosemite|Ventura|Big cats first, then places in California.|MacOS_version_history
=: Match the company to its old name|Google ~ BackRub|Amazon ~ Cadabra|Instagram ~ Burbn|Yahoo ~ Jerry’s Guide|First drafts are allowed to be bad.|List_of_company_name_etymologies
=: Match the word to its parts|Modem ~ Modulator + demodulator|Pixel ~ Picture + element|Bit ~ Binary + digit|Blog ~ Web + log|Programmers love a shortcut.|Blend_word
=: Match the name to its meaning|Ubuntu ~ Humanity to others|Wiki ~ Quick|Lego ~ Play well|Samsung ~ Three stars|Zulu, Hawaiian, Danish and Korean.|List_of_company_name_etymologies
=: Match the letters to the words|CPU ~ Central processing unit|RAM ~ Random-access memory|GUI ~ Graphical user interface|SSD ~ Solid-state drive|Say “gooey” and people will nod.|List_of_computing_and_IT_abbreviations
`,
india: `
Which organisation launches India’s space rockets?|ISRO|DRDO|BARC|HAL|It was founded in 1969.|ISRO
Which city is often called the Silicon Valley of India?|Bengaluru|Jaipur|Kochi|Lucknow|The traffic is world-class too.|Bengaluru
What does IIT stand for?|Indian Institutes of Technology|Indian Internet Team|International Institute of Teaching|Indian IT Trust|The first opened at Kharagpur in 1951.|Indian_Institutes_of_Technology
What was Mangalyaan sent to study?|Mars|Venus|The Sun|Jupiter|India reached Mars orbit on its first try, in 2014.|Mars_Orbiter_Mission
What does Aditya-L1 study?|The Sun|The Moon|Mars|Comets|Aditya is a name for the Sun.|Aditya-L1
Which company did Sachin Bansal and Binny Bansal found?|Flipkart|Paytm|Ola|Zomato|They share a surname but are not related.|Flipkart
Which company bought most of Flipkart in 2018?|Walmart|Amazon|Alibaba|Google|The deal was worth about $16 billion.|Flipkart
What did Zomato start as?|A restaurant menu website|A taxi app|A farm|A bank|It was first called Foodiebay.|Zomato
Who founded Paytm?|Vijay Shekhar Sharma|Ritesh Agarwal|Nandan Nilekani|Deepinder Goyal|The name is short for “Pay Through Mobile”.|Paytm
Who founded OYO as a teenager?|Ritesh Agarwal|Bhavish Aggarwal|Kunal Shah|Nithin Kamath|He received a Thiel Fellowship, which pays people to skip college.|Oyo_Rooms
What does Zerodha offer?|Stock trading|Food delivery|Cab rides|Dating|Its name mixes “zero” with “rodha”, Sanskrit for barrier.|Zerodha
Which company launched 4G across India with very cheap data in 2016?|Jio|Airtel|BSNL|Idea|Streaming at family dinners was never the same.|Jio
Which Indian-born engineer became CEO of Microsoft in 2014?|Satya Nadella|Sundar Pichai|Shantanu Narayen|Arvind Krishna|He was born in Hyderabad and loves cricket.|Satya_Nadella
Which Indian-born engineer became CEO of IBM in 2020?|Arvind Krishna|Satya Nadella|Ajay Banga|Parag Agrawal|He studied at IIT Kanpur.|Arvind_Krishna
Shantanu Narayen became CEO of which company in 2007?|Adobe|Oracle|Cisco|Intel|He was born in Hyderabad.|Shantanu_Narayen
Who led the Aadhaar project as first chair of UIDAI?|Nandan Nilekani|N. R. Narayana Murthy|Azim Premji|Ratan Tata|He had co-founded Infosys.|Nandan_Nilekani
What does UIDAI issue?|Aadhaar numbers|Passports|Driving licences|SIM cards|It stands for Unique Identification Authority of India.|Unique_Identification_Authority_of_India
What is DigiLocker for?|Storing official documents|Locking your phone|Saving games|Online lockers at stations|It means one less folder to lose.|DigiLocker
What is FASTag used for?|Paying road tolls|Fast food|Express courier|School attendance|It uses a radio tag on your windscreen.|FASTag
What does IRCTC sell?|Train tickets|Insurance|Laptops|Film tickets|Tatkal booking is India’s true national sport.|Indian_Railway_Catering_and_Tourism_Corporation
What was Koo?|An Indian rival to Twitter|A pigeon-tracking app|A bank|A game|It closed in 2024.|Koo_(social_network)
What was the Simputer?|A low-cost Indian handheld computer|A chess computer|A satellite|A cooking robot|Designers in Bengaluru built it for people new to computers.|Simputer
Which software company did Sridhar Vembu co-found?|Zoho|Wipro|Freshworks|Mindtree|He moved to a village in Tamil Nadu and kept running it.|Sridhar_Vembu
What is Digital India?|A government campaign launched in 2015|A 1980s TV show|A Bollywood film|A cricket league|It covers internet access, services and digital skills.|Digital_India
In which city is the headquarters of TCS?|Mumbai|Chennai|Pune|Delhi|Tata Consultancy Services began in 1968.|Tata_Consultancy_Services
What did Vikram Sarabhai help to start?|India’s space programme|Indian Railways|Bollywood|The IPL|Chandrayaan’s Vikram lander is named after him.|Vikram_Sarabhai
What is Bhashini?|A government language-translation platform|A satellite|A phone brand|A payment app|It aims to make digital services work in many Indian languages.|Digital_India
T: An Indian rocket launched 104 satellites in one go in 2017.|It set a world record at the time.|PSLV-C37
F: Chandrayaan-2’s lander touched down safely in 2019.|It crashed, but the orbiter kept working. Chandrayaan-3 succeeded in 2023.|Chandrayaan-2
T: ISRO once moved a satellite on a bullock cart.|The APPLE satellite needed a vehicle with no metal body for a test.|Ariane_Passenger_Payload_Experiment
F: UPI works only with one bank.|It connects hundreds of them.|Unified_Payments_Interface
T: ISRO’s early rocket parts were carried by bicycle.|The launch site at Thumba also used a church as its office.|Thumba_Equatorial_Rocket_Launching_Station
F: Wipro began in the 1990s.|It was founded in 1945, before independence.|Wipro
T: India banned TikTok in 2020.|Dozens of other Chinese apps went at the same time.|TikTok
#: In which year did UPI launch?|2016|1995|2025|1||It now handles billions of payments a month.|Unified_Payments_Interface
#: In which year was ISRO founded?|1969|1940|2000|3||It was formed on Independence Day.|ISRO
#: In which year was Infosys founded?|1981|1960|2010|2||Seven engineers started it with very little money.|Infosys
#: India’s phone country code is +?|91|1|200|0||Pakistan is +92 and the UK is +44.|Telephone_numbers_in_India
#: In which year did Chandrayaan-3 land on the Moon?|2023|2000|2025|1||The date, 23 August, is now National Space Day.|Chandrayaan-3
?: Type the three letters of India’s instant payment system.|UPI|Even the chai stall takes it.|Unified_Payments_Interface
?: What is the surname of Google’s Indian-born CEO?|Pichai/Sundar Pichai|He grew up in Chennai.|Sundar_Pichai
?: Which planet did Mangalyaan orbit?|Mars|The whole mission cost less than some space films.|Mars_Orbiter_Mission
?: Which city is home to both Infosys and Wipro?|Bengaluru/Bangalore|Both moved or grew there in the 1980s.|Bengaluru
?: What is the name of India’s 12-digit identity number?|Aadhaar/Aadhar/Adhaar/Adhar|The word means “foundation” or “base”.|Aadhaar
>: Put these Indian space missions in order, oldest first|Aryabhata|Chandrayaan-1|Mangalyaan|Chandrayaan-3|1975, 2008, 2013 and 2023.|Indian_space_programme
>: Put these companies in order, oldest first|Wipro|TCS|Infosys|Flipkart|1945, 1968, 1981 and 2007.|Information_technology_in_India
>: Put these Indian milestones in order, oldest first|PARAM 8000 supercomputer|UIDAI is set up|UPI launches|Chandrayaan-3 lands|1991, 2009, 2016 and 2023.|Digital_India
>: Put these Indian start-ups in order, oldest first|Flipkart|Zomato|Paytm|OYO|2007, 2008, 2010 and 2013.|Startup_India
=: Match the founder to the company|Azim Premji ~ Wipro|Nithin Kamath ~ Zerodha|Deepinder Goyal ~ Zomato|Sridhar Vembu ~ Zoho|Premji inherited the family firm and transformed it.|Information_technology_in_India
=: Match the leader to the company|Satya Nadella ~ Microsoft|Sundar Pichai ~ Google|Shantanu Narayen ~ Adobe|Arvind Krishna ~ IBM|WhatsApp groups never let you forget it.|Indian_diaspora
=: Match the service to its job|UPI ~ Payments|FASTag ~ Tolls|DigiLocker ~ Documents|IRCTC ~ Train tickets|All four live on most Indian phones.|Digital_India
=: Match the mission to its target|Chandrayaan ~ Moon|Mangalyaan ~ Mars|Aditya-L1 ~ Sun|Gaganyaan ~ People in orbit|Gaganyaan is India’s crewed spaceflight programme.|Gaganyaan
`,
helpdesk: `
What is the most famous piece of IT advice?|Turn it off and on again|Buy a new one|Blow on it|Ask your nephew|Restarting clears out whatever was stuck.|Reboot
What does Ctrl + Z do?|Undo|Zoom|Close the window|Print|If only it worked on texts.|Undo
What does Ctrl + C do in a terminal?|Stops the running program|Copies text|Clears the screen|Closes the lid|It sends an interrupt signal.|Control-C
What does BCC mean in email?|Blind carbon copy|Big company circle|Before closing chat|Back-up copy chain|It hides recipients from each other.|Blind_carbon_copy
What does HTTP status 200 mean?|OK|Not found|Forbidden|Try again|It is the one nobody ever notices.|List_of_HTTP_status_codes
What does HTTP status 403 mean?|Forbidden|Created|Too slow|Moved|The server understood you. It just said no.|HTTP_403
What does HTTP status 503 mean?|Service unavailable|Success|Found|Bad gateway|The server is overloaded or having a lie down.|List_of_HTTP_status_codes
What does status 429 mean?|Too many requests|Not found|Payment required|Moved|In other words, calm down.|List_of_HTTP_status_codes
What does “ping” test?|Whether a machine answers|Your Wi-Fi password|Disk space|Screen colours|It is named after the sound of sonar.|Ping_(networking_utility)
Which Linux command lists files?|ls|dir only|show|open|Add -a to see the hidden ones.|Ls
Which Linux command changes folder?|cd|mv|go|jump|With no folder named, it takes you home.|Cd_(command)
What does “rm” do on Linux?|Removes files|Renames files|Reads mail|Restarts|There is no recycle bin. Good luck.|Rm_(Unix)
What does “chmod” change?|File permissions|The wallpaper|The password|The clock|Typing 777 is not a security strategy.|Chmod
What does “grep” do?|Searches text|Grabs screenshots|Groups windows|Repairs disks|The name comes from an editor command: g/re/p.|Grep
Which language is the default on many Linux terminals?|Bash|Latin|Word|Paint|It stands for Bourne-Again Shell.|Bash_(Unix_shell)
What is “technical debt”?|The cost of quick fixes later|An unpaid phone bill|A laptop on hire|A missing cable|You always pay it back, with interest.|Technical_debt
What is a “sprint” in Scrum?|A short, fixed period of work|A race to the lift|A quick meeting|A deadline nobody agreed|It lasts a month at most.|Scrum_(software_development)
What does SLA stand for?|Service-level agreement|Slow laptop alert|Software licence app|System login area|It is the promise people quote at you when things break.|Service-level_agreement
What is the “happy path”?|When everything goes right|The way to the canteen|A music playlist|A fast cable|Users will not follow it.|Happy_path
What does “legacy system” politely mean?|Old but still needed|Award-winning|Brand new|Inherited money|Nobody dares switch it off.|Legacy_system
What is “scope creep”?|A project growing without control|A spider in the server room|A slow microscope|A spy app|It begins with “just one small thing”.|Scope_creep
What is a “daemon” on Unix?|A background program|A virus|An angry user|A game boss|The name is inspired by Maxwell’s demon.|Daemon_(computing)
What is /dev/null?|A place where data vanishes|A developer’s home|A broken disk|A login page|Send your complaints there.|Null_device
What does “LGTM” mean in a code review?|Looks good to me|Let’s go to Mars|Last green test marker|Long gone, thanks mate|Sometimes it means “I did not read this”.|Code_review
What should you never do on a Friday afternoon?|Deploy to production|Drink water|Back up files|Say goodbye|Your weekend will thank you.|Software_deployment
What does RTFM politely suggest?|Read the manual|Restart the main frame|Run the first module|Return to file manager|The F is usually described as “fine”.|RTFM
What does an “ID-10-T error” really mean?|The user made a mistake|The disk is full|The network is down|Error number ten|Write it down without the dashes.|User_error
T: The first IBM PCs had a key whose job confuses people to this day: Scroll Lock.|It was meant for moving around text with the arrow keys.|Scroll_Lock
F: Closing background apps all day always saves your phone’s battery.|Reopening them can use more power.|Mobile_operating_system
T: A typo can take down part of the internet.|In 2017 one mistyped command knocked out a chunk of Amazon’s cloud storage.|Amazon_S3
F: Emptying the recycle bin makes your computer much faster.|It mostly just frees up disk space.|Trash_(computing)
T: “123456” regularly tops lists of the most common passwords.|Please do not use it.|List_of_the_most_common_passwords
F: You must always “safely eject” a USB stick or it will explode.|You might lose data, but your hand will be fine.|USB_flash_drive
#: Which HTTP status code means “Internal Server Error”?|500|100|600|0||For once, it is not your fault.|List_of_HTTP_status_codes
#: How many minutes is a classic stand-up meeting meant to last?|15|1|60|3|minutes|Standing is meant to keep it short. It does not work.|Stand-up_meeting
#: SSH uses which port by default?|22|1|500|0||Its creator asked for the number in an email, and got it.|Secure_Shell
#: How many minutes does a classic Pomodoro work session last?|25|5|90|5|minutes|It is named after a tomato-shaped kitchen timer.|Pomodoro_Technique
#: “Five nines” uptime allows about how many minutes of downtime a year?|5|0|500|15|minutes|99.999% leaves you about 5 minutes and 15 seconds.|High_availability
?: Finish the error: 404 Not ___|Found|There is a legend about a Room 404 at CERN. It is not true.|HTTP_404
?: Which key, usually top left, gets you out of trouble?|Escape/Esc|Bob Bemer is credited with adding it.|Esc_key
?: Which bath toy do programmers explain their code to?|Duck/Rubber duck|It never judges.|Rubber_duck_debugging
?: Which Linux word means “do this as the administrator”?|Sudo|It is short for “superuser do”.|Sudo
?: Which keys copy text on Windows? Type it like “Ctrl + X”.|Ctrl + C/Ctrl C/Control C/Control + C/Ctrl-C|Larry Tesler popularised cut, copy and paste.|Cut,_copy,_and_paste
>: The computer won’t start. Put the checks in a sensible order|Is it plugged in?|Is it switched on?|Is the screen connected?|Open the case|You would be amazed how often step one wins.|Troubleshooting
>: Put these status codes in numerical order|OK|Moved permanently|Not found|Server error|200, 301, 404 and 500.|List_of_HTTP_status_codes
>: Put a typical software release in order|Plan|Build|Test|Release|Step five is “apologise”.|Systems_development_life_cycle
>: Put these Windows versions in order, oldest first|Windows 95|Windows XP|Windows 7|Windows 10|There was no Windows 9.|List_of_Microsoft_Windows_versions
=: Match the code to its meaning|200 ~ OK|404 ~ Not found|418 ~ I’m a teapot|500 ~ Server error|Frame this and hang it in the office.|List_of_HTTP_status_codes
=: Match the command to its job|ls ~ List files|cd ~ Change folder|cp ~ Copy|mv ~ Move|Vowels were expensive in the 1970s.|List_of_Unix_commands
=: Match the shortcut to its job|Ctrl + S ~ Save|Ctrl + V ~ Paste|Ctrl + Z ~ Undo|Alt + F4 ~ Close|Someone will tell you Alt + F4 is a cheat code. It is not.|Table_of_keyboard_shortcuts
=: Match what they say to what they mean|It works on my machine ~ Not my problem|Quick question ~ Not quick|Let’s circle back ~ No|Minor change ~ Full rewrite|A free translation service.|Office_humor
`,
emoji: `
🪟🔟 Which system is this?|Windows 10|Windows 7|macOS|Linux|Microsoft once called it the last version of Windows. It wasn’t.|Windows_10
🐧💻 Which system is this?|Linux|Android|ChromeOS|Unix|Tux the penguin is the mascot.|Linux
🍎⌚ Which gadget is this?|Apple Watch|Fitbit|iPod|AirTag|It went on sale in 2015.|Apple_Watch
🐦➡️❌ Which rebrand is this?|Twitter to X|Skype to Teams|Hangouts to Chat|Vine to TikTok|It happened in July 2023.|Twitter
👻📸 Which app is this?|Snapchat|Ghostbusters Go|Instagram|BeReal|The ghost is called Ghostface Chillah.|Snapchat
🎵⏰ Which app is this?|TikTok|Spotify|SoundCloud|Shazam|Think of the sound a clock makes.|TikTok
📦😊➡️ Which shop is this?|Amazon|eBay|Flipkart|Etsy|The arrow in the logo is also a smile.|Amazon_(company)
🔴▶️ Which site is this?|YouTube|Netflix|Vimeo|Twitch|Its first video was filmed at a zoo.|YouTube
🟢🎧 Which app is this?|Spotify|WhatsApp|Deezer|Tidal|It began in Stockholm.|Spotify
🟢📞💬 Which app is this?|WhatsApp|Telegram|Signal|Skype|It was founded in 2009 by two former Yahoo workers.|WhatsApp
🅰️🐦😡 Which game is this?|Angry Birds|Flappy Bird|Duck Hunt|Crossy Road|The pigs started it.|Angry_Birds
🍬💥 Which game is this?|Candy Crush|Cut the Rope|Cookie Clicker|Bejeweled|King launched it in 2012.|Candy_Crush_Saga
🔑🔒✍️ What keeps messages private?|Encryption|Compression|Caching|Formatting|Only someone with the key can read them.|Encryption
☁️💾 Where are your files?|Cloud storage|On a floppy|In RAM|On a kite|It is somebody else’s computer.|Cloud_storage
🧠🕸️ What is this?|Neural network|Brain fog|Spider robot|World Wide Web|It is behind most modern AI.|Neural_network_(machine_learning)
⛓️🧱 What technology is this?|Blockchain|Firewall|Minecraft|Supply chain|Each block holds a fingerprint of the one before.|Blockchain
🪙⛏️ What is this?|Crypto mining|Gold rush game|Data entry|Coin collecting|It can use as much electricity as a country.|Bitcoin
🐘🗄️ Which database is this?|PostgreSQL|MySQL|MongoDB|SQLite|The elephant is called Slonik.|PostgreSQL
🐬🗄️ Which database is this?|MySQL|PostgreSQL|Oracle|Redis|The dolphin is called Sakila.|MySQL
🍃🗄️ Which database is this?|MongoDB|Redis|MySQL|Firebase|Its name comes from “humongous”.|MongoDB
☕♨️ Which language is this?|Java|Python|Ruby|Rust|The logo is a steaming cup.|Java_(programming_language)
💎🚂 Which web framework is this?|Ruby on Rails|Django|Laravel|Express|It came out of a project management app called Basecamp.|Ruby_on_Rails
🦀⚙️ Which language is this?|Rust|Crab|C|Go|Its unofficial mascot is Ferris the crab.|Rust_(programming_language)
🐹🏃 Which language is this?|Go|Swift|Rust|Dart|The gopher mascot was drawn by Renée French.|Go_(programming_language)
🤗 Which AI company is this?|Hugging Face|OpenAI|Anthropic|DeepMind|It really is named after the emoji.|Hugging_Face
🧑‍💻🦆 What is this coder doing?|Rubber duck debugging|Duck hunting|Using DuckDuckGo|Taking a bath|Explaining a problem often solves it.|Rubber_duck_debugging
🦆🦆➡️ Which search engine is this?|DuckDuckGo|Bing|Ask Jeeves|Ecosia|It promises not to track you.|DuckDuckGo
🌳🔍 Which search engine is this?|Ecosia|Google|Yahoo|Baidu|It uses its profits to plant trees.|Ecosia
📶🏠 What is this?|Home Wi-Fi|Bluetooth speaker|Satellite TV|A smart bulb|And the password is on the back of the router.|Wi-Fi
🚗🤖 What is this?|Self-driving car|Car wash|Transformers|Robot vacuum|They have been “nearly ready” for years.|Self-driving_car
🔋🚗⚡ Which carmaker is named after this inventor?|Tesla|Ford|Edison|Volta|Nikola Tesla never saw one, of course.|Tesla,_Inc.
🥽🌍 What is this?|Virtual reality|Swimming|Augmented maps|3D printing|You will bump into furniture.|Virtual_reality
🖨️🧊 What is this?|3D printer|Frozen printer|Photocopier|Ice maker|It builds objects one layer at a time.|3D_printing
?: 🐍💻 Type the programming language.|Python|It is named after comedians, not the snake.|Python_(programming_language)
?: 🍎📱 Type the gadget.|iPhone/Apple iPhone|It arrived in 2007.|IPhone
?: 🤖📱🟢 Type the phone system.|Android|The green robot is known as the Bugdroid.|Android_(operating_system)
?: 🐱🐙 Type the website where coders share code.|GitHub/Git hub|The Octocat is its mascot.|GitHub
?: 📘👍 Type the social network.|Facebook/FB|The Like button arrived in 2009.|Facebook
?: 📷🌈 Type the photo app.|Instagram/Insta|Its first logo was an old-style camera with a rainbow stripe.|Instagram
?: 🎮🍄👨‍🔧 Type the character.|Mario/Super Mario|It’s-a him.|Mario
?: ₿ Type the currency.|Bitcoin/BTC|Nobody knows who Satoshi Nakamoto really is.|Bitcoin
=: Match the emoji to the app|👻 ~ Snapchat|🐦 ~ Twitter|📌 ~ Pinterest|💼 ~ LinkedIn|One of them is agree-and-share.|List_of_social_networking_services
=: Match the emoji to the language|🐍 ~ Python|☕ ~ Java|💎 ~ Ruby|🦀 ~ Rust|Programmers do love a mascot.|List_of_programming_languages
=: Match the emoji to the threat|🐴 ~ Trojan|🐛 ~ Worm|🎣 ~ Phishing|🕵️ ~ Spyware|A zoo you do not want to visit.|Malware
=: Match the emoji to the database|🐘 ~ PostgreSQL|🐬 ~ MySQL|🍃 ~ MongoDB|🪶 ~ SQLite|An elephant never forgets, which helps.|Database
=: Match the emoji to the game|🟡 ~ Pac-Man|🦔 ~ Sonic|🍄 ~ Super Mario|🧱 ~ Tetris|Press start to feel old.|History_of_video_games
>: Put these phones in order, oldest first|☎️ Landline|📟 Pager|📱 Smartphone|⌚ Smartwatch|From the 1800s to the 2010s, roughly.|History_of_mobile_phones
>: Put these in order of storage, smallest first|💾 Floppy disk|💿 CD|📀 DVD|🗄️ Data centre|1.44 MB, about 700 MB, 4.7 GB, and a lot.|Computer_data_storage
T: 😂 was once Oxford’s Word of the Year.|It won in 2015, to the fury of people who like words.|Face_with_Tears_of_Joy_emoji
F: 📅 Apple’s calendar emoji shows a random date.|It shows July 17, when Apple announced its iCal app. The date became World Emoji Day.|World_Emoji_Day
`,
myths: `
T: The first computer programmers were often women.|Programming was once seen as clerical work.|Women_in_computing
F: Bill Gates said “640K ought to be enough for anybody.”|He has denied it, and nobody has found proof.|Bill_Gates
F: Al Gore said he invented the internet.|He said he “took the initiative in creating” it, talking about funding laws he backed.|Al_Gore_and_information_technology
T: Email is older than the World Wide Web.|By about two decades.|Email
F: More megapixels always mean better photos.|The lens, sensor and software matter too.|Pixel
F: A magnet on your phone will wipe its memory.|Phones use flash storage, which is not magnetic.|Flash_memory
T: Old magnetic hard drives can be damaged by very strong magnets.|A fridge magnet will not do it, though.|Degaussing
F: You must fully drain a modern phone battery before charging it.|Lithium-ion batteries prefer to avoid being empty.|Lithium-ion_battery
T: Extreme heat shortens the life of a phone battery.|Keep it off the dashboard.|Lithium-ion_battery
F: Macs are immune to viruses.|There is malware for every popular system.|MacOS_malware
T: The QWERTY layout dates from the age of typewriters.|It was in use by the 1870s.|QWERTY
F: Computers today use decimal numbers inside.|Nearly all use binary.|Binary_number
T: Some early computers worked in decimal.|ENIAC was one of them.|ENIAC
F: The first computer virus was created to steal money.|Early ones were experiments and pranks.|Computer_virus
T: One of the first viruses for personal computers was spread by two brothers in Pakistan.|Brain, from 1986, even included their phone numbers.|Brain_(computer_virus)
F: Steve Jobs invented the computer mouse.|Douglas Engelbart’s team made the first one in the 1960s.|Computer_mouse
T: The inventor of the mouse earned very little from it.|The patent ran out before mice became common.|Douglas_Engelbart
F: The iPhone was the first smartphone.|IBM’s Simon had a touchscreen and apps in 1994.|IBM_Simon
T: A phone with a touchscreen and email was sold in 1994.|It was the IBM Simon.|IBM_Simon
F: 5G spreads viruses.|Viruses do not travel on radio waves.|Misinformation_related_to_5G_technology
T: Wi-Fi uses radio waves.|It uses some of the same frequencies as a microwave oven, at far lower power.|Wi-Fi
F: The Great Wall of China is easy to see from the Moon with the naked eye.|It is not visible from there at all.|Great_Wall_of_China
T: Hedy Lamarr, a film star, co-invented a radio technique.|Her wartime frequency-hopping idea is related to methods used in wireless today.|Hedy_Lamarr
T: The first 1-gigabyte-class hard drive was the size of a fridge.|IBM’s 3380 from 1980 stood as tall as a person.|History_of_hard_disk_drives
F: Deleting an app always deletes your account.|You usually have to ask for that separately.|Uninstaller
T: The first YouTube video shows a man at a zoo.|Co-founder Jawed Karim talks about elephants for 19 seconds.|Me_at_the_zoo
F: Facebook was the first social network.|SixDegrees, Friendster and MySpace came earlier.|Social_networking_service
T: MySpace was once more popular than Google in the US.|It was the most visited site there in 2006.|Myspace
F: Wikipedia is written by paid experts.|Volunteers write almost all of it.|Wikipedia
T: Google once bought YouTube for over a billion dollars.|It paid $1.65 billion in 2006.|YouTube
F: The dark web is bigger than the rest of the internet.|It is a small corner. The “deep web”, which includes your inbox, is the huge part.|Dark_web
T: Your email inbox is part of the “deep web”.|Search engines cannot reach it.|Deep_web
F: Emojis were invented by Apple.|They grew up on Japanese phones in the late 1990s.|Emoji
T: The QR code was invented for tracking car parts.|A Toyota supplier created it in 1994.|QR_code
F: “Wireless” charging needs no wires at all.|The charging pad still plugs into the wall.|Inductive_charging
T: The world’s first text message said “Merry Christmas”.|It was sent in the UK in December 1992.|SMS
F: Text messages were limited to 160 characters by law.|An engineer decided it was enough for most messages.|SMS
T: The first mobile phone call from a handheld phone was made to a rival.|Motorola’s Martin Cooper rang his competitor at Bell Labs in 1973.|Martin_Cooper_(inventor)
F: Closing your laptop lid shuts it down completely.|It usually just sleeps.|Sleep_mode
T: The Firefox logo is a fox wrapped around a globe.|Although “firefox” is also a name for the red panda.|Firefox
F: Amazon started out selling electronics.|It began with books.|Amazon_(company)
T: Sony started out making a rice cooker that did not work well.|It either burned the rice or left it raw.|Sony
F: The PlayStation was Nintendo’s idea of a joke.|Sony and Nintendo really were developing a console together before it fell apart.|Super_NES_CD-ROM
T: Nintendo is older than sliced bread.|Nintendo dates from 1889. Machine-sliced bread went on sale in 1928.|Nintendo
T: A single Google search uses more computing power than the whole Apollo programme had in flight.|Google itself made a similar claim in 2012.|Apollo_Guidance_Computer
F: Robots are banned from lying by law.|Asimov’s famous laws are fiction, and say nothing about lying.|Three_Laws_of_Robotics
T: The Three Laws of Robotics come from science fiction.|Isaac Asimov introduced them in a 1942 story.|Three_Laws_of_Robotics
F: Quantum computers are simply faster versions of your laptop.|They help with certain problems, not everyday tasks.|Quantum_computing
T: CDs were sized so that they could hold over an hour of music.|The 74-minute limit is often linked to Beethoven’s Ninth Symphony.|Compact_disc
F: The save icon is a picture of a memory card.|It is a floppy disk.|Floppy_disk
`,
time: `
Wikipedia launched|2001|Wikipedia
Facebook launched|2004|Facebook
YouTube was founded|2005|YouTube
Twitter launched|2006|Twitter
Instagram launched|2010|Instagram
The first iPod went on sale|2001|IPod
The first iPad went on sale|2010|IPad
The first Kindle went on sale|2007|Amazon_Kindle
Windows 95 was released|1995|Windows_95
Windows XP was released|2001|Windows_XP
Windows 10 was released|2015|Windows_10
The Game Boy was released|1989|Game_Boy
The first Xbox was released|2001|Xbox_(console)
The Nintendo Wii was released|2006|Wii
The Nintendo Switch was released|2017|Nintendo_Switch
Pokémon Go was released|2016|Pokémon_Go
Space Invaders was released|1978|Space_Invaders
The first Tomb Raider game was released|1996|Tomb_Raider_(1996_video_game)
Sputnik 1 was launched|1957|Sputnik_1
Humans first walked on the Moon|1969|Apollo_11
The Hubble Space Telescope was launched|1990|Hubble_Space_Telescope
Sony released the first Walkman|1979|Walkman
The first commercial CD players went on sale|1982|CD_player
The DVD format was launched in Japan|1996|DVD
The first handheld mobile phone call was made|1973|Martin_Cooper_(inventor)
The first text message was sent|1992|SMS
The first camera phone with a colour screen, the J-SH04, was sold|2000|Camera_phone
The first BlackBerry device was released|1999|BlackBerry
Siri arrived on the iPhone|2011|Siri
Amazon’s Alexa was introduced|2014|Amazon_Alexa
Tesla, the car company, was founded|2003|Tesla,_Inc.
Uber was founded|2009|Uber
Airbnb was founded|2008|Airbnb
X.com renamed itself PayPal|2001|PayPal
Netflix started streaming|2007|Netflix
Gmail launched|2004|Gmail
Google Maps launched|2005|Google_Maps
Skype launched|2003|Skype
LinkedIn launched|2003|LinkedIn
Reddit was founded|2005|Reddit
Dolly the cloned sheep was born|1996|Dolly_(sheep)
The QR code was invented|1994|QR_code
USB 1.0 was released|1996|USB
The first Raspberry Pi went on sale|2012|Raspberry_Pi
Bitcoin’s network started|2009|Bitcoin
TikTok launched outside China|2017|TikTok
Zoom was founded|2011|Zoom_Communications
The first email was sent across a network|1971|Email
The first hard disk drive was shipped by IBM|1956|History_of_hard_disk_drives
The Nintendo Entertainment System first went on sale in Japan|1983|Nintendo_Entertainment_System
`
};

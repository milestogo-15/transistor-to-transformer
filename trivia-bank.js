// The big question bank: one question per line, parts separated by |
// The last part is the source: a Wikipedia article name, or @ and a dossier id from catalog.js.
//
//   Question | right answer | wrong | wrong | wrong | explanation | source
//   T: true statement | explanation | source          (F: for a false one)
//   #: question | number | lowest | highest | how close counts | unit | explanation | source
//   ?: question to type | answer / other spelling | explanation | source
//   >: order prompt | first | second | third | fourth | explanation | source
//   &: What connects these? | clue ; clue ; clue | right answer | wrong | wrong | wrong | explanation | source
//   =: match prompt | a ~ 1 | b ~ 2 | c ~ 3 | d ~ 4 | explanation | source
//
// In "time", each line is simply: what happened | year | source
window.AbTriviaBank = {
machines: `
In the early 1800s angry textile workers smashed machines that threatened their jobs. Programmers still owe a debt to one such loom, which read its patterns from holes in cards. Whose name does it carry?|Jacquard|Arkwright|Hargreaves|Cartwright|Babbage owned a portrait of Jacquard woven from about 24,000 cards.|Jacquard_machine
A supercomputer designer wanted short wires, so he bent his 1976 machine into a C. The bench around it hid the power supplies. Wags called it the world’s most expensive love seat. Who was he?|Seymour Cray|Gene Amdahl|Ken Olsen|Thomas Watson|The Cray-1 used about 60 miles of wiring.|Cray-1
An Austrian engineer finished the plans for his pocket calculator as a prisoner in Buchenwald. The Nazis hoped to give it to Hitler. Rally drivers later swore by it. Name it.|Curta|Enigma|Arithmometer|Comptometer|Curt Herzstark survived, and it went on sale in 1948.|Curta
In 1959 investors told this new company that nobody made money from computers. So it sold a “Programmed Data Processor” instead. Which company?|DEC|IBM|HP|Honeywell|The first computer game of note, Spacewar!, was written on that machine.|Programmed_Data_Processor
A tea shop chain grew tired of waiting for someone to sell it a computer, so in 1951 it built its own, for cakes and payroll. Which British firm?|J. Lyons|Tetley|Twinings|Cadbury|The machine was LEO, the Lyons Electronic Office.|LEO_(computer)
&: What connects these?|Player pianos ; Jacquard looms ; The 1890 US census ; FORTRAN programs|All used punched paper or cards|All invented by Babbage|All needed electricity|All made music|Voting machines did too, with “hanging chads” as the encore.|Punched_card
&: What connects these places?|Bletchley Park ; Manchester ; Cambridge ; A London tea company|Homes of early British computers|Birthplaces of Alan Turing|Enigma factories|Sites of the first web server|Colossus, the Baby, EDSAC and LEO.|History_of_computing_hardware
?: Workers at its factory were nicknamed “little old ladies” as they wove software into it, thread by thread. Which space programme was the memory for?|Apollo|One wrong thread meant a wrong bit.|Core_rope_memory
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
What scrambled the letters inside an Enigma machine?|Turning rotors|Punched cards|Magnets|A hidden typist|The rotors moved with each key press, so the code kept changing.|Enigma_machine
How much did the first Zip disks hold in 1994?|100 MB|1 MB|10 GB|1 TB|That was about 70 floppy disks’ worth.|Zip_drive
Who finally built Babbage’s Difference Engine No. 2?|London’s Science Museum|Babbage’s son|IBM|NASA|They finished the calculating part in 1991, using his original plans. It worked.|Difference_engine
What did you get when you bought an Apple I?|A bare circuit board|A laptop|A sealed white box|A kit of wooden parts|You had to add your own case, keyboard and screen.|Apple_I
What did Apple’s 1983 Lisa bring to the office?|A graphical interface|A built-in phone|Colour printing|The internet|It cost nearly $10,000, and sales suffered.|Apple_Lisa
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
#: How many kilobytes of memory did the cheapest original IBM PC have?|16|1|128|8|KB|A single emoji image can be bigger.|IBM_Personal_Computer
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
While minding an empty office over Christmas 1989, a Dutch programmer started a hobby project named after a British comedy troupe. What was it?|Python|Ruby|Perl|Lua|Guido van Rossum’s office was closed, but his home computer was not.|History_of_Python
In 2016 an annoyed developer removed his 11-line package from npm, and builds broke at companies around the world. What did it do?|Added padding to the left of text|Sorted numbers|Checked passwords|Drew a loading bar|It was called left-pad.|Npm_left-pad_incident
Its creator named this version control tool after British slang for an unpleasant person, saying he names all his projects after himself. Which tool?|Git|Mercurial|Subversion|Bazaar|The other project is, of course, Linux.|Git
A null pointer, said the man who introduced it in 1965, was his “billion-dollar mistake”. He is also known for a fast way to sort. Who is he?|Tony Hoare|Donald Knuth|Edsger Dijkstra|John Backus|The sorting method is quicksort.|Tony_Hoare
This computer scientist pays $2.56 to anyone who finds an error in his books, because 256 pennies is “one hexadecimal dollar”. Who is he?|Donald Knuth|Alan Kay|Dennis Ritchie|Niklaus Wirth|Most people frame the cheque instead of cashing it.|Knuth_reward_check
Brendan Eich wrote it in ten days in 1995. Netscape renamed it to ride on the fame of a rival language it had little to do with. What was it first called?|Mocha|Espresso|Oak|Latte|It was LiveScript for a while too, then JavaScript.|JavaScript
&: What connects these?|Python ; Spam ; The word “IDLE” in a code editor|Monty Python|Snakes|Guido van Rossum’s pets|April Fools’ jokes|IDLE nods to Eric Idle.|IDLE
&: What connects these names?|Ada ; Pascal ; Haskell ; Erlang|Languages named after mathematicians|Languages made at Bell Labs|Cities in Denmark|Microsoft code names|Lovelace, Blaise Pascal, Haskell Curry and Agner Krarup Erlang.|List_of_programming_languages
&: What connects these creatures?|A penguin ; A gopher ; An elephant ; A crab|Mascots of software|Logos of Olympic Games|Names of viruses|Microsoft Office assistants|Linux, Go, PHP and Rust.|List_of_computing_mascots
?: A language is named after the most valuable gem in its creator’s mind, chosen over “Coral”. Name it.|Ruby|The choice nodded to an older language, Perl.|Ruby_(programming_language)
Which symbol starts a comment in Python?|#|//|--|;|Anything after it on the line is ignored.|Python_syntax_and_semantics
What causes a stack overflow?|Calls that run out of stack space|Too many open tabs|A full hard drive|A slow keyboard|The famous question site took its name from the error.|Stack_overflow
What is recursion?|A function calling itself|Copying old code|Deleting a loop|Running code twice by mistake|To understand recursion, you must first understand recursion.|Recursion_(computer_science)
Which book made “hello, world” famous?|The C Programming Language|Clean Code|The Hobbit|Design Patterns|Kernighan and Ritchie’s book came out in 1978.|The_C_Programming_Language
In most languages, what number does a list start counting from?|0|1|-1|10|The number is how far you are from the start.|Zero-based_numbering
What was COBOL designed for?|Business data|Video games|Weather maps|Music|Banks and governments still rely on plenty of it.|COBOL
What did Grace Hopper help to pioneer?|Compilers|Touchscreens|Search engines|Spreadsheets|She wanted people to write programs in something closer to English.|Grace_Hopper
When does Git report a merge conflict?|Two edits clash|The internet drops|You type too fast|The repo is too old|Git leaves the final decision to you. Good luck.|Merge_(version_control)
In FizzBuzz, what do you say for 15?|FizzBuzz|Fizz|Buzz|15|It divides by both 3 and 5.|Fizz_buzz
What is binary 101 in everyday numbers?|5|3|101|7|One four, no twos and one unit.|Binary_number
What is hexadecimal FF in everyday numbers?|255|15|100|1024|It is the largest value that fits in one byte.|Hexadecimal
Which of these grows slowest as your data grows?|O(log n)|O(n)|O(n²)|O(2ⁿ)|Binary search is the classic example.|Big_O_notation
Which structure works like a pile of plates: last in, first out?|Stack|Queue|Tree|Graph|Undo buttons often use one.|Stack_(abstract_data_type)
Which company created React?|Facebook|Google|Microsoft|Netflix|Jordan Walke built it there, and it went public in 2013.|React_(software)
npm is a package manager for which language?|JavaScript|Python|C|Java|Deleting one tiny package, left-pad, once broke builds worldwide.|Npm
Who wrote the first GNU General Public License?|Richard Stallman|Bill Gates|Steve Jobs|Larry Ellison|It lets you use, change and share software, as long as you pass on those rights.|GNU_General_Public_License
What is GitHub’s mascot?|An Octocat|A squirrel|A robot dog|A penguin|It is part octopus, part cat.|GitHub
How do you quit Vim without saving?|:q!|Ctrl + S|exit()|Pull the plug|Thousands of developers have had to look this up.|Vim_(text_editor)
In regular expressions, what does ^ usually match?|The start of a line|The end of a line|Any number|A space|The $ sign matches the end.|Regular_expression
In most languages, what does 0.1 + 0.2 give?|0.30000000000000004|0.3 exactly|0.12|An error|Binary fractions cannot store 0.1 exactly.|Floating-point_arithmetic
T: Python is older than Java.|Python appeared in 1991 and Java in 1995.|Python_(programming_language)
F: Java and JavaScript are the same language.|They share a name mainly for marketing reasons.|JavaScript
T: There is a programming language made only of spaces, tabs and line breaks.|It is called Whitespace. Printing the code saves ink.|Whitespace_(programming_language)
F: You need a GitHub account to use Git.|Git works entirely on your own computer.|Git
T: Linux runs on all of the world’s 500 fastest supercomputers.|It has done so since 2017.|TOP500
F: Every programming language uses semicolons to end lines.|Python, Ruby and many others manage without.|Comparison_of_programming_languages_(syntax)
#: What is 2 to the power of 10?|1024|100|5000|50||That is why 1,024 turns up everywhere in computing.|Power_of_two
#: In which year did GitHub launch?|2008|1990|2020|2||Microsoft bought it ten years later.|GitHub
#: In which year did Python first appear?|1991|1970|2010|3||Guido van Rossum began it as a holiday project.|Python_(programming_language)
?: What is the surname of the person who started Linux?|Torvalds/Linus Torvalds|He announced it as “just a hobby”.|Linus_Torvalds
?: Which language did Guido van Rossum create?|Python|He led it for decades as “benevolent dictator for life”.|Guido_van_Rossum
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
A Cambridge lab’s coffee kept running out, so in 1991 researchers pointed a camera at the pot. What had they built?|The first webcam|The first smart home|The first video call|The first CCTV|When the pot retired in 2001, it sold on eBay for over £3,000.|Trojan_Room_coffee_pot
He needed a symbol that would never appear in anybody’s name. In 1971 he picked one from his keyboard that bored clerks used for prices. Which?|@|#|&|*|Ray Tomlinson later said he had forgotten what the first email said.|At_sign
In 1995 the first item sold on a new auction site was a broken laser pointer. The founder wrote to check that the buyer knew. He did: he collected broken ones. What is the site called now?|eBay|Craigslist|Gumtree|Etsy|It fetched $14.83. The site was then called AuctionWeb.|EBay
The first .com ever registered, in 1985, belonged to a maker of computers for AI. Which address was it?|symbolics.com|apple.com|ibm.com|xerox.com|It is now a small online museum.|Symbolics
In 1990 an April Fools’ document explained how to send internet data by bird. In 2001 some Norwegians tried it with real pigeons. How many of nine packets got a reply?|Four|None|Nine|One|The slowest round trip took nearly two hours.|IP_over_Avian_Carriers
A grandfather of the internet chose 32-bit addresses in the 1970s, thinking it was only an experiment. Who has joked that the real version ran out of them?|Vint Cerf|Tim Berners-Lee|Bob Metcalfe|Larry Page|That allowed about 4.3 billion addresses.|Vint_Cerf
&: What connects these?|Tuvalu’s .tv ; Anguilla’s .ai ; Montenegro’s .me ; Colombia’s .co|Country addresses that became businesses|All banned by Google|Islands without internet|All run by the UN|AI fever has been very good to Anguilla’s budget.|Country_code_top-level_domain
&: What connects these?|Mosaic ; Navigator ; Nexus ; Opera|Web browsers|Roman art styles|Google phones|Satellites|The first web browser was renamed Nexus.|List_of_web_browsers
&: What connects these?|Ringing ; Sonar ; A packet going there and back|Ping|Echo chambers|Bluetooth|Spam|Its author named it after the sound of sonar.|Ping_(networking_utility)
?: In 2009 the Web’s inventor admitted that two characters after “http:” had never really been needed. What are they called?|Slashes/Slash/Forward slashes/Forward slash/Double slash/Two slashes|Tim Berners-Lee said he could easily have left them out.|Tim_Berners-Lee
Why was IPv6 created?|IPv4 addresses were running out|IPv4 was too colourful|Phones needed more storage|To block adverts|IPv4 has only about 4.3 billion addresses.|IPv6
What does a VPN create?|An encrypted tunnel|A faster processor|A new email address|A backup disk|Your traffic then appears to come from the other end.|Virtual_private_network
What carries most internet traffic between continents?|Undersea cables|Satellites|Weather balloons|Radio towers|They are bundles of glass fibre on the ocean floor.|Submarine_communications_cable
What does a web crawler do?|Visits pages automatically|Cleans your keyboard|Repairs broken links|Plays videos|Search engines use crawlers to find pages.|Web_crawler
What was AltaVista?|A search engine|A browser|An email app|An antivirus|It was a favourite before Google took over.|AltaVista
What was GeoCities known for?|Free personal websites|Online maps|Stock trading|Weather reports|Expect glitter, visitor counters and “under construction” signs.|Yahoo_GeoCities
What was Napster used for in 1999?|Sharing music files|Booking flights|Video calls|Online dating|The music industry was not amused.|Napster
What does “phishing” try to get from you?|Passwords and personal details|Old photos|Computer parts|Screen time|If the email says “URGENT”, slow down.|Phishing
What is a DDoS attack?|Flooding a service with traffic|Stealing a laptop|Guessing a PIN|Deleting a font|The requests come from many machines at once.|Denial-of-service_attack
What does the padlock in a browser tell you?|The connection is encrypted|The site is honest|The site is free|The page is finished|Scam sites can have one too.|HTTPS
What does a DHCP server hand out?|IP addresses|Passwords|Adverts|Domain names|It is why you rarely need to type one in.|Dynamic_Host_Configuration_Protocol
Which body looks after the web’s technical standards?|W3C|FIFA|NATO|UNICEF|Tim Berners-Lee founded it in 1994.|World_Wide_Web_Consortium
Which protocol is used to log in securely to a remote server?|SSH|FTP|HTTP|POP3|It replaced Telnet, which sent passwords in plain text.|Secure_Shell
What was the first widely recognised computer worm on ARPANET called?|Creeper|Sleeper|Viper|Dragon|It printed “I’m the creeper, catch me if you can!”|Creeper_and_Reaper
Which browser did Google release in 2008?|Chrome|Safari|Opera|Edge|It is named after the visible frame around a page.|Google_Chrome
What does “bandwidth” describe?|How much data can flow at once|How old a cable is|How secure a site is|How many tabs are open|Think of a wider pipe, not faster water.|Bandwidth_(computing)
F: The cloud stores your files in the sky.|They sit in data centres, on the ground, on someone else’s computers.|Cloud_computing
T: The @ sign was used before email existed.|It appeared in trade records centuries earlier.|At_sign
F: The internet runs mostly on satellites.|Cables carry the vast majority of traffic.|Submarine_communications_cable
F: Tim Berners-Lee patented the Web and became a billionaire.|CERN made the technology free for everyone in 1993.|Tim_Berners-Lee
#: In which year was the first ARPANET message sent?|1969|1940|2000|3||It was the same year as the first Moon landing.|ARPANET
#: How many bits long is an IPv4 address?|32|4|128|4|bits|IPv6 addresses have 128.|IPv4
#: In which year did Wikipedia launch?|2001|1990|2015|2||It went live in January.|Wikipedia
#: HTTP uses which port by default?|80|1|500|0||HTTPS uses 443.|List_of_TCP_and_UDP_port_numbers
#: In which year was the first .com domain registered?|1985|1970|2005|3||It was symbolics.com, for a computer maker.|.com
?: Who invented the World Wide Web? A surname is fine.|Berners-Lee/Tim Berners-Lee/Berners Lee|He built the first website at CERN.|Tim_Berners-Lee
?: Which symbol sits in the middle of every email address?|@/At/At sign/At symbol|Ray Tomlinson picked it because hardly anyone was using it.|At_sign
?: Which browser’s icon was a big blue letter “e”?|Internet Explorer/IE/Explorer|Microsoft retired it in 2022.|Internet_Explorer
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
When Deep Blue beat him in 1997, this champion demanded the machine’s records and hinted at human help. IBM dismantled it instead. Who was he?|Garry Kasparov|Anatoly Karpov|Vladimir Kramnik|Viswanathan Anand|He later wrote a book on working with machines.|Deep_Blue_versus_Garry_Kasparov
In 1770 a chess-playing “robot” in Turkish robes toured Europe and later beat Napoleon. Amazon named a service for tiny online jobs after it. What was the trick?|A person hid inside|Magnets|Steam power|A trained monkey|Hence Amazon Mechanical Turk, where people do jobs that machines cannot.|Mechanical_Turk
Its inventor was alarmed when his own secretary, who had watched him build it, asked him to leave the room so she could talk to it in private. Which program?|ELIZA|PARRY|SHRDLU|Siri|Joseph Weizenbaum became a critic of AI.|ELIZA
Eight people wrote the 2017 paper “Attention Is All You Need” at Google. By 2023, how many still worked there?|None|All eight|Four|Six|Most had left to start companies, though one later returned.|Attention_Is_All_You_Need
In 2016 its makers said this chatbot would get smarter by talking to people on Twitter. It was racist within a day. Which company pulled the plug?|Microsoft|Google|Facebook|Apple|Tay lasted about 16 hours.|Tay_(chatbot)
In 1966 researchers at MIT set students a summer project: connect a camera to a computer and have it describe what it saw. How long did the problem really take?|Decades|Two summers|One year|A weekend|It is AI’s most famous underestimate.|Computer_vision
&: What connects these?|Siri ; Alexa ; Cortana ; Samantha in the film Her|Voices of computer assistants|Characters in Halo|Names of Greek muses|Amazon products|Cortana did start out as a character in Halo.|Virtual_assistant
&: What connects these names?|Watson ; Claude ; Ada ; Tesla|Technology named after people|Nobel Prize winners|IBM computers|Characters in Sherlock Holmes|Thomas Watson, reportedly Claude Shannon, Ada Lovelace and Nikola Tesla.|List_of_eponyms
&: What connects these games?|Draughts ; Chess ; Go ; Jeopardy!|Machines beat top human players|All invented in India|All solved by IBM|All played by ELIZA|Chinook, Deep Blue, AlphaGo and Watson did it.|Progress_in_artificial_intelligence
?: A judge chats by text with two strangers, one human and one machine, and must say which is which. Whose name does this test carry?|Turing/Alan Turing|In 1950 he called it the imitation game.|Turing_test
Who proposed the “imitation game” in 1950?|Alan Turing|John McCarthy|Isaac Asimov|Geoffrey Hinton|We now call it the Turing test.|Turing_test
Who coined the term “artificial intelligence”?|John McCarthy|Alan Turing|Elon Musk|Ada Lovelace|It appeared in the proposal for a 1956 Dartmouth workshop.|John_McCarthy_(computer_scientist)
What is it called when a chatbot states false things confidently?|Hallucination|Compilation|Buffering|Overclocking|People do it too, usually at dinner parties.|Hallucination_(artificial_intelligence)
What is overfitting?|Memorising instead of learning|Using too little power|Buying too many GPUs|Working too slowly|The model aces practice questions, then fails new ones.|Overfitting
How does reinforcement learning teach a system?|With rewards and penalties|With lectures|By copying files|With punched cards|It is much like training a dog with treats.|Reinforcement_learning
Why are GPUs so useful for AI?|They do many sums at once|They never get hot|They are free|They understand English|They were built to draw game graphics.|Graphics_processing_unit
What did AlphaFold learn to predict?|Protein shapes|Stock prices|Football scores|The weather|Its makers shared the 2024 Nobel Prize in Chemistry.|AlphaFold
Which quiz show did IBM’s Watson win in 2011?|Jeopardy!|Who Wants to Be a Millionaire|The Weakest Link|Mastermind|It beat two of the show’s greatest champions.|IBM_Watson
Which paper introduced the Transformer?|Attention Is All You Need|Hello, World|Deep Blue Sea|Computers and Thought|Its title nods to a Beatles song.|Attention_Is_All_You_Need
What does a diffusion model start from when making an image?|Random noise|A blank page|A photo of a cat|A sketch by an artist|It removes the noise step by step.|Diffusion_model
In a GAN, what do the two networks do?|Compete with each other|Share one brain|Take turns sleeping|Write poetry|One makes fakes and the other tries to spot them.|Generative_adversarial_network
What is an “AI winter”?|A time when funding and interest fall|A cooling system|A chess opening|Snow made by robots|There have been at least two.|AI_winter
What was Shakey in the late 1960s?|A mobile robot|A chess program|A spam filter|An earthquake detector|It could plan its own actions, slowly.|Shakey_the_robot
What does “fine-tuning” mean?|Training an existing model further|Cleaning the keyboard|Turning down the volume|Deleting a model|It is cheaper than starting from zero.|Fine-tuning_(deep_learning)
What was the perceptron, built in the 1950s?|An early neural network|A type of battery|A satellite|A video game|Frank Rosenblatt’s machine learned to classify simple images.|Perceptron
Which company makes the CUDA platform used for much AI work?|Nvidia|Intel|Nokia|Sony|It opened graphics chips to general computing.|CUDA
What is an embedding?|Meaning stored as a list of numbers|A hidden camera|A type of cable|A password hint|Similar meanings end up close together.|Word_embedding
What does “open-weight” tell you about a model?|You can download its parameters|It is very light|It has no limits|It weighs nothing|It does not always mean the training data is public.|Large_language_model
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
Nintendo of America was behind on its rent when the warehouse landlord stormed in. The staff soon named their new jumping hero after him. What was his first name?|Mario|Luigi|Wario|Donkey|Mario Segale joked that he was still waiting for royalty cheques.|Mario
The first PlayStation exists because of a broken engagement. Which company dropped Sony in 1991, a day after Sony announced their CD console?|Nintendo|Sega|Atari|Philips|It announced a deal with Philips instead.|Super_NES_CD-ROM
Tetris was written on a Soviet computer called the Electronika 60, which had no graphics. What were the falling blocks made of?|Text brackets|Emojis|Punched cards|Coloured lights|Pajitnov mixed the Greek “tetra” with his favourite sport, tennis.|Tetris
In the first Space Invaders the aliens speed up as you shoot them. It became the first difficulty curve in games. Why did it happen?|The chip had fewer aliens to draw|A programmer’s prank|A faulty screen|Players demanded it|The designer noticed the accident and kept it.|Space_Invaders
Its maker hid his name in a secret room because Atari refused to credit programmers. What do we call such hidden surprises?|Easter eggs|Cheat codes|Mods|Power-ups|The game was Adventure, and a boy of 15 wrote in after finding it.|Easter_egg_(media)
Will Wright lost his home in the 1991 Oakland fire. Replacing everything he owned gave him the idea for which best-selling game?|The Sims|SimCity|Spore|Animal Crossing|The company’s board first dismissed it as a doll’s house.|The_Sims_(video_game)
&: What connects these?|Blinky ; Pinky ; Inky ; Clyde|The ghosts in Pac-Man|The Teletubbies|Nintendo’s founders|Tetris shapes|In Japan they are Akabei, Pinky, Aosuke and Guzuta.|Ghosts_(Pac-Man)
&: What connects these?|Hanafuda cards ; A taxi firm ; Instant rice ; Donkey Kong|All were Nintendo businesses|All invented by Sega|All banned in Japan|All appear in Pokémon|It tried almost everything before video games.|Nintendo
&: What connects these devices?|A pregnancy test ; A tractor ; A fridge ; A cash machine|Doom has been made to run on them|All made by Nokia|All run Windows 95|All in the Guinness Book for size|The pregnancy test needed a new screen and chip.|Doom_(1993_video_game)
?: A creature in this game was born when its maker mixed up length and height while modelling a pig. Now it explodes near your house. Name the creature.|Creeper/The Creeper/Creepers|It comes from Minecraft.|Creeper_(Minecraft)
What colour is Pac-Man’s ghost Blinky?|Red|Blue|Orange|Pink|The others are Pinky, Inky and Clyde.|Ghosts_(Pac-Man)
What was Mario’s job in the original Donkey Kong?|Carpenter|Plumber|Chef|Doctor|He took up plumbing in Mario Bros.|Mario
Who is the hero of The Legend of Zelda?|Link|Zelda|Ganon|Epona|Zelda is the princess. This has started many arguments.|The_Legend_of_Zelda
Which game came in the box with most Wii consoles?|Wii Sports|Mario Kart|Zelda|Pokémon|Grandparents everywhere took up bowling.|Wii_Sports
Which handheld came with Tetris in many countries?|Game Boy|PSP|Game Gear|Nintendo DS|It helped sell the console to people of every age.|Game_Boy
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
What is the currency in Fortnite called?|V-Bucks|Gil|Rupees|Gold|Parents know this answer painfully well.|Fortnite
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
?: Which game has blocks, Creepers and Endermen?|Minecraft|The Creeper began as a pig model gone wrong.|Minecraft
?: Which Nintendo console, released in 2017, works on the TV and in your hands?|Switch/Nintendo Switch|Its first big game was Breath of the Wild.|Nintendo_Switch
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
In September 1983 a Soviet computer reported that five American missiles were on their way. Stanislav Petrov decided it was a false alarm, and reported it as one. What had fooled the satellites?|Sunlight on clouds|A flock of geese|A meteor|A training tape|He reasoned that a real attack would use far more than five.|Stanislav_Petrov
The internet’s first big worm was meant to measure its size. A mistake made it copy itself far too eagerly. Its author’s father worked on computer security for which US agency?|The NSA|NASA|The FBI|The post office|Robert Morris junior later became a professor at MIT.|Morris_worm
A 22-year-old in Devon stopped a global attack in 2017 by buying a nonsense web address for about $10. Which attack?|WannaCry|Heartbleed|Stuxnet|NotPetya|Hospitals across Britain had been locked out of their files.|WannaCry_ransomware_attack
In 1998 NASA launched a Mars probe that flew too close and was lost, because one team thought in pounds. What did the other team use?|Metric units|Miles|Roubles|Kelvin|The Mars Climate Orbiter cost over $100 million.|Mars_Climate_Orbiter
Nobody connected it to the internet, yet a worm reached an Iranian uranium plant and made its centrifuges spin themselves to pieces. How is it thought to have got in?|On a USB stick|By satellite|By email|Through a printer|Stuxnet showed the operators normal readings while it worked.|Stuxnet
In 2017 a security firm told of a casino robbed of its data through a smart thermometer. The gadget had been put online so that staff could look after something in the lobby. What was it in?|A fish tank|A wine cellar|A swimming pool|An ice sculpture|About 10 GB of data went to a machine in Finland.|Internet_of_things
On 4 May 2000 millions opened an email attachment because the subject line flattered them. What three words did it say?|I love you|You have won|Meet me tonight|See these photos|It was traced to the Philippines, which had no law against it then.|ILOVEYOU
&: What connects these?|A moth ; Two missing digits ; A 64-bit number ; Pounds and newtons|Famous causes of computer failures|Units of memory|Types of malware|Cambridge exam topics|Mark II, Y2K, Ariane 5 and the Mars Climate Orbiter.|List_of_software_bugs
&: What connects these names?|Melissa ; Conficker ; Code Red ; Slammer|Computer worms or viruses|Hurricanes|Password managers|Hacker groups|Code Red was named after the drink its finders were sipping.|Timeline_of_computer_viruses_and_worms
&: What connects these?|A wooden horse ; Fishing ; Tinned meat ; A crawling animal|Names for online threats|Scenes in The Odyssey|Versions of Linux|Nokia games|Trojan, phishing, spam and worm.|Malware
What did the 2017 Equifax breach expose?|Personal data of millions of people|A new iPhone|A secret film|Nuclear codes|The company had missed a software patch.|2017_Equifax_data_breach
What was Log4Shell, found in 2021?|A flaw in a Java logging library|A seashell phone case|A new laptop|A Linux shell|A single line of text could take over a server.|Log4Shell
How did the 2020 SolarWinds attackers get in?|Through a poisoned software update|Through a window|By guessing “1234”|By post|Customers installed the trap themselves, trusting the vendor.|2020_United_States_federal_government_data_breach
What is social engineering?|Tricking people instead of machines|Designing social networks|Building bridges|Fixing group chats|The weakest link often has a name badge.|Social_engineering_(security)
What is a zero-day vulnerability?|A flaw nobody has had time to fix|A bug that lasts a day|A virus from the year 2000|A free trial|Defenders have had zero days to prepare.|Zero-day_vulnerability
What did the Mirai malware mainly infect?|Cameras and home routers|Mainframes|Printers’ paper trays|Electric cars|Factory-set passwords made it easy.|Mirai_(malware)
What is SQL injection?|Sneaking database commands into input|A vaccine for servers|A way to speed up queries|A type of backup|Cleaning your inputs stops it.|SQL_injection
What destroyed $440 million of Knight Capital’s money in 45 minutes?|Faulty trading software|A bank robbery|A flood|A spelling mistake|Old code woke up in 2012 and began trading wildly.|Knight_Capital_Group
What was the Therac-25?|A radiation machine with deadly bugs|A fast computer|A virus|A robot arm|It became a key lesson in software safety.|Therac-25
What did the Pentium FDIV bug get wrong?|Some division sums|The date|Spelling|Colours|Replacing the chips cost Intel about $475 million.|Pentium_FDIV_bug
What did NASA’s Mariner 1 suffer from in 1962?|A tiny error in its instructions|A stowaway|A flat battery|A lost key|It is often blamed on a missing overbar, or “hyphen”.|Mariner_1
What will trouble some computers in the year 2038?|Their clocks will run out of numbers|The sun will be too bright|USB will expire|Passwords will end|Old 32-bit systems count seconds from 1970.|Year_2038_problem
What was Pegasus, revealed in 2016?|Phone spyware|A flying robot|A game console|A password manager|It could infect some phones without a click.|Pegasus_(spyware)
What did the Cambridge Analytica scandal involve?|Misused Facebook data|A stolen telescope|A hacked exam|A broken bridge|Data on tens of millions of people was collected.|Facebook–Cambridge_Analytica_data_scandal
What is a rubber ducky, to a security tester?|A USB stick that types by itself|A bath toy|A lost password|A fake website|Never plug in a USB stick you found in a car park.|USB_flash_drive_security
Which country suffered major cyberattacks in 2007 after moving a statue?|Estonia|Iceland|Portugal|Norway|Banks, newspapers and government sites were knocked offline.|2007_cyberattacks_on_Estonia
What did hackers do to Sony Pictures in 2014?|Leaked films and emails|Renamed the studio|Stole its cameras|Deleted Spider-Man|The US government blamed North Korea.|2014_Sony_Pictures_hack
What caused Facebook to vanish from the internet for hours in October 2021?|A mistake in its network settings|A shark bite|A power cut|An unpaid bill|Staff reportedly struggled to get into the buildings to fix it.|2021_Facebook_outage
What is a “race condition”?|A bug that depends on timing|A fast computer|A gaming contest|A type of keyboard|It vanishes the moment you start looking.|Race_condition
T: Password managers are generally safer than reusing one password.|Reused passwords turn one leak into many.|Password_manager
F: Macs cannot get malware.|They are targeted less often, but not never.|MacOS_malware
F: Deleting a file always removes it from the disk straight away.|Often the space is only marked as free.|Data_recovery
T: The word “hacker” was not always an insult.|At MIT it meant a clever, playful programmer.|Hacker_culture
F: A longer password is easier to crack than a short one.|Every extra character multiplies the work.|Password_strength
#: In which year was the Heartbleed bug revealed?|2014|1995|2025|2||It even had its own logo.|Heartbleed
#: How many minutes did Knight Capital’s trading disaster last?|45|1|300|15|minutes|That is roughly $10 million a minute.|Knight_Capital_Group
#: In which year did the Morris worm spread?|1988|1970|2010|3||The internet had only tens of thousands of machines then.|Morris_worm
#: About how many million Windows devices did the 2024 CrowdStrike update crash?|8.5|1|50|3|million|Microsoft gave the estimate.|2024_CrowdStrike-related_IT_outages
?: What do we call malware that copies itself across networks? It’s also a garden animal.|Worm/Worms|Unlike a virus, it needs no host file.|Computer_worm
?: Which year was the “millennium bug” about?|2000/Y2K|The Y stands for year, 2 for two and K for thousand.|Year_2000_problem
?: Email scams that “fish” for passwords are called what?|Phishing/Phish/Fishing|If it targets one person, it is “spear phishing”.|Phishing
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
A tenth-century king united quarrelling Danes and Norwegians, and had one bad tooth. A thousand years later engineers wanted phones and computers to get along. What did they name after him?|Bluetooth|Ethernet|Thunderbolt|Firewire|Its logo joins his initials in Viking runes.|Bluetooth
A student looking for a name for a search engine suggested “googolplex”. His friend shortened it, and the first student typed it wrongly while checking if it was free. What was the result?|Google|Yahoo|Bing|Gopher|A googol is 1 followed by 100 zeros.|Google
Jeff Bezos wanted a name beginning with A, because early web lists were alphabetical. A lawyer had already misheard his first choice as “cadaver”. What was it?|Cadabra|Cadillac|Cadence|Academia|He also owned relentless.com, which still leads to Amazon.|Amazon_(company)
Its founder liked bourbon, so his 2010 check-in app was called Burbn. Users ignored everything except the photos, so he threw the rest away. What did it become?|Instagram|Foursquare|Pinterest|Flickr|The name mixes “instant camera” and “telegram”.|Instagram
A ninth-century scholar in Baghdad wrote a book on calculating with Hindu numerals. Latin writers mangled his name. Which everyday computing word came out?|Algorithm|Alphabet|Binary|Cipher|He was al-Khwarizmi. “Algebra” comes from his other book.|Al-Khwarizmi
Karel Čapek wanted to call the artificial workers in his 1920 play “labori”. His brother, a painter, suggested another word. What did they end up with?|Robots|Androids|Cyborgs|Drones|It comes from “robota”, meaning forced labour.|R.U.R.
In 1995 a visitor to Honolulu airport was told to take the quick shuttle bus. He named his editable website after it. What was the bus called?|Wiki Wiki|Aloha|Mahalo|Hula|Ward Cunningham almost called it QuickWeb.|Wiki
&: What connects these names?|Dell ; Linux ; Debian ; Hewlett-Packard|Named after the people who made them|All based in Texas|All owned by IBM|All are free software|Michael Dell, Linus Torvalds, Debra and Ian, and Bill Hewlett with David Packard.|List_of_company_name_etymologies
&: What connects these code names?|Cupcake ; Éclair ; Gingerbread ; Nougat|Versions of Android|Linux editions|Apple keyboards|Microsoft viruses|Google stopped the public sweet names after Pie.|Android_version_history
&: What connects these companies?|Palantir ; Anduril ; Mithril Capital ; Narya|All are named from The Lord of the Rings|All run by Elon Musk|All are Norse gods|All make swords|Peter Thiel is linked to all of them.|Palantir_Technologies
Why is Apple called Apple?|Steve Jobs had visited an apple orchard|Newton was an investor|It came first in a spelling test|The office was in an orchard|He also thought it sounded fun and not intimidating.|Apple_Inc.
What does “Microsoft” combine?|Microcomputer and software|Micro and softball|Microscope and soft|Microwave and loft|It was once written “Micro-Soft”.|Microsoft
What does “bit” come from?|Binary digit|Built-in text|A small bite|Basic item|Claude Shannon’s 1948 paper made it popular.|Bit
Why is the computer mouse called a mouse?|It looked like one with a tail|It squeaked|Its inventor was called Mouse|It was found by a cat|The cable was the tail.|Computer_mouse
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
#: In which year did Emoji get its first “Word of the Year” from Oxford?|2015|1995|2025|2||The winner was the “tears of joy” face.|Face_with_Tears_of_Joy_emoji
?: Which fruit company did the Beatles’ record label argue with over a name?|Apple|The Beatles’ company was Apple Corps.|Apple_Corps_v_Apple_Computer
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
desistart: `
Grateful for 15 new hand pumps in 2011, a village in Uttar Pradesh renamed itself after a website. Which start-up got a village?|Snapdeal|Flipkart|Naukri|Quikr|Shiv Nagar became Snapdeal.com Nagar. No coupon was needed.|Checked December 2026
Its founders printed discount coupon books before anyone had heard of their website. Which shopping company came out of it?|Snapdeal|Myntra|ShopClues|Jabong|Kunal Bahl and Rohit Bansal had met at school in Delhi.|General knowledge
A taxi driver stopped halfway to Bandipur and demanded more money. The annoyed passenger got off and took a bus. What did he go on to start?|Ola|Rapido|Zoomcar|BluSmart|Bhavish Aggarwal had been selling holiday trips until then.|General knowledge
Its first idea was holiday packages and weekend tours. Cabs came later. Which start-up?|Ola|OYO|MakeMyTrip|Yatra|Nobody wanted the tours. Everybody wanted the taxi.|General knowledge
A new TV arrived broken and the company’s support was hopeless. Which Chennai software firm grew out of that anger?|Freshworks|Zoho|Chargebee|Postman|Girish Mathrubootham’s first product was a helpdesk called Freshdesk.|General knowledge
Its founder is such a Rajinikanth fan that the plan to list on Nasdaq was code-named Project SuperStar. Which company?|Freshworks|Zoho|Infosys|InMobi|It listed in September 2021.|General knowledge
Plenty of Indians did not trust shopping websites in 2010. Which payment method did Flipkart make popular?|Cash on delivery|Credit card EMIs|Postal orders|Gift cards|It started in 2010 and won over people who did not trust websites.|General knowledge
What did Myntra sell when it began in 2007?|Personalised gifts like mugs and T-shirts|Sarees|Sports shoes|Wedding cards|It switched to fashion a few years later.|General knowledge
In 2015 a fashion site shut its website and told everyone to use the app. Shoppers hated it, and the website came back. Which company?|Myntra|Jabong|Nykaa|Ajio|The app-only experiment lasted roughly a year.|Checked December 2026
She left a top job in investment banking just before turning 50 to sell lipstick online. Who is she?|Falguni Nayar|Vineeta Singh|Ghazal Alagh|Richa Kar|Her company is Nykaa.|General knowledge
Nykaa’s name comes from a Sanskrit word. What does it mean?|Heroine|Mirror|Colour|Queen|The word is “nayika”.|General knowledge
A couple could not find products gentle enough for their baby’s skin, so they made their own. Which brand?|Mamaearth|FirstCry|The Moms Co|Himalaya|Varun and Ghazal Alagh started it in 2016.|General knowledge
This audio brand with a nautical name started out selling tougher phone-charging cables. Which one?|boAt|Noise|Boult|Skullcandy|It calls its customers boAtheads.|General knowledge
It is a unit of time: a billionth of a trillionth of a second. It is also a grocery app. What is it called?|Zepto|Nano|Jiffy|Blinkit|A zeptosecond is ten to the power of minus 21.|General knowledge
Two teenagers skipped Stanford’s computer science course during the pandemic. Which delivery company did they build instead?|Zepto|Dunzo|Swiggy|Blinkit|Their first try was called KiranaKart.|Checked December 2026
This errand service started as a WhatsApp group where one man did the chores himself. Which one?|Dunzo|Porter|Swiggy Genie|Rapido|Kabeer Biswas ran Bengaluru’s errands until he needed an app.|General knowledge
In 2017 Google put money directly into an Indian start-up for the first time. Which one?|Dunzo|ShareChat|Meesho|Glance|The company later ran out of road.|Checked December 2026
In 2019 Facebook made its first investment in an Indian start-up. Which one?|Meesho|ShareChat|Unacademy|Dunzo|Most of its early sellers worked from home through WhatsApp.|General knowledge
Meesho’s name is short for two words. Which?|Meri shop|Mera showroom|Mega shopping|Mee and Sho|It means “my shop”.|General knowledge
Before food, this company’s founders ran a courier business called Bundl. Which app did they launch in 2014?|Swiggy|Zomato|Faasos|Foodpanda|The parent company kept the old name for years.|General knowledge
Foodiebay changed its name partly because the last four letters belonged to somebody else. What did it become?|Zomato|Swiggy|Tiny Owl|Burrp|Nobody wants a call from eBay’s lawyers.|General knowledge
Two consultants were tired of colleagues queueing for paper menus in the office canteen, so they scanned them. At which firm did Zomato’s founders work?|Bain & Company|McKinsey|Infosys|Deloitte|Deepinder Goyal and Pankaj Chaddah put the menus on the office network first.|General knowledge
What is OYO short for?|On Your Own|Open Your Office|Only Young Ones|Oravel Youth Organisation|Its first version, in 2012, was called Oravel Stays.|General knowledge
One97, the company behind Paytm, is named after a phone number. What did dialling 197 get you?|Directory enquiries|The police|The speaking clock|A trunk call|It was how you found a number before the internet.|General knowledge
A gadget launched by Paytm in 2019 ended the “did the money come?” argument at every tea stall. What does it do?|Announces each payment aloud|Prints a receipt|Takes a photo|Rings a bell|The Soundbox speaks several Indian languages.|General knowledge
PhonePe’s name is a small Hindi joke. What does it mean?|On the phone|Phone please|Phone friend|Fast phone|Say it aloud.|General knowledge
He studied philosophy, sold his first big start-up to Snapdeal, then built a club for people who pay credit card bills on time. Who is he?|Kunal Shah|Nithin Kamath|Ritesh Agarwal|Ashneer Grover|The companies are FreeCharge and CRED.|General knowledge
What do you need to get into CRED?|A good credit score|An invitation from a member|A million rupees|A graduate degree|It rewards you for paying money that you already owed.|General knowledge
This stockbroker became one of India’s most profitable start-ups without taking venture capital or buying adverts. Which one?|Zerodha|Groww|Upstox|Angel One|Nithin Kamath once traded by day and worked in a call centre by night.|General knowledge
Kite, Coin, Console and Varsity are all products of which company?|Zerodha|Groww|CRED|Razorpay|Varsity teaches people about markets for free.|General knowledge
Four people who had worked at Flipkart started an investing app that overtook Zerodha in active customers in 2023. Which one?|Groww|Upstox|Dhan|Paytm Money|It listed on the stock market in 2025.|General knowledge
Nearly every bank they approached said no. Two graduates of IIT Roorkee kept knocking until one agreed to handle online payments. What did they build?|Razorpay|BillDesk|Cashfree|PayU|Harshil Mathur and Shashank Kumar began in 2014.|General knowledge
This start-up was a Chrome extension written to scratch an itch. Millions of developers now test APIs with it. Which one?|Postman|BrowserStack|Hasura|Druva|Abhinav Asthana had felt the pain while interning at Yahoo.|General knowledge
Two IIT Bombay friends were building a website and dreaded testing it in Internet Explorer. Which company did they start?|BrowserStack|Postman|Freshworks|Chargebee|It lets you try your site on thousands of real devices.|General knowledge
It has run for decades without outside investors, and teaches school leavers to code instead of hiring only graduates. Which Chennai company?|Zoho|Freshworks|Ramco|Polaris|It was called AdventNet when it began in 1996.|General knowledge
Zoho’s name plays on SOHO, a term for its first customers. What does SOHO stand for?|Small office, home office|Software on hosted operations|South of Hosur|Simple office, happy office|It also has nothing to do with London.|General knowledge
Zoho’s messaging app shot up the download charts in 2025. Its name, Arattai, is a Tamil word. For what?|Chit-chat|Letter|Friend|Pigeon|WhatsApp was not very worried.|General knowledge
A cricketer’s fans kept posting their phone numbers to be added to a chat group. Three IIT Kanpur students noticed, and it led to ShareChat. Whose fans?|Sachin Tendulkar’s|MS Dhoni’s|Virat Kohli’s|Rahul Dravid’s|ShareChat was built after more than a dozen earlier ideas.|General knowledge
ShareChat made its name by leaving out one language altogether at first. Which?|English|Hindi|Tamil|Punjabi|It was built for people using the internet in their own language.|General knowledge
When TikTok was banned in June 2020, ShareChat built a replacement in a matter of days. What is it called?|Moj|Josh|Chingari|Roposo|“Moj” means fun.|General knowledge
India’s first unicorn began in 2007 as mKhoj, a search service that worked by text message. What is it called now?|InMobi|Flipkart|Mu Sigma|Glance|It moved into mobile adverts, and reached a billion dollars in 2011.|Checked December 2026
An app that gives you every news story in 60 words began as a Facebook page. Which one?|Inshorts|Dailyhunt|Pratilipi|Scroll|Its makers were students at the IITs.|General knowledge
Which medical app came about after a founder struggled to share his father’s records with a doctor abroad?|Practo|1mg|PharmEasy|Lybrate|Shashank ND was still a student.|General knowledge
Vineeta Singh famously turned down a job paying ₹1 crore a year at 23. Which make-up brand did she build?|SUGAR|Nykaa|Plum|Lakmé|Her first business was a background-check service.|General knowledge
This eyewear chain’s founder worked for Microsoft in America, came home and first built a website for students. Which chain?|Lenskart|Titan Eyeplus|Coolwinks|Specsmakers|Peyush Bansal started with contact lenses.|General knowledge
In 2022 Lenskart took control of a well-known chain of glasses shops. From which country?|Japan|Italy|Germany|South Korea|The chain is Owndays.|Checked December 2026
A trip to South Africa, a radio and an advert for rugby tickets gave one backpacker an idea. What did Ashish Hemrajani start?|BookMyShow|MakeMyTrip|Insider|redBus|He resigned from his job by email soon after.|General knowledge
This drinks brand sells childhood in a pouch: aam panna, jaljeera and aamras. Which one?|Paper Boat|Raw Pressery|Frooti|Hector|Its makers had earlier sold an energy drink called Tzinga.|General knowledge
Behrouz Biryani tells a grand tale of a Persian kingdom, a war and a lost recipe. Where does the story really come from?|The company made it up|A museum in Hyderabad|An 1850s cookbook|A family in Lucknow|It belongs to Rebel Foods, which began with wraps called Faasos.|Checked December 2026
Faasos sold kebab wraps in Pune. Under a new name it became one of the world’s largest chains of kitchens without dining rooms. What name?|Rebel Foods|Curefoods|EatClub|Box8|One kitchen can cook for many brands at once.|Checked December 2026
Which start-up advertised an internship that paid ₹1 lakh to sleep nine hours a night for 100 nights?|Wakefit|Sleepwell|Duroflex|The Sleep Company|Lakhs of people applied, presumably after a nap.|General knowledge
The number in the beer brand Bira 91 comes from where?|India’s phone code|The year it began|The brewer’s house number|Its alcohol strength|The logo is a monkey with a mohawk haircut.|General knowledge
Which start-up began in 2011 by delivering food for restaurants in Gurugram, then switched to parcels?|Delhivery|Blue Dart|Shadowfax|Ecom Express|It is now one of India’s biggest couriers.|General knowledge
Tired of brokers while flat-hunting, its founders built a site without them. Angry brokers turned up at its office. Which company?|NoBroker|NestAway|Housing.com|Magicbricks|The name left little room for misunderstanding.|General knowledge
Which site began life as an Indian branch of eBay’s classifieds service, Kijiji?|Quikr|OLX|Sulekha|JustDial|It was renamed in 2008.|General knowledge
A marriage website was called Sagaai.com before it took a simpler name. Which?|Shaadi.com|BharatMatrimony|Jeevansathi|Vivaah|Its founder Anupam Mittal was also an early investor in Ola.|General knowledge
India’s best-known job site started in 1997 in a room above a garage, run partly on borrowed computers. Which site?|Naukri.com|Monster India|TimesJobs|Shine|Founder Sanjeev Bikhchandani had noticed colleagues reading a magazine from the back, where the jobs were.|General knowledge
Which job site’s owner was an early investor in both Zomato and Policybazaar?|Naukri.com|Shine|Monster|Apna|The company, Info Edge, did rather well.|General knowledge
MakeMyTrip began in 2000 by selling tickets to people outside India. Who were its first customers?|Indians living in the US|British tourists|Gulf workers|Cricket fans|Online payment was still rare at home.|General knowledge
Which scooter start-up was founded at IIT Madras, and named its charging network Grid?|Ather Energy|Ola Electric|Simple Energy|Okinawa|Tarun Mehta and Swapnil Jain first planned to sell only batteries.|General knowledge
A drone in the film 3 Idiots was made by a real start-up from IIT Bombay. Which one?|ideaForge|Garuda Aerospace|Asteria|Zen|It now supplies the Indian Army.|Checked December 2026
This start-up flew India’s first privately built rocket in November 2022. Which one?|Skyroot Aerospace|Agnikul Cosmos|Pixxel|Bellatrix|The rocket was called Vikram-S.|Checked December 2026
In 2024 a start-up from IIT Madras flew a rocket with an engine 3D-printed as one piece. Which one?|Agnikul Cosmos|Skyroot|Dhruva Space|Digantara|Its launchpad at Sriharikota was its own.|Checked December 2026
Two BITS Pilani students entered a SpaceX contest, then started a company whose satellites see hundreds of colours we can’t. Which one?|Pixxel|GalaxEye|Skyroot|Satsure|The cameras are called hyperspectral.|General knowledge
TeamIndus, a Bengaluru group racing for Google’s Moon prize, named its rover ECA. It stood for a film song. Which?|Ek Choti Si Asha|Ek Chand Apna|Ek Chhota Aasman|Ek Chaturnaar|The song is from Roja. The rover never flew.|Checked December 2026
The blockchain network Polygon was started by Indians. What was it called at first?|Matic Network|Koinex|WazirX|Bitbns|It makes Ethereum faster and cheaper.|General knowledge
Which meat seller’s founders quit their jobs in 2015 because nobody took meat brands seriously?|Licious|FreshToHome|Zappfresh|Country Delight|It became India’s first meat and fish unicorn in 2021.|General knowledge
Which grocery company’s founders had opened one of India’s first online shops, Fabmart, in 1999?|BigBasket|Grofers|Amazon Fresh|JioMart|They tried again in 2011, when people had smartphones.|General knowledge
Physics Wallah’s founder once taught for very little money in his home city. Which city?|Prayagraj|Kota|Patna|Varanasi|Alakh Pandey started his YouTube channel in 2016.|General knowledge
Unacademy started as something free. What?|A YouTube channel|A library|A school bus|A radio show|Gaurav Munjal posted his first lessons as a student.|General knowledge
One founder of Unacademy had already been a doctor and an IAS officer by his early twenties. Who?|Roman Saini|Gaurav Munjal|Alakh Pandey|Byju Raveendran|He left the civil service to teach online.|General knowledge
Byju Raveendran discovered his calling by helping friends with an exam, which he then took for fun and topped. Which exam?|CAT|UPSC|NEET|GATE|Later he taught maths to stadiums full of students.|General knowledge
Name the rental bike firm started by a co-founder of InMobi, with small blue electric scooters all over Bengaluru.|Yulu|Bounce|Vogo|Zypp|You need no licence, only balance.|Checked December 2026
The bike taxi app Rapido grew by doing something rivals found undignified. What?|Carrying passengers on two wheels|Delivering milk|Towing cars|Walking people home|It later added autos and cabs.|General knowledge
Namma Yatri shook up Bengaluru in 2022. What was different about this auto-rickshaw app?|It took no commission from drivers|It was free to ride|It used only electric autos|It was run by the police|“Namma” means “our” in Kannada.|General knowledge
In 2015, in one Indian city, Uber let riders pay cash for the first time anywhere. Which city?|Hyderabad|Bengaluru|Mumbai|Chennai|It spread to much of the world.|Checked December 2026
Krutrim, set up by Ola’s founder, became India’s first AI unicorn in 2024. What does its Sanskrit name mean?|Artificial|Clever|Creator|Thunder|At least it is honest.|General knowledge
Sarvam AI builds language models for Indian languages. What does “sarvam” mean in Sanskrit?|Everything|Speech|Servant|Wisdom|Its founders came from Aadhaar and from IIT Madras’s language lab.|General knowledge
Sarvam co-founder Pratyush Kumar also helped start a well-known language research lab at IIT Madras. What is it called?|AI4Bharat|Bhashini|Hanooman|Jugalbandi|It shares its data and models freely.|General knowledge
Vedantu joins two Sanskrit words, “veda” and “tantu”. The first means knowledge. The second?|Network|Teacher|Light|Book|Its founders had run a coaching centre in Punjab.|General knowledge
Which Pune company sold baby products, and gave gift boxes to new mothers in hospitals to win them over?|FirstCry|Hopscotch|Mamaearth|Pampers|Supam Maheshwari’s own problems buying for his daughter gave him the idea.|General knowledge
Richa Kar’s mother was embarrassed to tell friends what her daughter sold. What did Zivame sell?|Lingerie|Whisky|Horoscopes|Loans|Women could finally buy it without a shopkeeper’s opinion.|General knowledge
Chaayos and Chai Point both turned one drink into a chain. One asks how you want it: “meri wali” what?|Chai|Coffee|Lassi|Sharbat|Chaayos claims tens of thousands of combinations.|General knowledge
Which start-up named its home-grown electric motorcycle F77?|Ultraviolette|Revolt|Tork|Ather|It looks like a fighter jet, which is the idea.|General knowledge
Which Bengaluru firm’s AI dietitian is called Ria?|HealthifyMe|Cult.fit|Practo|Fittr|She has judged millions of samosas.|General knowledge
Urban Company sends beauticians and plumbers to your home. What was it called until 2020?|UrbanClap|Urban Ladder|HouseJoy|Zimmber|It outgrew the applause.|General knowledge
The founders of which hotel rival fought OYO in court for years over a merger that was never finished?|Zostel|Treebo|FabHotels|Ginger|Its budget rooms were called Zo Rooms.|General knowledge
Which online furniture shop was sold to Reliance in 2020?|Urban Ladder|Pepperfry|Livspace|HomeLane|Ratan Tata had been an investor.|General knowledge
T: The founders of Flipkart, Sachin and Binny Bansal, are not related.|They met at IIT Delhi and share only a surname.|General knowledge
T: Flipkart’s first office had been a flat in Bengaluru.|It was in Koramangala, the ancestral home of Indian start-ups.|General knowledge
F: Zerodha was funded by SoftBank.|It has never taken venture capital.|General knowledge
T: Sridhar Vembu ran Zoho from a village near Tenkasi in Tamil Nadu.|He often cycled to work there.|General knowledge
F: OYO’s founder has an MBA from Harvard.|Ritesh Agarwal dropped out of college in Delhi.|General knowledge
T: Vijay Shekhar Sharma struggled with English at college, and taught himself by reading the same books in Hindi and English.|He had started engineering at just 15.|General knowledge
F: Zomato began as a delivery service.|For years it only listed menus and reviews. Delivery came in 2015.|General knowledge
T: Ola Electric’s giant scooter factory in Tamil Nadu was planned to be run entirely by women.|The company announced it in 2021.|General knowledge
T: Nikhil Kamath of Zerodha left school without finishing.|He was selling used phones as a teenager.|General knowledge
F: Blinkit was started by two brothers.|Albinder Dhindsa and Saurabh Kumar had met while working in the US.|Checked December 2026
#: In which year was Flipkart founded?|2007|1998|2016|1||It sold only books at first.|General knowledge
#: In which year did Zepto start?|2021|2010|2025|1||Lockdown made everyone want groceries quickly.|General knowledge
#: What flat fee in rupees made Zerodha famous for each trade?|20|1|500|5|rupees|Rivals charged a percentage.|General knowledge
#: Inshorts tells every story in how many words?|60|10|300|5|words|This sentence used fewer.|General knowledge
#: In how many minutes did Zepto and Blinkit promise your groceries?|10|2|90|2|minutes|Shorter than most arguments about who should go to the shop.|General knowledge
?: Name the car-sharing firm, started in Bengaluru by two Americans, that rents cars you drive yourself.|Zoomcar|It opened in 2013 with seven cars.|General knowledge
?: Deepinder Goyal’s company Zomato took a new parent name in 2025. What is it?|Eternal|The app kept its old name.|General knowledge
?: Which start-up, named after a Spanish greeting without its first letter, sells rides?|Ola|The greeting is “hola”.|General knowledge
?: Its name is Hindi for “job”. Which website is it?|Naukri/Naukri.com|It became the first Indian dotcom to list at home, in 2006.|General knowledge
?: Aman Gupta of Shark Tank India co-founded which earphone brand?|boAt|The A is a capital, for no reason anyone can explain.|General knowledge
?: Anupam Mittal of Shark Tank India founded which marriage website?|Shaadi.com/Shaadi|It has made some matches and many awkward coffees.|General knowledge
?: Which grocery brand used to be Grofers?|Blinkit|The change came in 2021.|General knowledge
&: What connects these people?|Aman Gupta ; Namita Thapar ; Peyush Bansal ; Vineeta Singh|Judges on Shark Tank India|Founders of Flipkart|Owners of IPL teams|Former heads of Infosys|All four were on the first season.|General knowledge
&: What connects these start-ups?|PhonePe ; Groww ; Udaan ; Cult.fit|Started by people who had worked at Flipkart|All sell groceries|All began in Delhi|All owned by Reliance|They call it the Flipkart mafia. Nobody gets hurt.|General knowledge
&: What connects these names?|Arattai ; Krutrim ; Sarvam ; Moj|Indian apps and AI named with Indian words|Metro stations in Chennai|Characters in Baahubali|ISRO rockets|Chit-chat, artificial, everything and fun.|General knowledge
&: What connects these people?|Kailash Nadh ; Nithin Kamath ; Nikhil Kamath|Zerodha|Infosys|Ola|Razorpay|Nadh built the technology.|General knowledge
&: What connects these old names?|Foodiebay ; Grofers ; UrbanClap ; AdventNet|Earlier names of Indian start-ups|Villages near Bengaluru|Failed shopping sites|Games from the 1990s|They became Zomato, Blinkit, Urban Company and Zoho.|General knowledge
&: What connects these brands?|Behrouz Biryani ; Faasos ; Oven Story ; Sweet Truth|They come from the same kitchens|All are owned by Zomato|All began in Dubai|All are TV shows|Rebel Foods runs them.|General knowledge
&: What connects these start-ups?|Ather Energy ; Agnikul ; Uniphore|They grew up at IIT Madras|They make scooters|They are in Delhi|They were sold to Tata|The campus also has deer.|General knowledge
=: Match the founder to the start-up|Falguni Nayar ~ Nykaa|Alakh Pandey ~ Physics Wallah|Tarun Mehta ~ Ather|Bhavish Aggarwal ~ Ola|One banker, one teacher and two engineers.|General knowledge
=: Match the old name to the new|KiranaKart ~ Zepto|Oravel ~ OYO|mKhoj ~ InMobi|Matic ~ Polygon|Naming is hard.|Checked December 2026
=: Match the start-up to what it began with|Myntra ~ Gifts|Zomato ~ Menus|boAt ~ Cables|Flipkart ~ Books|Nobody gets it right first time.|General knowledge
=: Match the founder to an earlier life|Falguni Nayar ~ Banker|Roman Saini ~ Doctor|Byju Raveendran ~ Teacher|Peyush Bansal ~ Microsoft engineer|Career advice: change your mind.|General knowledge
=: Match the app to its job|Zerodha ~ Shares|Practo ~ Doctors|Urban Company ~ Plumbers|Rapido ~ Bike rides|All four arrive faster than your cousin.|General knowledge
>: Put these start-ups in order, oldest first|Naukri.com|MakeMyTrip|Flipkart|Zepto|1997, 2000, 2007 and 2021.|General knowledge
>: Put these founders’ companies in order, oldest first|Zoho|redBus|Ola|Meesho|1996, 2006, 2010 and 2015.|General knowledge
>: Put these launches in order, oldest first|Shaadi.com|Zomato|Swiggy|Krutrim|1997, 2008, 2014 and 2023.|General knowledge
`,
desimoney: `
In 2014 its founders wrote to every customer to say sorry after their biggest sale crashed the site. What was the sale called?|Big Billion Day|Great Indian Festival|End of Reason Sale|Maha Bachat|Flipkart sold about $100 million of goods in ten hours anyway.|General knowledge
Snapdeal paid about $400 million for this mobile recharge app in 2015. Two years later it went for about $60 million. Which app?|FreeCharge|MobiKwik|Paytm|PayZapp|Axis Bank got the bargain.|Checked December 2026
Who bought FreeCharge from Snapdeal in 2017?|Axis Bank|HDFC Bank|Flipkart|Amazon|The price was ₹385 crore.|Checked December 2026
Uber sold its Indian food delivery business in January 2020. Who bought it?|Zomato|Swiggy|Ola|Amazon|Uber took just under 10 per cent of Zomato in return.|Checked December 2026
In 2021 this company made the biggest stock market debut India had seen. The shares fell 27 per cent on day one. Which company?|Paytm|Zomato|Nykaa|Policybazaar|Its founder had cried with joy at the bell that morning.|Checked December 2026
Warren Buffett’s company once invested in an Indian start-up, then sold at a loss in 2023. Which one?|Paytm|Ola|Flipkart|Byju’s|He said he had nothing to do with picking it.|Checked December 2026
When this company moved its legal home from Singapore to India in 2022, its investors paid nearly ₹8,000 crore in tax. Which company?|PhonePe|Razorpay|Meesho|Zepto|Most companies move the other way.|Checked December 2026
PayU agreed to pay $4.7 billion for this payments company, then walked away in 2022. Which company?|BillDesk|Razorpay|Pine Labs|CCAvenue|A few conditions had not been met by the deadline, PayU said.|Checked December 2026
In 1999, at the height of dotcom fever, Satyam’s internet arm paid ₹499 crore for a group of websites. One was called khel.com. What was the group?|IndiaWorld|Rediff|Indiatimes|Baazee|Rajesh Jain had started it for Indians abroad who missed the news.|Checked December 2026
eBay entered India in 2004 by buying a local auction site. Which one?|Baazee.com|Bidorbuy|IndiaPlaza|Fabmart|It cost about $50 million.|Checked December 2026
Flipkart tried selling music downloads in 2012. The shop closed in just over a year. What was it called?|Flyte|Saavn|Gaana|Tarang|Indians had found other ways to get songs.|General knowledge
Which furniture-free fashion rival did Flipkart’s Myntra buy for $70 million in 2016?|Jabong|Yepme|Koovs|Limeroad|It had been valued many times higher.|Checked December 2026
OYO bought an American motel chain in 2024 for $525 million. Which one?|Motel 6|Super 8|Days Inn|Best Western|The seller was Blackstone.|Checked December 2026
In 2015 Zomato bought a big American restaurant guide to break into the US. Which one?|Urbanspoon|Yelp|OpenTable|Grubhub|The plan did not last.|General knowledge
Twitter’s first Indian purchase, in 2015, was a company that did marketing through something Indians do for free. What?|Missed calls|Honking|Good morning messages|Wedding invitations|The start-up was ZipDial.|Checked December 2026
In 2014 Facebook bought an Indian start-up for the first time. What did Little Eye Labs do?|Tested how apps used a phone’s battery and data|Made sunglasses|Recognised faces|Ran chat groups|The Bengaluru team moved to California.|Checked December 2026
Google bought a much-loved Indian app in 2018 that tells you how late you are going to be. Which?|Where is my Train|Ola|redBus|Ixigo|It worked by phone masts, without the internet or GPS.|Checked December 2026
In 2021 Tata took control of one online grocer and one online chemist. The grocer was BigBasket. Who was the chemist?|1mg|PharmEasy|Netmeds|Practo|Reliance had already bought Netmeds.|Checked December 2026
PharmEasy bought a chain of laboratories in 2021 for over ₹4,500 crore. Which?|Thyrocare|Dr Lal PathLabs|Metropolis|SRL|It was rare for a start-up to buy a listed company.|General knowledge
Byju’s paid $300 million in 2020 for a company that taught children to code. Which one?|WhiteHat Jr|Toppr|Vedantu|Cuemath|Its founder, Karan Bajaj, also writes novels.|Checked December 2026
WhiteHat Jr’s adverts boasted about a child who landed a giant job at Google. Later it turned out that the boy had what problem?|He didn’t exist|He was 35|He worked for Microsoft|He hated computers|“Wolf Gupta” had a different age and salary in each advert.|Checked December 2026
In 2021 Byju’s paid close to $1 billion for a coaching chain founded in 1988. Which?|Aakash|Allen|FIITJEE|Resonance|It prepares students for medical and engineering exams.|General knowledge
Which edtech company became a unicorn the very first time it raised outside money, in 2022?|Physics Wallah|Unacademy|Vedantu|upGrad|It had been profitable, which confused investors.|Checked December 2026
At its peak in 2022, Byju’s was valued at about how much?|$22 billion|$2 billion|$60 billion|$100 billion|It was India’s most valuable start-up.|General knowledge
What was the surprise in Groupon India’s most famous deal, in September 2013, which crashed its site?|Onions at ₹9 a kilo|Free petrol|Gold at half price|A day with a film star|Onion prices in shops were about eight times that.|Checked December 2026
Facebook paid $5.7 billion in April 2020 for 9.99 per cent of which Indian company?|Jio Platforms|Flipkart|Airtel|Paytm|Google followed with $4.5 billion in July.|Checked December 2026
Why did so many investors buy into Jio during one lockdown summer?|Reliance wanted to clear its debt|It was going bankrupt|The government ordered it|It was moving to Dubai|It raised over ₹1.5 lakh crore in about three months.|General knowledge
In December 2024 one company became the first of India’s new-age start-ups to join the Sensex. Which?|Zomato|Paytm|Nykaa|Delhivery|It took the place of JSW Steel.|Checked December 2026
Zomato agreed to buy Paytm’s film and event ticket business in 2024. What did it name its new going-out app?|District|Insider|Outing|Zomaland|The deal was worth ₹2,048 crore.|General knowledge
In January 2024 the Reserve Bank told one company’s payments bank to stop taking deposits. In April 2026 it cancelled the licence. Whose bank was it?|Paytm|Airtel|Jio|PhonePe|The app itself carried on, working with other banks.|Checked December 2026
Which crypto exchange lost about $230 million to hackers in July 2024, almost half of its customers’ money?|WazirX|CoinDCX|ZebPay|CoinSwitch|It reopened in October 2025 after its customers voted for a repayment plan.|Checked December 2026
Which exchange became India’s first crypto unicorn, in 2021?|CoinDCX|WazirX|Koinex|Unocoin|It had its own hack in 2025.|General knowledge
In 2025 the electric taxi firm BluSmart stopped taking rides. Regulators had accused a linked company’s promoters of misusing loans. Among the alleged purchases?|A luxury flat|A cricket team|An island|A film studio|The linked company was Gensol Engineering.|Checked December 2026
In January 2023 a co-founder of this car repair start-up admitted to errors in its accounts. Which one?|GoMechanic|Cars24|Spinny|Pitstop|It cut about 70 per cent of its staff.|Checked December 2026
Which Indian-born founder was suspended, then fired, by her own Singapore fashion start-up, Zilingo, in 2022?|Ankiti Bose|Falguni Nayar|Richa Kar|Upasana Taku|She denied any wrongdoing. The company went into liquidation in 2023.|Checked December 2026
Ashneer Grover left this company after a public fight in 2022. Which company?|BharatPe|CRED|Grofers|PhonePe|The two sides settled their court cases in 2024. His memoir is called Doglapan.|Checked December 2026
BharatPe’s first trick was one QR code that could do what?|Take payments from any UPI app|Order tea|Pay salaries|Open the shutters|Shopkeepers had been sticking up five.|General knowledge
In 2016 a ₹251 smartphone attracted millions of hopeful buyers. What was it called?|Freedom 251|Aakash|Bharat Phone|Swadesh 4G|The company was called Ringing Bells. Alarm bells followed.|Checked December 2026
Which hyperlocal start-up, backed by both Google and Reliance, ran out of money and went dark by 2025?|Dunzo|Swiggy Genie|Porter|Pidge|Reliance wrote off its investment.|General knowledge
In 2019 a 25-year-old founder spent about $2 billion, mostly borrowed, on more of his own company’s shares. Which company?|OYO|Byju’s|Ola|Paytm|Most people that age borrow from their parents.|Checked December 2026
Reliance and which foreign rival fought in court for two years over the shops of the Future Group?|Amazon|Walmart|IKEA|Alibaba|In 2022 Reliance simply took over many of the store leases.|General knowledge
Titan paid over ₹4,600 crore in 2023 for the last big slice of which online jeweller?|CaratLane|BlueStone|Melorra|Candere|Its founder, Mithun Sacheti, made a very shiny exit.|Checked December 2026
Who founded Media.net and sold it for about $900 million in 2016?|Divyank Turakhia|Bhavin Aggarwal|Kunal Bahl|Naveen Tewari|He and his brother Bhavin had started their first firm as teenagers with ₹25,000.|Checked December 2026
Cisco bought Jyoti Bansal’s company for $3.7 billion in 2017, with unusual timing. When?|Days before its stock market debut|On New Year’s Eve|The day it launched|During a lawsuit|The company was AppDynamics.|Checked December 2026
In January 2026 Deepinder Goyal handed the top job at Zomato’s parent company to the man who ran Blinkit. Who?|Albinder Dhindsa|Aadit Palicha|Sriharsha Majety|Pankaj Chaddah|Goyal wanted to try riskier ideas outside a listed company.|Checked December 2026
What did slice, a credit start-up, do in 2023–24 that fintechs dream about?|Merged with a bank|Bought Visa|Printed currency|Left India|The partner was North East Small Finance Bank.|Checked December 2026
Which of these listed on Nasdaq in 2021, making hundreds of its staff rupee millionaires many times over?|Freshworks|Zoho|Flipkart|Postman|About 500 employees became crorepatis.|General knowledge
Who bought the search service JustDial in 2021?|Reliance|Tata|Google|Airtel|Its number was mostly eights.|Checked December 2026
The company that owns Dailyhunt also launched a short-video app after the TikTok ban. Which?|Josh|Moj|Mitron|Chingari|“Josh” means spirit or zeal.|Checked December 2026
Amazon bought the free streaming app MX Player in 2024. What had MX Player been at first?|An app for playing video files|A music shop|A cricket game|A TV channel|It could play almost any file you had “borrowed”.|Checked December 2026
In 2017 SoftBank pushed two shopping rivals to merge. The smaller said no and went its own way. Which?|Snapdeal|Myntra|ShopClues|Paytm Mall|It called the new plan Snapdeal 2.0.|General knowledge
Ola bought this taxi rival for $200 million in 2015, then shut it the next year. Which?|TaxiForSure|Meru|Easy Cabs|Savaari|One of its founders later started Koo.|Checked December 2026
Ola Electric bought a small scooter company in 2020 and based its first scooter on the design. From which country?|The Netherlands|Taiwan|Italy|China|The company was Etergo.|General knowledge
What did Ola close in Britain, Australia and New Zealand in 2024?|Its taxi service|Its scooter shops|Its bank|Its AI lab|It said it would focus on India.|General knowledge
T: The eyewear chain Lenskart listed on India’s stock markets in 2025.|The valuation started nearly as many arguments as the price of the glasses.|Checked December 2026
T: Infosys once bought the Israeli automation firm Panaya, and the deal caused a boardroom row.|An anonymous whistleblower questioned the price. Infosys’s inquiry found no wrongdoing.|Checked December 2026
F: Walmart bought all of Flipkart in 2018.|It took about 77 per cent. Founder Binny Bansal kept a small share.|General knowledge
T: eBay once owned a stake in Flipkart.|It sold it to Walmart for about $1.1 billion.|General knowledge
F: Zerodha listed on the stock market in 2021.|It helps you buy other companies. You can’t buy it.|General knowledge
T: Zomato’s shares jumped by more than half on their first day in July 2021.|They opened at ₹116 against an issue price of ₹76.|General knowledge
T: Deepika Padukone has invested in a yogurt company.|It is Epigamia, whose maker started with ice cream.|General knowledge
F: Koo was sold to Elon Musk.|Talks with several buyers failed, and it closed in 2024.|General knowledge
T: Virat Kohli and Anushka Sharma invested in an insurance start-up before it listed.|It is Go Digit, which listed in 2024.|General knowledge
T: Byju’s once sponsored the football World Cup.|That was Qatar in 2022, months before its troubles became public.|General knowledge
#: In which year did Walmart take control of Flipkart?|2018|2008|2024|1||The deal was worth about $16 billion.|General knowledge
#: In which year did Paytm list on the stock market?|2021|2012|2025|0||Zomato, Nykaa and Policybazaar listed in the same year.|General knowledge
#: What was Paytm’s share price, in rupees, at its 2021 debut sale?|2150|100|5000|250|rupees|It closed the first day near ₹1,560.|Checked December 2026
#: What percentage of Jio Platforms did Facebook buy in 2020?|10|1|50|2|per cent|It was 9.99, to be exact.|Checked December 2026
#: In which year did India get its first unicorn, InMobi?|2011|2000|2020|1||The word “unicorn” was not used for start-ups until 2013.|General knowledge
#: About how many Indian start-ups became unicorns in the boom year of 2021?|44|5|200|8||The next year had about half that.|General knowledge
?: Which Japanese investor’s Vision Fund poured money into OYO, Paytm and Ola?|SoftBank/Soft Bank|Masayoshi Son runs it.|General knowledge
?: Which company’s payments bank lost its licence in April 2026?|Paytm|It was the first payments bank in India to have its licence cancelled.|Checked December 2026
?: Which Bengaluru edtech, named after its founder, went from $22 billion to insolvency court?|Byjus/Byju’s/Byju's|The founder has denied wrongdoing.|Checked December 2026
?: Which industrialist, who died in 2024, privately backed Ola, Snapdeal, Lenskart and Urban Ladder?|Ratan Tata/Tata|He often put in small sums and lots of confidence.|General knowledge
&: What connects these apps?|Uber Eats India ; Blinkit ; Urbanspoon ; Paytm Insider|All bought by Zomato|All shut by Google|All owned by Tata|All began in Kerala|Only some of them stayed on the menu.|General knowledge
&: What connects these companies?|Aakash ; WhiteHat Jr ; Great Learning ; Epic|Bought by Byju’s|Rivals of Infosys|Owned by Reliance|Started by Alakh Pandey|They were all bought in 2020 and 2021.|General knowledge
&: What connects these companies?|Netmeds ; Hamleys ; Urban Ladder ; JustDial|Bought by Reliance|Bought by Tata|Bought by Amazon|Founded in Pune|Mukesh Ambani owns a toy shop. A very old one.|General knowledge
&: What connects these companies?|BigBasket ; 1mg ; CaratLane|Part of the Tata family|Owned by Walmart|Run by Reliance|Closed in 2023|The super app is called Tata Neu.|General knowledge
&: What connects these companies?|Myntra ; Jabong ; PhonePe ; Cleartrip|Bought by Flipkart|Bought by Amazon|Founded in Chennai|Backed by Infosys|PhonePe later became a separate company.|General knowledge
&: What connects these?|Paytm ; Nykaa ; Zomato ; Policybazaar|All listed in India in 2021|All founded in Kolkata|All owned by SoftBank|All are unprofitable banks|Nykaa’s debut was the prettiest.|General knowledge
=: Match the buyer to the bargain|OYO ~ Motel 6|Lenskart ~ Owndays|PharmEasy ~ Thyrocare|Axis Bank ~ FreeCharge|A motel, glasses, blood tests and a recharge.|General knowledge
=: Match the tech giant to its Indian purchase|Twitter ~ ZipDial|Facebook ~ Little Eye Labs|Google ~ Where is my Train|Walmart ~ Flipkart|One of these prices had more zeros.|General knowledge
=: Match the start-up to its trouble|WazirX ~ Hackers|GoMechanic ~ Its accounts|BluSmart ~ A linked company’s loans|Koo ~ No buyer|Every founder’s bedtime stories.|General knowledge
>: Put these deals in order, oldest first|eBay buys Baazee|Flipkart buys Myntra|Walmart buys Flipkart|Zomato buys Blinkit|2004, 2014, 2018 and 2022.|General knowledge
>: Put these stock market debuts in order, oldest first|Info Edge, owner of Naukri|MakeMyTrip on Nasdaq|Zomato|Swiggy|2006, 2010, 2021 and 2024.|General knowledge
>: Put these prices in order, smallest first|FreeCharge to Axis Bank|Motel 6 to OYO|Aakash to Byju’s|Flipkart to Walmart|About $60 million, $525 million, $1 billion and $16 billion.|General knowledge
PhonePe was about to list on the stock market in 2026. What did it do that March?|Put the plan on hold|Merge with Paytm|Move to Singapore|Close its app|It blamed market conditions, then started getting ready again.|Checked December 2026
`,
desinet: `
The boss in this 2006 advert had his name spelt out over the phone: H for Hitler, A for arrogant, R for rascal, I for idiot. Who was he?|Hari Sadu|Hari Shankar|Harish Bhai|Hariharan|The advert was for Naukri.com. Real Haris complained.|General knowledge
Rahul Dravid smashing a car mirror in traffic was the last thing anyone expected in 2021. What did he say he was?|The goonda of Indiranagar|The king of Koramangala|The wall of Whitefield|The don of Jayanagar|The advert was for CRED.|General knowledge
Which company’s adverts dressed up small children as office-going adults with moustaches?|Flipkart|Snapdeal|Amazon|Quikr|The message was that shopping online was child’s play.|General knowledge
Vodafone’s ZooZoos became stars during the 2009 IPL. What were they?|Actors in white suits|Computer animation|Clay models|Puppets|They were made to look like cartoons, and fooled nearly everyone.|Checked December 2026
Which breed of dog followed a boy everywhere in Hutch’s phone adverts?|A pug|A beagle|A labrador|A dachshund|The network became Vodafone in 2007, and pugs became very expensive.|General knowledge
Whose tune for Airtel, written in 2002, became one of the most downloaded ringtones in the world?|A. R. Rahman|Shankar Mahadevan|Pritam|Ilaiyaraaja|You are humming it now.|General knowledge
“What an idea, sirji!” Who starred in those Idea phone adverts?|Abhishek Bachchan|Amitabh Bachchan|Shah Rukh Khan|Aamir Khan|In one of them, a village swaps names for phone numbers.|General knowledge
Hold the old Jio logo up to a mirror. What word does it seem to spell?|OIL|JOY|OK|TEN|Oil is where the parent company’s money came from.|General knowledge
A Delhi software developer bought a web address in 2023, guessing that two streaming giants would merge. Which address?|jiohotstar.com|netflixprime.in|zeesony.com|tatareliance.com|He asked for help with his Cambridge fees. The real merger came later.|General knowledge
TikTok’s 2020 Indian rival Mitron was a huge hit, until people found where its code had been bought. Where?|Pakistan|China|Russia|The US|The template reportedly cost about $34.|Checked December 2026
An app called Remove China Apps topped the Indian charts in 2020. Who removed it?|Google|The government|Its maker|China|Play Store rules forbid pushing people to delete other apps.|General knowledge
After PUBG Mobile was banned in 2020, Akshay Kumar announced an Indian action game. What was it called?|FAU-G|BGMI|Raji|Garena|It launched on Republic Day in 2021.|General knowledge
Under what name did PUBG return to India in 2021?|Battlegrounds Mobile India|Bharat Royale|FAU-G|Free Fire India|It was taken down for ten months in 2022, then came back again.|General knowledge
At an event in 2019 a mother told Narendra Modi that her son was always playing games online. What did he reply?|“Is he the PUBG type?”|“Take away his phone”|“Let him play”|“So was I”|In Hindi it was “Yeh PUBG wala hai kya?”|General knowledge
This old board game, made into an app by one small Navi Mumbai studio, took over lockdown in 2020. Which app?|Ludo King|Carrom Pool|Chess.com|Teen Patti Gold|Vikash Jaiswal had taught himself to make games.|General knowledge
The video game Raji follows a circus girl fighting demons to find her brother. What inspired its world?|Ancient India|Ancient Egypt|Mars|The Mughal army|It was made by a small studio in Pune.|General knowledge
In which 2015 web series does an engineer climb on a desk and compare himself to beer?|TVF Pitchers|Kota Factory|Permanent Roommates|Panchayat|“Tu beer hai.” Start-up resignation letters have never recovered.|General knowledge
How many friends start the company in TVF Pitchers?|Four|Two|Three|Seven|Naveen, Jitu, Yogi and Mandal.|General knowledge
Swiggy ran a contest in 2019 asking people to shape the sound wave of an Instagram voice note like food. What did it win?|Awards at Cannes Lions|An Oscar|A Grammy|A world record for noise|A kebab was one of the easier shapes.|Checked December 2026
In March 2024 Zomato launched riders in green for vegetarian food. What happened to the green uniform?|It was dropped within a day|It won a design prize|All riders had to wear it|It was sold online|People feared riders would be singled out at housing societies.|General knowledge
Deepinder Goyal worked as a delivery rider for a day in 2024. What did a Gurugram mall make him do?|Use the stairs|Pay an entry fee|Remove his helmet|Wait outside all day|The main lift was not for delivery workers.|General knowledge
In 2024 Zomato’s boss advertised for a chief of staff with no pay in the first year. What was the other catch?|You had to pay ₹20 lakh|You had to move to Mars|You had to be vegetarian|You had to cook|He later said it was a filter and nobody would pay.|General knowledge
In September 2024 more than a crore people joined an online queue at BookMyShow. For whom?|Coldplay|Taylor Swift|Diljit Dosanjh|Ed Sheeran|The site crashed before the sale began.|General knowledge
Google studied why Indian phones kept freezing and found an unlikely culprit. What?|Good morning pictures|Cricket apps|Alarm clocks|Dust|Millions of flowers and sunrises were filling phones every day.|General knowledge
Google Pay started in India in 2017 under another name, which means “fast”. What was it?|Tez|Jaldi|Turant|Phurti|It became Google Pay a year later.|General knowledge
Google Pay sent India hunting for rangoli stickers one Diwali. What was the hardest one to find in 2019?|Rangoli|Diya|Jhumka|Flower|Grown adults begged strangers for it.|General knowledge
In 2016 BHIM appeared in app stores. It is short for Bharat Interface for Money. Whom does it honour?|B. R. Ambedkar|Bhimsen Joshi|A Mahabharata hero|Chhota Bheem|His first name was Bhimrao.|General knowledge
The morning after notes were banned in November 2016, one company’s full-page adverts thanked the prime minister with his photo. Which?|Paytm|MobiKwik|Visa|FreeCharge|It later apologised for using the picture.|General knowledge
In 2016 India’s telecom regulator blocked Facebook’s free but limited internet. What was it called?|Free Basics|Facebook Zero|Open Web|Internet Saathi|Campaigners had sent more than a million emails for net neutrality.|General knowledge
Which comedy group’s 2015 video got Indians to email the telecom regulator about net neutrality?|AIB|TVF|EIC|Jaby Koay|It made a dull consultation paper go viral.|General knowledge
A yellow bird said goodbye in 2024. Which app had it belonged to?|Koo|Moj|Hike|Chingari|The founders signed off as the little yellow bird.|General knowledge
Which African country’s government joined Koo after it blocked Twitter in 2021?|Nigeria|Kenya|Ghana|Egypt|Koo hired Nigerian language speakers soon after.|Checked December 2026
This messaging app was loved for its Hinglish stickers, and shut in January 2021. Which app?|Hike|Nimbuzz|Viber|Telegram|Kavin Bharti Mittal, son of Airtel’s founder, had started it.|General knowledge
Which phone app do Indians rely on to unmask spam callers, though it comes from Sweden?|Truecaller|Viber|Spotify|Skype|India is its largest market by far.|Checked December 2026
The search service JustDial was known for a phone number made almost entirely of one digit. Which?|8|7|9|1|It was 88888 88888.|General knowledge
Who was the voice and face of JustDial’s adverts?|Amitabh Bachchan|Salman Khan|Sachin Tendulkar|Kapil Dev|He also took shares in the company.|General knowledge
“Bech de!” Which website told India to sell its old things?|OLX|Quikr|eBay|Snapdeal|Somewhere, a treadmill is still waiting.|General knowledge
In 2015 an actor’s remark about leaving India led angry users to uninstall an app he advertised. Which app?|Snapdeal|Amazon|Ola|Flipkart|The actor was Aamir Khan, and the app had nothing to do with it.|General knowledge
In 2012 the Tamil actor Dhanush gave India its first video with 100 million YouTube views. Which song?|Why This Kolaveri Di|Rowdy Baby|Vaathi Coming|Lungi Dance|It was written in “Tanglish” in minutes.|General knowledge
In 2019 an Indian music label overtook PewDiePie to become the biggest YouTube channel. Which?|T-Series|Zee Music|Saregama|Tips|Its founder Gulshan Kumar had once sold fruit juice in Delhi.|Checked December 2026
Which YouTuber’s roast of TikTok in May 2020 became one of India’s most liked videos before YouTube took it down?|CarryMinati|Bhuvan Bam|Ashish Chanchlani|Technical Guruji|TikTok’s Play Store rating crashed days later.|General knowledge
“Namaskar doston!” Which tech YouTuber reviews phones in Hindi?|Technical Guruji|Geeky Ranjit|Trakin Tech|Tech Burner|Gaurav Chaudhary lives in Dubai.|General knowledge
A one-word comment on YouTube turned into a national joke in 2020. Which name filled every comment box?|Binod|Ramesh|Pintu|Chintu|Even Paytm changed its Twitter name to it.|General knowledge
Which tea seller from Nagpur served Bill Gates in a viral 2024 video?|Dolly Chaiwala|MBA Chai Wala|Chai Sutta Bar|Modi Tea Stall|He said he had no idea who his customer was.|General knowledge
MBA Chai Wala’s founder never finished his MBA, so what did he say MBA stood for?|Mr Billore Ahmedabad|Masala Boiled Always|Make Better Adrak|My Brilliant Aunty|Prafull Billore set up his stall outside his dream business school.|General knowledge
In July 2025 Airtel gave its customers a year of a paid AI service. Which one?|Perplexity Pro|ChatGPT Plus|Gemini|Grok|Its founder grew up in Chennai.|General knowledge
In late 2025 OpenAI gave Indians a year of which cheaper plan for free?|ChatGPT Go|ChatGPT Mini|ChatGPT Lite|ChatGPT Bharat|It had cost ₹399 a month.|General knowledge
In 2025 India changed the law and real-money online games stopped almost overnight. Which app lost its place on the cricket team’s shirts?|Dream11|MPL|My11Circle|WinZO|A tyre company took over the jersey.|General knowledge
Who replaced Dream11 on the Indian cricket team’s jersey in 2025?|Apollo Tyres|MRF|Byju’s|Oppo|The last few jersey sponsors had all run into trouble.|Checked December 2026
Which company’s name was on the IPL in 2020 after Vivo stepped aside?|Dream11|Paytm|Tata|Unacademy|It paid ₹222 crore for one season.|Checked December 2026
Dream11’s founders Harsh Jain and Bhavit Sheth first met where?|At school|In an office|On a cricket field|On a train|Fantasy cricket took years to catch on.|General knowledge
In 2023 the cricket World Cup final broke a streaming record on Hotstar, with how many people watching at the same time?|59 million|5 million|15 million|300 million|It did not change the result.|General knowledge
Google once put free Wi-Fi in over 400 places across India. What kind of places?|Railway stations|Temples|Cinemas|Hospitals|The first was Mumbai Central, in 2016.|General knowledge
Arnab Goswami’s catchphrase became a meme long before the internet could agree on anything. What does the nation want to do?|Know|Sleep|Vote|Buffer|“The nation wants to know” began on Times Now.|General knowledge
Which browser, hugely popular on cheap Indian phones, was removed in the 2020 ban of Chinese apps?|UC Browser|Opera Mini|Brave|Epic|It had owned about half the market at its peak.|General knowledge
Which app for scanning papers, Chinese and beloved by students, vanished in the same 2020 ban?|CamScanner|Adobe Scan|ShareIt|Xender|A dozen Indian clones appeared within weeks.|General knowledge
Sending files without internet was how India shared films. Which app ruled before the 2020 ban?|SHAREit|Dropbox|WeTransfer|Bluetooth Plus|It was faster than Bluetooth and needed no data.|General knowledge
In the JioPhone, which app’s arrival in 2018 mattered most to its users?|WhatsApp|Snapchat|LinkedIn|Zoom|The phone had buttons and ran KaiOS.|General knowledge
Who unveiled the Jio service to staff at a concert in December 2015?|Shah Rukh Khan|Salman Khan|Ranbir Kapoor|Virat Kohli|The public had to wait until September 2016.|General knowledge
Which social network did millions of Indians use for “scraps” and “testimonials” before Facebook?|Orkut|Hi5|Friendster|Bebo|Its Turkish inventor gave it his own first name.|General knowledge
India had more email users on this home-grown service in 2000 than almost any other. Which?|Rediffmail|Sify Mail|Indiatimes|VSNL|It later offered unlimited storage.|General knowledge
Which Indian website is famous for selling out within a minute or two at 10 in the morning?|IRCTC|BookMyShow|CoWIN|DigiLocker|Tatkal tickets open the day before the train leaves.|General knowledge
In 2021 Indians wrote scripts and Telegram bots to beat one government website. What were they booking?|Vaccines|Trains|Passports|Gas cylinders|The site was CoWIN.|General knowledge
What does the “Setu” in Aarogya Setu mean?|Bridge|Shield|Path|Friend|The Covid app reached 50 million people in 13 days.|General knowledge
Whose face launched Byju’s national adverts from 2017?|Shah Rukh Khan|Hrithik Roshan|Mahesh Babu|Aamir Khan|Hrithik was WhiteHat Jr’s star.|General knowledge
The Flipkart rival whose logo is a smile asked India to say what, in its 2015 adverts?|“Aur dikhao”|“Bech de”|“No ullu banaoing”|“Jaago grahak”|Amazon meant “show me more”.|General knowledge
“No ullu banaoing” warned people not to be fooled, thanks to the mobile internet. Whose slogan?|Idea|Airtel|Reliance|Docomo|“Ullu” is an owl, and also a fool.|General knowledge
Which phone maker hired Hugh Jackman in 2013?|Micromax|Karbonn|Lava|Spice|For a while it outsold Samsung in India.|General knowledge
Micromax’s first hit phone solved a village problem. What could the X1i do?|Run for 30 days on one charge|Charge by sunlight|Work under water|Receive TV|The founder had seen people charging phones from a truck battery.|General knowledge
Nokia’s 1100 was designed with India in mind. Which extra made it a legend in power cuts?|A torch|A radio|A fan|A second battery|It became the best-selling phone in the world.|General knowledge
Which messaging giant limited forwarding to five chats in India in 2018 before doing so worldwide?|WhatsApp|Telegram|Signal|Messenger|Rumours had led to mob violence.|General knowledge
In 2017 Indians gave one-star ratings to Snapdeal for something another app’s boss was said to have said. Which app?|Snapchat|Snapseed|Skype|Shazam|It was an alleged remark about India being poor. Snapdeal sells pressure cookers.|General knowledge
Which word filled Indian app names in 2020 after a call for self-reliance?|Atmanirbhar|Swadeshi|Azadi|Bharatiya|Google’s store got very patriotic.|General knowledge
Which streaming service made the Indian series Sacred Games in 2018?|Netflix|Amazon Prime Video|Hotstar|ZEE5|It was Netflix’s first Indian original series.|General knowledge
Which small district in Jharkhand became so famous for phone scams that Netflix named a series after it?|Jamtara|Deoghar|Dhanbad|Bokaro|Young men there had learned to pose as bank managers.|General knowledge
Someone in uniform on a video call orders you to stay on camera and pay a fine. Indians call this scam a digital what?|Arrest|Trial|Raid|Bail|Police do not arrest anyone by video call. Ring 1930 to report it.|General knowledge
What did Indians invent the missed call for?|Sending a message for free|Testing ringtones|Annoying neighbours|Checking the time|One ring meant “I have reached”.|General knowledge
T: Paytm once changed its name on Twitter to Binod.|A user had dared it to.|General knowledge
F: The ZooZoos were made by Pixar.|They were people in padded suits, filmed to look like cartoons.|General knowledge
T: A lockdown Ludo app became the first Indian game to pass 100 million downloads.|It was Ludo King.|General knowledge
F: Flipkart’s bosses once owned CarryMinati’s channel.|Ajey Nagar started it himself as a schoolboy in Faridabad.|General knowledge
T: Orkut was shut down by Google in 2014.|India and Brazil were its biggest fans.|General knowledge
F: BGMI and PUBG are made by an Indian company.|They come from South Korea’s Krafton.|General knowledge
T: Hrithik Roshan’s advert for Zomato had to be explained after priests of a famous temple complained.|He ordered from “Mahakal” in Ujjain. Zomato said it meant a restaurant.|General knowledge
F: Google’s free station Wi-Fi project in India still runs under Google.|Google left in 2020, as mobile data had become so cheap.|General knowledge
#: How many Chinese apps did India ban in the first round, on 29 June 2020?|59|5|300|9|apps|TikTok was the most famous.|General knowledge
#: In which year did Jio launch to the public?|2016|2008|2022|1||Data was free for months.|General knowledge
#: In which year did the last Indian government telegram go out?|2013|1985|2020|2||BSNL closed the service after 163 years.|General knowledge
#: In which year did T-Series pass 100 million YouTube subscribers?|2019|2010|2024|1||It was the first channel to get there.|General knowledge
?: Which one-word name swept Indian comment boxes in 2020?|Binod|It began with a joke by the channel Slayy Point.|General knowledge
?: Type the sticker that kept Google Pay users hunting all through Diwali 2019.|Rangoli|Collect all five and win ₹251.|General knowledge
?: Which short-video app was banned in June 2020 with about 200 million Indian users?|TikTok/Tik Tok|Instagram launched Reels in India days later.|General knowledge
?: Which app’s delivery riders wear red?|Zomato|Swiggy’s wear orange.|General knowledge
?: Which Bengaluru neighbourhood did Rahul Dravid claim to be the goonda of?|Indiranagar/Indira Nagar|He still seems very polite.|General knowledge
&: What connects these?|Hutch’s pug ; Airtel’s tune ; ZooZoos ; “What an idea”|Indian phone company adverts|Things in Shah Rukh films|Apps banned in 2020|Songs by A. R. Rahman|Phone calls cost money then, so adverts worked hard.|General knowledge
&: What connects these apps?|Moj ; Josh ; Chingari ; Mitron|Indian rivals to TikTok|Delivery apps|Dating apps|Games by Nazara|Instagram Reels beat them all.|General knowledge
&: What connects these apps?|CamScanner ; SHAREit ; UC Browser ; TikTok|Banned in India in 2020|Made in Bengaluru|Owned by Jio|Paid apps|All were Chinese, and all were very popular.|General knowledge
&: What connects these shows?|Pitchers ; Panchayat ; Kota Factory ; Permanent Roommates|Made by TVF|Set in Mumbai|About cricket|Remakes of US shows|Jitendra Kumar seems to be in most of them.|General knowledge
&: What connects these companies?|Sahara ; Oppo ; Byju’s ; Dream11|Sponsors of the Indian cricket team’s jersey|Owners of IPL teams|Banned Chinese firms|Founders of Jio|Some call it a cursed shirt.|General knowledge
&: What connects these words?|Tez ; Josh ; Moj ; Koo|Names of apps used in India|Bollywood villains|Indian satellites|Types of kite|Fast, spirit, fun and a bird’s call.|General knowledge
=: Match the star to the brand|Rahul Dravid ~ CRED|Amitabh Bachchan ~ JustDial|Hugh Jackman ~ Micromax|Aamir Khan ~ Snapdeal|One of them is Wolverine.|General knowledge
=: Match the slogan to the brand|Aur dikhao ~ Amazon|Bech de ~ OLX|What an idea, sirji ~ Idea|Paytm karo ~ Paytm|All four are stuck in your head again.|General knowledge
=: Match the app to its rider’s colour|Zomato ~ Red|Swiggy ~ Orange|Blinkit ~ Yellow|Zepto ~ Purple|Indian traffic now looks like Holi.|General knowledge
>: Put these Indian internet moments in order, oldest first|Kolaveri Di goes viral|Jio launches|T-Series beats PewDiePie|TikTok is banned|2011, 2016, 2019 and 2020.|General knowledge
>: Put these in order, oldest first|Rediffmail|Orkut|WhatsApp comes to phones|JioPhone|1996, 2004, 2009 and 2017.|General knowledge
`,
desiminds: `
The T in ChatGPT comes from a 2017 paper called Attention Is All You Need. Its first-named author studied at BIT Mesra. Who is he?|Ashish Vaswani|Aravind Srinivas|Arvind Neelakantan|Pratyush Kumar|Another author, Niki Parmar, studied in Pune.|General knowledge
In 1971 a young IIT Kanpur graduate at MIT wrote the first rules for FTP, which computers still use to swap files. Who was he?|Abhay Bhushan|Ajay Bhatt|Raj Reddy|Vinod Dham|He had been in the very first class at IIT Kanpur.|Checked December 2026
Thomas Kurian runs Google Cloud. Which company does his identical twin, George, run?|NetApp|Oracle|Cisco|Dell|They went to Princeton together.|General knowledge
On 11 September 2001 a Google engineer struggled to follow the news across many sites, so he built Google News. Who?|Krishna Bharat|Amit Singhal|Sundar Pichai|Anurag Acharya|It began as a tool to group similar stories.|General knowledge
“Stand on the shoulders of giants.” Which Google service did IIT Kharagpur’s Anurag Acharya help to create?|Google Scholar|Google Maps|Gmail|Google Books|The motto is on its front page.|General knowledge
This computer scientist was the first Asian to win the Turing Award, in 1994. Who?|Raj Reddy|Narendra Karmarkar|C. V. Raman|Manindra Agrawal|He pioneered machines that understand speech.|General knowledge
In 2002 a professor at IIT Kanpur and two students, fresh from their degrees, solved a puzzle open for centuries. What can their method do quickly and for certain?|Tell if a number is prime|Break any password|Win at chess|Predict the weather|The trio’s initials name it: the AKS test.|General knowledge
In 1984 a Bell Labs researcher from Gwalior found a much faster way to plan things like airline routes. What is named after him?|Karmarkar’s algorithm|The Reddy engine|Bhatt’s bus|The Patel method|AT&T even patented it.|Checked December 2026
Who is called the father of fibre optics for bending light through glass in the 1950s?|Narinder Singh Kapany|Homi Bhabha|Satyendra Nath Bose|Har Gobind Khorana|A teacher had told him that light only travels in straight lines.|General knowledge
In 1895 in Calcutta an Indian scientist used invisible waves to ring a bell and set off gunpowder in another room. Who?|Jagadish Chandra Bose|C. V. Raman|Meghnad Saha|Srinivasa Ramanujan|He disliked patents and let others profit.|General knowledge
Your Wi-Fi and 4G use many antennas at once. Which engineer, once in the Indian Navy, invented the idea behind MIMO?|Arogyaswami Paulraj|Vinod Dham|Amar Bose|Sam Pitroda|He had built a sonar for Indian warships.|General knowledge
Amar Bose founded a famous audio company. What disappointed him into doing so?|A hi-fi he had bought|A concert in Boston|A broken radio|A noisy flight|His father had fled Bengal after opposing British rule.|General knowledge
Noise-cancelling headphones came to Amar Bose where?|On an aeroplane|In a library|At a wedding|In a lift|He did the sums before landing.|General knowledge
The first woman engineer at Facebook helped to launch News Feed. Who?|Ruchi Sanghvi|Padmasree Warrior|Leena Nair|Aparna Chennapragada|Users hated it at first and formed protest groups, which News Feed made famous.|General knowledge
Which Indian-born professor at Stanford guided the students who went on to start Google?|Rajeev Motwani|Raj Reddy|Arogyaswami Paulraj|Jeffrey Ullman|He co-wrote the PageRank paper and advised half of Silicon Valley.|General knowledge
Which IIT Delhi graduate co-founded Sun Microsystems in 1982?|Vinod Khosla|Kanwal Rekhi|Suhas Patil|Sabeer Bhatia|The first three letters came from Stanford University Network.|General knowledge
Microsoft paid about $400 million for Hotmail at the end of 1997. Which Indian engineer became a legend overnight?|Sabeer Bhatia|Vinod Khosla|Gururaj Deshpande|Kanwal Rekhi|He had turned down several lower offers.|General knowledge
Too late to apply to the start-up school Y Combinator, he used his own app to send a partner there some beer. Who is this founder of Instacart?|Apoorva Mehta|Baiju Bhatt|Jyoti Bansal|Naval Ravikant|He had already tried about 20 other ideas.|General knowledge
Which Indian-origin founder co-created the share-trading app Robinhood?|Baiju Bhatt|Apoorva Mehta|Vlad Tenev|Nithin Kamath|He met his partner at Stanford.|General knowledge
Born in Delhi, he founded AngelList and tweets about getting rich without getting lucky. Who?|Naval Ravikant|Balaji Srinivasan|Kunal Shah|Vivek Ranadivé|His almanack was written by a fan.|General knowledge
Perplexity wants to replace Google. Its boss grew up in Chennai. Who is he?|Aravind Srinivas|Arvind Krishna|Ashish Vaswani|Sridhar Vembu|In 2025 he even offered to buy Chrome.|General knowledge
In 2025 Perplexity made an unasked-for $34.5 billion offer. For what?|Google Chrome|TikTok|Firefox|Wikipedia|It was more than Perplexity itself was worth.|General knowledge
He sent his first emails as Twitter’s boss in November 2021. Elon Musk fired him eleven months later. Who?|Parag Agrawal|Sundar Pichai|Vijaya Gadde|Neal Mohan|He had studied at IIT Bombay.|General knowledge
Who took over as head of YouTube in 2023?|Neal Mohan|Ajit Mohan|Nikesh Arora|Sundar Pichai|He went to school in Lucknow for a few years.|General knowledge
Which former Google executive from Ghaziabad runs the security firm Palo Alto Networks?|Nikesh Arora|Sanjay Jha|Amit Singhal|Shailesh Rao|SoftBank once paid him a record salary in Japan.|General knowledge
He co-founded SanDisk and later ran the memory maker Micron. Who?|Sanjay Mehrotra|Sanjay Jha|Vinod Dham|Pradeep Sindhu|His US visa was refused several times before his father argued it through.|General knowledge
Which Indian-born engineer founded Juniper Networks, rival to Cisco?|Pradeep Sindhu|Gururaj Deshpande|Kanwal Rekhi|Vinod Khosla|He had been a scientist at Xerox PARC.|General knowledge
Who runs Arista Networks, and became one of America’s richest self-made women?|Jayshree Ullal|Padmasree Warrior|Indra Nooyi|Revathi Advaithi|She grew up in New Delhi.|General knowledge
Which former Motorola and Cisco technology chief later ran the US arm of the electric carmaker Nio?|Padmasree Warrior|Jayshree Ullal|Aruna Sundararajan|Ruchi Sanghvi|She grew up in Vijayawada.|General knowledge
Satya Nadella names one sport as his first teacher of leadership. Which?|Cricket|Kabaddi|Hockey|Chess|He bowled off-spin for his school in Hyderabad.|General knowledge
Which book did Satya Nadella publish in 2017?|Hit Refresh|Only the Paranoid Survive|Control Alt Delete|Soft Landing|It is named after a browser button.|General knowledge
Satya Nadella, Shantanu Narayen and the World Bank’s Ajay Banga all went to the same school. Where is it?|Hyderabad|Delhi|Mumbai|Shimla|Hyderabad Public School, Begumpet, has quite an alumni wall.|Checked December 2026
Growing up in Chennai, Sundar Pichai’s family waited five years for what?|A telephone|A car|A computer|A passport|It had a rotary dial, and he could remember every number.|General knowledge
What did Sundar Pichai lead at Google before he ran the company?|Chrome|Gmail|Maps|YouTube|His bosses had doubted that the world needed another browser.|General knowledge
Shantanu Narayen was good at more than software. In which sport did he represent India at an Asian event?|Sailing|Chess|Badminton|Archery|He ran Adobe from 2007 to 2026.|Checked December 2026
Which Indian-born man led the team that designed the Pentium at Intel?|Vinod Dham|Ajay Bhatt|Sanjay Mehrotra|Suhas Patil|He landed in America with about eight dollars.|General knowledge
What did USB’s co-inventor Ajay Bhatt earn personally from the invention?|Nothing|A dollar per plug|Ten million dollars|A lifetime of cables|Intel owned it and gave it away free.|General knowledge
What was the joke in Intel’s 2009 advert about Ajay Bhatt?|An actor played him like a rock star|He sang badly|He couldn’t plug in a USB|He was a Bollywood dancer|“Our rock stars aren’t like your rock stars.”|General knowledge
Which theoretical physicist’s name lives on in the “boson”?|Satyendra Nath Bose|Jagadish Chandra Bose|Amar Bose|Meghnad Saha|The 2012 Higgs boson made headlines without him.|General knowledge
Who was running ISRO when Chandrayaan-1 flew to the Moon in 2008?|G. Madhavan Nair|K. Sivan|S. Somanath|U. R. Rao|K. Sivan had the second mission, and S. Somanath the third.|General knowledge
Aryabhata, Brahmagupta and friends gave computing its favourite digit. Who set out the rules for using zero in sums in the year 628?|Brahmagupta|Ramanujan|Bhaskara II|Panini|Dividing by it still causes trouble.|General knowledge
Computer scientists admire a grammar written about 2,400 years ago for working like a programming language. Who wrote it?|Panini|Kalidasa|Chanakya|Tulsidas|He described Sanskrit in about 4,000 short rules. He is not the sandwich.|General knowledge
Pingala, an ancient scholar of poetry, described patterns of short and long syllables. What do they resemble?|Binary numbers|Chess moves|Roman numerals|Tetris|Leibniz arrived nearly two thousand years later.|General knowledge
“Human computer” Shakuntala Devi beat a machine in 1977. What did she work out in 50 seconds?|The 23rd root of a 201-digit number|The date of every Diwali|Pi to a million places|A train timetable|The Univac took about 12 seconds longer.|Checked December 2026
Which Indian-born scientist co-wrote the main textbook called Compilers, known as the Dragon Book?|Ravi Sethi|Raj Reddy|Rajeev Motwani|C. Mohan|Aho, Sethi and Ullman haunt every computer science graduate.|General knowledge
Sanjay Ghemawat is half of Google’s most famous pair of programmers. Who is the other half?|Jeff Dean|Larry Page|Ken Thompson|Guido van Rossum|They often worked at one keyboard.|General knowledge
Harvard wrote a case study about a Mumbai network that runs with almost no technology and hardly any mistakes. What does it deliver?|Lunch boxes|Newspapers|Milk|Laundry|About 5,000 dabbawalas use painted codes on the lids.|General knowledge
Which Indian woman engineer is called “Rocket Woman” for her work on Mangalyaan and Chandrayaan-2?|Ritu Karidhal|Kalpana Chawla|Tessy Thomas|Anna Mani|She grew up in Lucknow cutting space news out of papers.|General knowledge
“Missile Woman of India” Tessy Thomas worked on which missile?|Agni|Trishul|Nag|Akash|She grew up near the Thumba rocket station.|General knowledge
Which president of India was earlier an aerospace engineer at ISRO and DRDO?|A. P. J. Abdul Kalam|Pranab Mukherjee|K. R. Narayanan|Zakir Husain|He had sold newspapers as a boy.|General knowledge
Which engineer was the chief architect of Aadhaar?|Pramod Varma|Sam Pitroda|Vijay Bhatkar|F. C. Kohli|He later helped to design other parts of India Stack.|General knowledge
Which Infosys co-founder wrote Imagining India?|Nandan Nilekani|S. D. Shibulal|Kris Gopalakrishnan|N. R. Narayana Murthy|A journalist’s talk with him inspired the title of The World Is Flat.|General knowledge
The bestseller The World Is Flat took its title from a chat with Nandan Nilekani. Who wrote it?|Thomas Friedman|Malcolm Gladwell|Walter Isaacson|Yuval Noah Harari|Nilekani had said the playing field was being levelled.|General knowledge
Whose son-in-law became prime minister of the United Kingdom in 2022?|N. R. Narayana Murthy’s|Azim Premji’s|Nandan Nilekani’s|Shiv Nadar’s|Rishi Sunak is married to Akshata Murty.|General knowledge
The wife who lent ₹10,000 to start Infosys had once written an angry postcard to J. R. D. Tata. About what?|A job advert for men only|A late train|A bad car|Her salary|Telco interviewed and hired Sudha Murty.|General knowledge
Which Indian-American air force pilot commanded SpaceX’s Crew-3 flight to the space station in 2021?|Raja Chari|Sunita Williams|Sirisha Bandla|Shubhanshu Shukla|His father had come from Hyderabad to study engineering.|General knowledge
Sunita Williams went to space for about eight days in June 2024. How long did she stay?|Nine months|Nine days|Two years|Three weeks|Trouble with Boeing’s Starliner kept her there until March 2025.|General knowledge
Kiran Mazumdar-Shaw built India’s biggest biotech firm from a rented garage. What had she trained to do?|Brew beer|Fly planes|Design cars|Teach yoga|Nobody would hire a woman as a brewer, so she founded Biocon.|General knowledge
T: The first Asian to win the Turing Award was born in a village in Andhra Pradesh.|Raj Reddy wrote his first letters in the sand.|General knowledge
F: Ajay Bhatt became a billionaire from USB.|He was an Intel employee, and the standard was free.|General knowledge
T: Google’s Sundar Pichai studied metals, not computers, for his first degree.|IIT Kharagpur gave him a silver medal for it.|General knowledge
F: Satya Nadella went to an IIT.|He studied at Manipal after not getting in.|General knowledge
T: Sabeer Bhatia feared investors would steal the Hotmail idea, so he pitched a different product first.|He revealed it only after they passed his test.|General knowledge
T: A co-founder of Infosys chaired India’s identity project with a cabinet minister’s rank.|Nandan Nilekani took the job in 2009.|General knowledge
F: Sundar Pichai was born in the United States.|He was born in Madurai and grew up in Chennai.|General knowledge
T: Parag Agrawal joined Twitter as an engineer ten years before he ran it.|He arrived in 2011 and became chief executive in 2021.|General knowledge
#: In which year did Satya Nadella become Microsoft’s CEO?|2014|2004|2022|1||He was only the third person to hold the job.|General knowledge
#: In which year did Sundar Pichai become Google’s CEO?|2015|2005|2022|1||Alphabet was created at the same time.|General knowledge
#: How many digits were in the number Shakuntala Devi took the 23rd root of?|201|20|500|30|digits|She needed 50 seconds.|Checked December 2026
?: Which IIT did Google’s Sundar Pichai attend? Type the town.|Kharagpur|It was the first IIT, opened in 1951 in a former detention camp.|General knowledge
?: What is the surname shared by physicist Satyendra Nath, botanist-inventor Jagadish Chandra and speaker-maker Amar?|Bose|None of them were closely related.|General knowledge
?: Which memory stick company did Sanjay Mehrotra co-found?|SanDisk|It was first spelt SunDisk.|General knowledge
?: Which company did Vinod Khosla co-found that later gave us Java?|Sun/Sun Microsystems|Oracle bought it in 2010.|General knowledge
&: What connects these people?|Parag Agrawal ; Bhavish Aggarwal ; Nandan Nilekani ; Manohar Parrikar|Studied at IIT Bombay|Ran Twitter|Born in Goa|Founded airlines|One ran Goa instead.|General knowledge
&: What connects these people?|Vinod Khosla ; Sachin Bansal ; Raghuram Rajan ; Deepinder Goyal|Studied at IIT Delhi|Ran the Reserve Bank|Founded shops|From Chennai|The canteen must be good.|General knowledge
&: What connects these people?|Satya Nadella ; Ajay Banga ; Shantanu Narayen|Went to Hyderabad Public School|Ran Microsoft|Played for Deccan Chargers|Won the Bharat Ratna|Very long reunion speeches.|Checked December 2026
&: What connects these people?|Ashish Vaswani ; Niki Parmar ; Noam Shazeer ; Llion Jones|Wrote the Transformer paper|Founded Infosys|Built UPI|Won the Nobel Prize|Eight authors, and all of them later left Google.|General knowledge
&: What connects these?|Google News ; Google Scholar ; FTP ; The Pentium|Indian-born engineers led or began them|All began in Bengaluru|All were sold to Yahoo|All closed in 2010|Bharat, Acharya, Bhushan and Dham.|General knowledge
=: Match the person to the company|Nikesh Arora ~ Palo Alto Networks|Jayshree Ullal ~ Arista|Sanjay Mehrotra ~ Micron|Neal Mohan ~ YouTube|Four dinner tables in California.|General knowledge
=: Match the engineer to the invention|Ajay Bhatt ~ USB|Vinod Dham ~ Pentium|Narinder Kapany ~ Fibre optics|Abhay Bhushan ~ FTP|You are using at least two of them.|General knowledge
=: Match the founder to the US company|Apoorva Mehta ~ Instacart|Baiju Bhatt ~ Robinhood|Vinod Khosla ~ Sun Microsystems|Aravind Srinivas ~ Perplexity|Groceries, shares, computers and answers.|General knowledge
=: Match the ancient scholar to the idea|Panini ~ Grammar rules|Brahmagupta ~ Sums with zero|Pingala ~ Binary-like patterns|Aryabhata ~ The Earth spins|No laptops were involved.|General knowledge
>: Put these bosses in order of taking the top job, earliest first|Shantanu Narayen at Adobe|Satya Nadella at Microsoft|Sundar Pichai at Google|Neal Mohan at YouTube|2007, 2014, 2015 and 2023.|General knowledge
>: Put these ideas in order, oldest first|Brahmagupta’s rules for zero|Bose rings a bell by radio|Fibre optics|USB|628, 1895, the 1950s and 1996.|General knowledge
`,
india: `
Nehru gave India’s first home-built computer its name in 1962. What was it called?|TIFRAC|PARAM|SHAKTI|SIDDHI|It is short for Tata Institute of Fundamental Research Automatic Calculator.|General knowledge
India’s first digital computer, the British-made HEC-2M, started work in 1956. Which institute had it?|Indian Statistical Institute, Kolkata|IIT Kanpur|TIFR, Mumbai|IISc, Bengaluru|P. C. Mahalanobis wanted it for the national plan.|Checked December 2026
In 1978 this computer giant left India rather than give up control of its local business. Which one?|IBM|HP|Honeywell|Burroughs|Coca-Cola had gone for a similar reason. Both came back in the 1990s.|General knowledge
When Texas Instruments opened its Bangalore centre in 1985, its satellite equipment made the last part of the journey how?|By bullock cart|By elephant|By helicopter|By bicycle|It was the first big foreign chip firm to set up there.|Checked December 2026
Who is known as the father of India’s IT industry, and was the first head of TCS?|F. C. Kohli|J. R. D. Tata|Azim Premji|Shiv Nadar|He had come from the Tata electricity company.|General knowledge
Shiv Nadar and friends started this company in 1976 in a rooftop room in Delhi. Which company?|HCL|Wipro|NIIT|CMC|They sold calculators first, to pay for building computers.|General knowledge
HCL’s founders raised their first money by selling which gadget?|Pocket calculators|Radios|Watches|Typewriters|The company was called Microcomp.|Checked December 2026
Before Infosys, N. R. Narayana Murthy started another software firm, which failed. What was it called?|Softronics|Datamatics|Infotech|Compusoft|He gave it about a year and a half.|Checked December 2026
The founders of Infosys all walked out of the same Pune employer in 1981. Which?|Patni Computer Systems|TCS|Wipro|Mastek|Decades later, iGate and then Capgemini bought it.|General knowledge
Wipro began in Amalner, Maharashtra. What did the W stand for?|Western|World|Wheat|Wadia|Western India Products was the start. It sold vegetable oil.|General knowledge
Which soap is made by the company that also gave the world Wipro IT services?|Santoor|Medimix|Cinthol|Margo|Wipro has sold soap since the 1980s.|General knowledge
Its chairman’s 2009 confession said it was like riding a tiger, not knowing how to get off without being eaten. Which company?|Satyam|Wipro|Patni|Mastek|About ₹7,000 crore of its money did not exist.|General knowledge
Read the family construction company “Maytas” backwards and what do you get?|Satyam|A mantra|Maruti|Nothing|Satyam’s attempt to buy it helped uncover the fraud.|General knowledge
“Satyam” was an unlucky name for a company with fake accounts. What does it mean?|Truth|Trust|Tiger|Success|Tech Mahindra bought what was left.|General knowledge
In which state was an electronic voting machine first used, in 1982?|Kerala|Gujarat|Punjab|West Bengal|It was in Paravur. The result was cancelled in court and voted again on paper.|General knowledge
Who made the first mobile phone call in India, in July 1995?|Jyoti Basu|Rajiv Gandhi|Ratan Tata|Sam Pitroda|West Bengal’s chief minister rang the telecom minister, Sukh Ram.|Checked December 2026
When mobile phones began in India, what surprised people about their bills?|You paid to receive calls too|Calls were free at night|You paid per word|Bills came weekly|Incoming calls became free in 2003.|General knowledge
On which day in 1995 did the public internet begin in India?|Independence Day|Republic Day|Diwali|Gandhi Jayanti|VSNL’s lines were jammed and its boss later admitted he had goofed.|General knowledge
Yellow signs saying STD, ISD and PCO once stood on every Indian street. What did PCO stand for?|Public Call Office|Private Call Operator|Phone Charge Outlet|Post and Cable Office|Sam Pitroda’s push for rural phones made them possible.|General knowledge
Sam Pitroda changed India’s phones in the 1980s. Which gadget had he already patented in the US?|An electronic diary|The pager|The fax|The calculator watch|He had never used a telephone before leaving India.|General knowledge
Which Indian body built rugged village telephone exchanges that worked without air conditioning?|C-DOT|ISRO|DRDO|NIC|Earlier imported exchanges wilted in the heat.|General knowledge
What made Indian colour TV sets sell in 1982?|The Asian Games in Delhi|The cricket World Cup|Ramayan|The first Republic Day film|The next year India won the World Cup, in colour.|General knowledge
In 1975 an American satellite was lent to India for a year. What did it do?|Beamed TV to 2,400 villages|Spied on borders|Guided ships|Counted tigers|The project was called SITE.|General knowledge
Which train-booking wonder went on trial in Delhi in the mid-1980s?|Computerised reservations|Talking timetables|Plastic tickets|Phone booking|Before that, clerks kept your seat in a paper ledger.|General knowledge
Who designed the rupee sign ₹, adopted in 2010?|D. Udaya Kumar|R. K. Laxman|Satyajit Ray|Sunil Kumar|He was a design researcher at IIT Bombay, about to start work at IIT Guwahati.|General knowledge
The ₹ sign mixes the Roman letter R with a letter from which script?|Devanagari|Tamil|Bengali|Urdu|The two lines at the top recall the flag.|General knowledge
In 2010 Ranjana Sonawane, from a village in Maharashtra, received the first of something now held by over a billion people. What?|An Aadhaar number|A Jan Dhan account|A RuPay card|A voter card|Her village was Tembhli.|General knowledge
What does the Aadhaar logo show?|A fingerprint inside a sun|An eye inside a wheel|A lotus of numbers|A hand holding a key|Atul Sudhakar Pande won a contest with it.|General knowledge
A retired judge in his eighties took Aadhaar to court. What did the Supreme Court declare in his case in 2017?|Privacy is a fundamental right|Aadhaar is illegal|The internet is free|Fingerprints are property|He was Justice K. S. Puttaswamy.|General knowledge
In 2015 a law student got Section 66A struck down. What had it been used for?|Arresting people over online posts|Blocking films|Taxing websites|Banning cyber cafes|Her name is Shreya Singhal.|General knowledge
UPI was launched in April 2016 by a central bank governor who had once predicted a global crisis. Who?|Raghuram Rajan|Urjit Patel|Shaktikanta Das|D. Subbarao|Banks’ apps followed in August.|General knowledge
Which landmark began accepting UPI for tickets in 2024?|The Eiffel Tower|Big Ben|The Statue of Liberty|The Colosseum|It was announced around Republic Day, when France’s president was the guest.|General knowledge
Which neighbour was the first country to adopt India’s UPI QR standard, in 2021?|Bhutan|Nepal|Sri Lanka|Bangladesh|It already accepted RuPay cards.|General knowledge
RuPay is India’s answer to Visa. Which two words make up the name?|Rupee and payment|Rural and pay|Royal and pay|Rupee and play|NPCI launched it in 2012.|General knowledge
How can somebody with no smartphone use UPI 123PAY?|By making a phone call|By post|With a smart ring|By shouting|It works on basic button phones.|General knowledge
What does ONDC want to do for online shopping?|What UPI did for payments|Ban discounts|Deliver by drone|Replace GST|It lets buyers and sellers on different apps trade with each other.|General knowledge
Which public service lets you walk into an airport using your face?|DigiYatra|DigiLocker|UMANG|FASTag|It began at Delhi, Bengaluru and Varanasi.|General knowledge
Which IIT created SHAKTI, a family of open processors?|IIT Madras|IIT Delhi|IIT Bombay|IIT Roorkee|It uses the free RISC-V design.|General knowledge
A 1989 fire destroyed much of India’s early chip dream. In which city was the factory?|Mohali|Hyderabad|Bengaluru|Pune|Semiconductor Complex Limited took years to recover.|General knowledge
In September 2025 the prime minister was handed a space-ready Indian processor. Whose name does it carry?|Vikram|Aryabhata|Kalam|Raman|The 32-bit chip was developed by ISRO and the lab in Mohali.|General knowledge
In which Gujarat town did the American firm Micron build a chip assembly plant?|Sanand|Dholera|Bhuj|Anand|Tata had already made the place famous for the Nano.|General knowledge
Which carmaker’s parent group is building a big chip factory at Dholera with Taiwan’s Powerchip?|Tata|Mahindra|Maruti|Hyundai|A separate Tata plant is in Assam.|General knowledge
India’s first satellite was launched in 1975 from which country?|The Soviet Union|The US|France|India|Aryabhata later appeared on the two-rupee note.|General knowledge
Where could you find a picture of the satellite Aryabhata in the 1970s and 80s?|On the ₹2 note|On matchboxes by law|On every stamp|On the ₹100 note|Mangalyaan got the ₹2,000 note.|General knowledge
Mangalyaan cost less to send to Mars than which 2013 film cost to make?|Gravity|Interstellar|Krrish 3|Avatar|The mission cost about $74 million.|General knowledge
Mangalyaan’s cost per kilometre was famously compared with what?|An auto-rickshaw ride|A flight to Goa|A bullock cart|A litre of milk|It worked out at about ₹7 a kilometre.|General knowledge
What did Chandrayaan-1 help to find in 2008–09?|Signs of water on the Moon|A cave city|Gold|Moonquakes|A NASA instrument on board confirmed it.|General knowledge
What is the name of the spot where Chandrayaan-3 landed?|Shiv Shakti|Jawahar|Tiranga|Vikram Point|Tiranga is where Chandrayaan-2 came down, and Jawahar is Chandrayaan-1’s.|General knowledge
Chandrayaan-3’s rover Pragyan had something carved into its wheels, to print on the lunar soil. What?|India’s emblem and ISRO’s logo|The word “Namaste”|A map of India|Team signatures|The soil there turned out to be too clumpy for a clear print.|General knowledge
ISRO’s heaviest rocket, the LVM3, is nicknamed after a film hero. Which?|Baahubali|Singham|Krrish|Robot|It can lift about four tonnes to a high orbit.|General knowledge
Which Indian rocket earned the nickname “naughty boy” for its failures?|GSLV|PSLV|SLV|LVM3|It has behaved much better since.|General knowledge
In 1984 Indira Gandhi asked Rakesh Sharma how India looked from space. His answer quoted what?|A poem by Iqbal|The national anthem|The Gita|A film song by Kishore Kumar|“Saare jahan se achha”, better than the whole world.|General knowledge
Who became the first Indian on the International Space Station, in 2025?|Shubhanshu Shukla|Rakesh Sharma|Prasanth Nair|Angad Pratap|He flew on the private Axiom-4 mission.|General knowledge
Vyommitra is being prepared to fly on Gaganyaan. What is she?|A humanoid robot|A fighter pilot|A monkey|A satellite|Her name means “friend in space”.|General knowledge
In January 2025 ISRO became the fourth space agency to do what?|Dock two spacecraft in orbit|Land on Mars|Orbit the Sun|Launch from the sea|The mission was called SpaDeX.|General knowledge
NISAR, launched from India in 2025, scans the Earth by radar. Who was ISRO’s partner?|NASA|Japan’s JAXA|Europe’s ESA|Russia|It can spot the ground moving by a centimetre.|General knowledge
What is NavIC?|India’s own satellite navigation|A naval computer|A taxi app|An operating system|India had been refused GPS data during the Kargil war, the story goes.|General knowledge
Why are ISRO’s rockets launched from Sriharikota on the east coast?|They gain speed from the Earth’s spin|It never rains|It is close to Delhi|It is the highest place|They also fly out over the sea.|General knowledge
The weather satellite METSAT was renamed in 2003 in memory of whom?|Kalpana Chawla|Vikram Sarabhai|Homi Bhabha|Satish Dhawan|It became Kalpana-1.|Checked December 2026
Who gives his name to the launch centre at Sriharikota?|Satish Dhawan|Homi Bhabha|A. P. J. Abdul Kalam|C. V. Raman|He took the blame for a failed launch in 1979, and gave Kalam the stage for the success.|General knowledge
India’s PARAM supercomputers came from which organisation?|C-DAC|ISRO|TIFR|BARC|It was set up in Pune in 1988 to build them.|General knowledge
Which low-cost tablet did India launch for students in 2011?|Aakash|Simputer|Vidya|Udaan|It was made by DataWind for under $50.|General knowledge
BharOS, unveiled in 2023, is a phone operating system from where?|IIT Madras|Jio|ISRO|Zoho|It ships with no apps you can’t delete.|General knowledge
What is BOSS, as used on some Indian government computers?|A version of Linux|A payroll system|A firewall|A typing tutor|It stands for Bharat Operating System Solutions.|General knowledge
Which state built K-FON, its own internet network for homes and offices?|Kerala|Karnataka|Goa|Tamil Nadu|The state had declared internet access a basic right.|General knowledge
India’s first technology park opened in 1990. Where?|Thiruvananthapuram|Bengaluru|Hyderabad|Gurugram|It is called Technopark.|General knowledge
Which town of palaces has Infosys’s giant training campus?|Mysuru|Jaipur|Udaipur|Gwalior|The building looks like it was borrowed from Rome.|General knowledge
In 2023 Narayana Murthy started a national argument by saying young Indians should work how many hours a week?|70|40|55|100|Sleep was not consulted.|General knowledge
What did Reliance’s 2003 “Monsoon Hungama” offer put in millions of hands for ₹501?|A mobile phone|An umbrella|A TV|A laptop|It made phones something everyone could own.|General knowledge
Which Indian phone network was run by the government and launched in October 2000?|BSNL|MTNL|VSNL|Airtel|It had been a government department until the day before.|General knowledge
The .in web address belongs to India. What is the Hindi version of it?|.भारत|.हिंद|.देश|.इंडिया|It went live in 2014.|General knowledge
Which typing standard has put the same Indian letters on the same keys since the 1980s?|InScript|QWERTY Hindi|Akruti|Kruti Dev|Once you know it in Hindi, you can nearly type in Tamil.|General knowledge
Which messaging platform carried Bhashini and IIT Madras’s “Jugalbandi” helper to villagers in 2023?|WhatsApp|Telegram|SMS only|Koo|People could ask about government schemes in their own language.|General knowledge
The e-rupee is a digital form of cash. Who issues it?|Reserve Bank of India|NPCI|Paytm|State Bank of India|The public trial began in December 2022.|General knowledge
Which Indian company built and runs much of the GST network’s software?|Infosys|TCS|Wipro|HCL|It became a meme on every tax deadline.|General knowledge
Which Indian firm runs the passport service centres?|TCS|Infosys|Wipro|Tech Mahindra|The wait fell from all day to about an hour.|General knowledge
Which Indian firm’s banking software, Finacle, runs banks in dozens of countries?|Infosys|TCS|Wipro|Polaris|TCS’s rival product is called BaNCS.|General knowledge
In 2020 an Indian city got the country’s first metro line for trains without drivers. Which?|Delhi|Mumbai|Chennai|Kochi|It was the Magenta Line.|General knowledge
TCS passed which American rival in 2020 to become, briefly, the world’s most valuable IT services company?|Accenture|Cognizant|DXC|Oracle|The two have swapped places since.|General knowledge
Which IT giant started in Chennai in 1994 as a unit of an American credit data company?|Cognizant|HCL|Mphasis|Mindtree|Its parent was Dun & Bradstreet.|General knowledge
The 2000 scare that computers would fail at New Year was a gift to Indian IT. What was it called?|Y2K|Dotcom|ILOVEYOU|Millennium Round|Thousands of engineers were hired to check old code.|General knowledge
Which city started calling itself Cyberabad in the late 1990s?|Hyderabad|Ahmedabad|Faridabad|Aurangabad|HITEC City was its showpiece.|General knowledge
Bengaluru’s Electronics City was dreamt up in the 1970s by the head of a state company. What did R. K. Baliga want to make Bengaluru?|The Silicon Valley of India|A garden city|A film city|The new capital|People thought he was dreaming.|General knowledge
Bengaluru’s Bellandur lake, next to the tech parks, made world news for doing what?|Catching fire|Turning pink|Freezing|Vanishing overnight|Sewage, foam and waste were to blame.|General knowledge
T: India’s first voting machines were made by government electronics companies.|BEL and ECIL still make them.|General knowledge
F: Indian voting machines are connected to the internet.|They are stand-alone devices with no network link.|General knowledge
T: Infosys took so long to import its first computer that it began work at a client’s office.|Permits and phone lines could take a year or more.|General knowledge
F: TCS stands for Tech Consulting Systems.|It is Tata Consultancy Services.|General knowledge
T: ISRO’s church at Thumba was given up by the villagers after their bishop asked them at Mass.|Sarabhai and Kalam both remembered the moment.|General knowledge
T: Parts of India’s first rocket were carried on a bicycle.|The photo is as famous as the bullock cart one.|General knowledge
F: India has never had a private rocket launch.|Skyroot flew one in 2022.|General knowledge
T: India’s UPI passed 10 billion payments in a single month in August 2023.|Two years later it passed 20 billion.|General knowledge
F: The Simputer sold more than a million units.|It sold only a few thousand.|Checked December 2026
T: C-DAC and C-DOT both start with the word Centre.|The government likes a pattern.|General knowledge
#: How many satellites did one PSLV put into orbit in February 2017?|104|10|250|12|satellites|All but three were foreign.|General knowledge
#: In which year did the Satyam scandal break?|2009|1999|2019|1||The confession came in January.|General knowledge
#: In which year did IBM close its Indian business?|1978|1960|1995|2||It returned through a deal with Tata in 1992.|General knowledge
#: India’s first mobile call was made in which year?|1995|1980|2005|1||The public internet arrived two weeks later.|General knowledge
#: In which year was the ₹ sign adopted?|2010|1990|2020|1||Keyboards took a while to catch up.|General knowledge
#: How many languages does the panel on an Indian banknote show, not counting Hindi and English?|15|5|30|2|languages|App designers feel the pain.|General knowledge
#: India sits on five and a half hours ahead of GMT. How many time zones does it officially use?|1|0|6|0||Sunrise in the far east can be two hours before the west.|General knowledge
?: Which Indian city has tech parks, filter coffee and traffic worthy of its own hashtag, #PeakBengaluru?|Bengaluru/Bangalore|You could have walked by now.|General knowledge
?: Which word, meaning “foundation”, names India’s 12-digit identity number?|Aadhaar/Aadhar|Over a billion people have one.|General knowledge
?: Name the rover that rolled onto the Moon from Chandrayaan-3.|Pragyan|It means wisdom.|General knowledge
?: Which state-run company brought the public internet to India in 1995?|VSNL|Tata bought it in 2002.|General knowledge
?: Which Indian mathematician’s name was given to the country’s first satellite?|Aryabhata/Aryabhatta|He lived about 1,500 years ago.|General knowledge
&: What connects these words?|Maitri ; Arunika ; Arka ; Pratyush|Names of Indian machines and missions in science|Cricketers|Start-up founders|Types of sari|Arka, Arunika and Pratyush are supercomputers. Maitri is an Antarctic base.|General knowledge
&: What connects these companies?|TCS ; Infosys ; Wipro ; HCL|India’s big IT exporters|All based in Pune|All founded after 2000|All owned by Tata|Uncles ask which one you work for.|General knowledge
&: What connects these words?|Thumba ; Sriharikota ; Kulasekarapattinam|Rocket launch sites|Moon craters|IT parks|Supercomputers|The third is being built in Tamil Nadu.|General knowledge
&: What connects these?|Aadhaar ; UPI ; DigiLocker ; eSign|Parts of India Stack|Apps from Paytm|Companies owned by TCS|Banned apps|Identity, payments, papers and signatures.|General knowledge
&: What connects these places?|Electronics City ; HITEC City ; Technopark ; SIPCOT Siruseri|Indian technology parks|Metro stations in Delhi|ISRO centres|Film studios|Bengaluru, Hyderabad, Thiruvananthapuram and Chennai.|General knowledge
&: What connects these numbers?|VSNL ; BSNL ; MTNL|State telephone companies|Space missions|Private banks|Indian chips|Two of them still pick up, eventually.|General knowledge
=: Match the IT giant to its other product|Wipro ~ Santoor soap|Infosys ~ Finacle|TCS ~ Passport centres|HCL ~ Calculators|One keeps your hands clean.|General knowledge
=: Match the name to its meaning|Aadhaar ~ Foundation|Pragyan ~ Wisdom|Vyommitra ~ Friend in space|Satyam ~ Truth|One of these aged badly.|General knowledge
=: Match the lab to its creation|IIT Madras ~ SHAKTI chip|C-DAC ~ PARAM|TIFR ~ TIFRAC|ISRO ~ NavIC|Nobody outside knows what the letters stand for.|General knowledge
=: Match the first to the place|Voting machine ~ Kerala|Aadhaar number ~ Maharashtra|Driverless metro ~ Delhi|Uber cash rides ~ Hyderabad|India likes a pilot project.|General knowledge
>: Put these IT stories in order, oldest first|TIFRAC is named|IBM leaves|Texas Instruments arrives|The Satyam scandal|1962, 1978, 1985 and 2009.|General knowledge
>: Put these Indian phones and networks in order, oldest first|The first mobile call|BSNL begins|The last telegram|Jio launches|1995, 2000, 2013 and 2016.|General knowledge
>: Put these space firsts in order, oldest first|First rocket from Thumba|Rakesh Sharma in space|Mangalyaan reaches Mars|Shukla on the space station|1963, 1984, 2014 and 2025.|General knowledge
>: Put these payment steps in order, oldest first|NPCI is set up|RuPay launches|UPI launches|The e-rupee trial|2008, 2012, 2016 and 2022.|General knowledge
Denied an American supercomputer in the 1980s, India gave Vijay Bhatkar three years and about 30 crore rupees to build one. Its name means “supreme” in Sanskrit. Name it.|PARAM|Aryabhata|Garuda|Vikram|In 1990 a prototype came second at a supercomputing show in Zurich.|PARAM
In 1981 ISRO put a satellite on a bullock cart, in a photo the world still loves. Why not a lorry?|The metal would spoil an antenna test|The road was flooded|There was a fuel strike|It was a publicity stunt|The satellite was called APPLE.|Ariane_Passenger_Payload_Experiment
India’s first rocket launch in 1963 was run from a church in a Kerala fishing village. What was the bishop’s house used for?|An office|A fuel store|A hospital|A radio station|The church at Thumba is now a space museum.|Thumba_Equatorial_Rocket_Launching_Station
In 1981 an engineer borrowed ₹10,000 from his wife and started a company with six friends. Getting a phone line took about a year. Which company?|Infosys|Wipro|TCS|HCL|The wife, Sudha Murty, is a well-known author.|Infosys
The logo of this IT giant once held a sunflower, a reminder that it began by selling cooking oil. Which company?|Wipro|Infosys|Mindtree|Zoho|Azim Premji left Stanford at 21 to take over when his father died.|Wipro
Two engineers who shared a surname but no family quit Amazon in 2007 to sell books from a Bengaluru flat. The first order was hard to find in shops. What was their site?|Flipkart|Snapdeal|Crossword|Infibeam|The book was Leaving Microsoft to Change the World.|Flipkart
He launched a free email service on 4 July 1996 as a nod to independence from office email. The capital letters in its name were HTML. Who was this Bengaluru-schooled founder?|Sabeer Bhatia|Vinod Khosla|Vinod Dham|Ajay Bhatt|It was first written HoTMaiL.|Outlook.com
&: What connects these people?|Satya Nadella ; Sundar Pichai ; Arvind Krishna ; Anil Chakravarthy|Indian-born heads of US tech giants|All studied at IIT Bombay|All founded start-ups in Pune|All won the Padma Shri for cricket|Microsoft, Google, IBM and Adobe.|Indian_diaspora
&: What connects these?|Vinod Dham ; Ajay Bhatt ; The Pentium ; USB|Indian-born engineers and their work at Intel|All from Microsoft|Nobel winners|Indian railway projects|Dham is often called the father of the Pentium.|Vinod_Dham
&: What connects these words?|Aryabhata ; Vikram ; Bhaskara ; Aditya|Names India has given to space hardware|Languages on rupee notes|Indian supercomputers|Founders of Infosys|A mathematician, a lander, another mathematician and the Sun.|Indian_space_programme
?: India accounts for close to half of the world’s real-time digital payments, mostly thanks to a system with a three-letter name. Type it.|UPI|Even the coconut seller has a QR code.|Unified_Payments_Interface
Which company bought most of Flipkart in 2018?|Walmart|Amazon|Alibaba|Google|The deal was worth about $16 billion.|Flipkart
Who founded OYO as a teenager?|Ritesh Agarwal|Bhavish Aggarwal|Kunal Shah|Nithin Kamath|He received a Thiel Fellowship, which pays people to skip college.|Oyo_Rooms
Which company launched 4G across India with very cheap data in 2016?|Jio|Airtel|BSNL|Idea|Streaming at family dinners was never the same.|Jio
Which Indian-born engineer became CEO of Microsoft in 2014?|Satya Nadella|Sundar Pichai|Shantanu Narayen|Arvind Krishna|He was born in Hyderabad and loves cricket.|Satya_Nadella
Which Indian-born engineer became CEO of IBM in 2020?|Arvind Krishna|Satya Nadella|Ajay Banga|Parag Agrawal|He studied at IIT Kanpur.|Arvind_Krishna
What was the Simputer?|A low-cost Indian handheld computer|A chess computer|A satellite|A cooking robot|Designers in Bengaluru built it for people new to computers.|Simputer
Which software company did Sridhar Vembu co-found?|Zoho|Wipro|Freshworks|Mindtree|He moved to a village in Tamil Nadu and kept running it.|Sridhar_Vembu
What did Vikram Sarabhai help to start?|India’s space programme|Indian Railways|Bollywood|The IPL|Chandrayaan’s Vikram lander is named after him.|Vikram_Sarabhai
What is Bhashini?|A government language-translation platform|A satellite|A phone brand|A payment app|It aims to make digital services work in many Indian languages.|Digital_India
T: An Indian rocket launched 104 satellites in one go in 2017.|It set a world record at the time.|PSLV-C37
F: Chandrayaan-2’s lander touched down safely in 2019.|It crashed, but the orbiter kept working. Chandrayaan-3 succeeded in 2023.|Chandrayaan-2
T: India banned TikTok in 2020.|Dozens of other Chinese apps went at the same time.|TikTok
#: In which year was ISRO founded?|1969|1940|2000|3||It was formed on Independence Day.|ISRO
#: In which year did Chandrayaan-3 land on the Moon?|2023|2000|2025|1||The date, 23 August, is now National Space Day.|Chandrayaan-3
>: Put these Indian space missions in order, oldest first|Aryabhata|Chandrayaan-1|Mangalyaan|Chandrayaan-3|1975, 2008, 2013 and 2023.|Indian_space_programme
>: Put these companies in order, oldest first|Wipro|TCS|Infosys|Flipkart|1945, 1968, 1981 and 2007.|Information_technology_in_India
>: Put these Indian milestones in order, oldest first|PARAM 8000 supercomputer|UIDAI is set up|UPI launches|Chandrayaan-3 lands|1991, 2009, 2016 and 2023.|Digital_India
>: Put these Indian start-ups in order, oldest first|Flipkart|Zomato|Paytm|OYO|2007, 2008, 2010 and 2013.|Startup_India
=: Match the founder to the company|Azim Premji ~ Wipro|Nithin Kamath ~ Zerodha|Deepinder Goyal ~ Zomato|Sridhar Vembu ~ Zoho|Premji inherited the family firm and transformed it.|Information_technology_in_India
=: Match the mission to its target|Chandrayaan ~ Moon|Mangalyaan ~ Mars|Aditya-L1 ~ Sun|Gaganyaan ~ People in orbit|Gaganyaan is India’s crewed spaceflight programme.|Gaganyaan
`,
helpdesk: `
IBM engineer David Bradley chose three keys far apart so that nobody would restart a computer by accident. At an anniversary event he joked that he invented it, but who made it famous?|Bill Gates|Steve Jobs|Linus Torvalds|Michael Dell|Gates was sitting next to him at the time.|Control-Alt-Delete
In 1978 a marketing man at DEC sent the same message to about 400 people on ARPANET. It sold some computers and annoyed nearly everyone. What had he invented?|Spam email|The newsletter|The out-of-office reply|The chain letter|Gary Thuerk prefers to call it e-marketing.|Email_spam
In 2017 an Amazon engineer tried to remove a few servers and removed far too many. Large parts of the web went down for hours. What was the cause?|A typo|A power cut|A hacker|A squirrel|Amazon’s own status page failed too, because it ran on the same system.|Amazon_S3
In the 1990s a Finnish student asked for port number 22 for his new secure login tool, because it sat between FTP and Telnet. He got it the next day. Which tool?|SSH|VPN|PGP|SSL|Tatu Ylönen wrote it after a password-stealing attack at his university.|Secure_Shell
Use capitals, numbers and symbols, and change it every 90 days: a US standards manager wrote this advice in 2003. In 2017 he said he regretted it. What was the advice about?|Passwords|Email|Usernames|File names|Bill Burr’s rules made life harder for people, not for computers.|Password
&: What connects these?|A teapot ; A missing page ; Too many requests ; A payment nobody asked for|HTTP status codes|Kitchen disasters|Error sounds in Windows|Help desk ticket types|418, 404, 429 and 402.|List_of_HTTP_status_codes
&: What connects these?|A duck ; A tomato ; A waterfall ; A kanban card|Ways of working in software|Emojis in Slack|Linux mascots|Google logos|Debugging, the Pomodoro timer, and two ways to run projects.|Software_development_process
&: What connects these?|Clippy ; Rover the dog ; A wizard called Merlin|Microsoft’s on-screen helpers|Characters in Minecraft|Pixar short films|Apple’s first voice assistants|Clippy’s real name was Clippit.|Office_Assistant
?: This helpful paperclip popped up whenever you typed “Dear”. Name it.|Clippy/Clippit|Time magazine listed it among the 50 worst inventions.|Office_Assistant
What is the most famous piece of IT advice?|Turn it off and on again|Buy a new one|Blow on it|Ask your nephew|Restarting clears out whatever was stuck.|Reboot
What does Ctrl + C do in a terminal?|Stops the running program|Copies text|Clears the screen|Closes the lid|It sends an interrupt signal.|Control-C
What does HTTP status 503 mean?|Service unavailable|Success|Found|Bad gateway|The server is overloaded or having a lie down.|List_of_HTTP_status_codes
What does status 429 mean?|Too many requests|Not found|Payment required|Moved|In other words, calm down.|List_of_HTTP_status_codes
What does “ping” test?|Whether a machine answers|Your Wi-Fi password|Disk space|Screen colours|It is named after the sound of sonar.|Ping_(networking_utility)
What does “chmod” change?|File permissions|The wallpaper|The password|The clock|Typing 777 is not a security strategy.|Chmod
What does “grep” do?|Searches text|Grabs screenshots|Groups windows|Repairs disks|The name comes from an editor command: g/re/p.|Grep
Which language is the default on many Linux terminals?|Bash|Latin|Word|Paint|It stands for Bourne-Again Shell.|Bash_(Unix_shell)
What is “technical debt”?|The cost of quick fixes later|An unpaid phone bill|A laptop on hire|A missing cable|You always pay it back, with interest.|Technical_debt
What is a “sprint” in Scrum?|A short, fixed period of work|A race to the lift|A quick meeting|A deadline nobody agreed|It lasts a month at most.|Scrum_(software_development)
What is the “happy path”?|When everything goes right|The way to the canteen|A music playlist|A fast cable|Users will not follow it.|Happy_path
What does “legacy system” politely mean?|Old but still needed|Award-winning|Brand new|Inherited money|Nobody dares switch it off.|Legacy_system
What is “scope creep”?|A project growing without control|A spider in the server room|A slow microscope|A spy app|It begins with “just one small thing”.|Scope_creep
What is a “daemon” on Unix?|A background program|A virus|An angry user|A game boss|The name is inspired by Maxwell’s demon.|Daemon_(computing)
What is /dev/null?|A place where data vanishes|A developer’s home|A broken disk|A login page|Send your complaints there.|Null_device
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
exits: `
When this Stockholm company listed in New York in 2018, the stock exchange proudly hung out a Swiss flag by mistake. Which company?|Spotify|Skype|Klarna|King|It sold no new shares at all, which was unusual too.|Spotify
Google bought this London AI lab in 2014. Its founders insisted that their work must not be used for weapons or surveillance. Which lab?|DeepMind|Stability AI|Graphcore|Element AI|It went on to build AlphaGo and AlphaFold.|Google_DeepMind
In 2006 two founders announced the sale of their video site in a shaky clip, joking that two kings had got together: the king of video and the king of search. Who was the king of search?|Google|Yahoo|Microsoft|AOL|YouTube was about 20 months old and fetched $1.65 billion.|YouTube
Jan Koum once collected food stamps from a welfare office in Mountain View. In 2014 he signed a $19 billion sale against that same building’s door. What had he built?|WhatsApp|Instagram|Skype|Viber|He had grown up in a village near Kyiv.|WhatsApp
Turned down for a job by X in 2009, Brian Acton tweeted that he looked forward to life’s next adventure. Five years later X bought that adventure for $19 billion. What is X?|Facebook|Google|Apple|Yahoo|Twitter had turned him down as well.|Brian_Acton
In late 1996 Apple went shopping for an operating system and came home with its own co-founder. Which company did it buy?|NeXT|Be Inc.|Palm|Pixar|It nearly bought Be, run by another former Apple executive. NeXT’s software became the base of Mac OS X.|NeXT
Which 2006 sale made Steve Jobs the largest individual shareholder in Disney?|Pixar|NeXT|Beats|Lucasfilm|Jobs had bought the business from George Lucas’s company in 1986.|Pixar
A future basketball team owner wanted to hear Indiana University games in Texas, so he helped build an online radio site. Yahoo paid $5.7 billion for it in 1999. Who is he?|Mark Cuban|Steve Ballmer|Larry Ellison|Paul Allen|Yahoo later shut Broadcast.com down.|Broadcast.com
Stewart Butterfield twice set out to make an online game and twice failed. The first one left behind Flickr. Which work tool came out of the second?|Slack|Trello|Zoom|Asana|The game was called Glitch. Salesforce paid about $27.7 billion for its leftover chat tool.|Slack_(software)
Marissa Mayer promised “not to screw it up” when Yahoo paid $1.1 billion for this site in 2013. By 2019 it was sold for a reported few million. Which site?|Tumblr|Flickr|GeoCities|Delicious|The buyer was Automattic, the company behind WordPress.com.|Tumblr
In 2000 the founders of a small DVD-by-post firm offered to sell it to Blockbuster for $50 million. They were turned away. Which firm?|Netflix|Redbox|LoveFilm|Hulu|Blockbuster filed for bankruptcy ten years later.|Netflix
In 1999 the portal Excite passed on buying a student search project for under a million dollars. What was it?|Google|AltaVista|Ask Jeeves|Lycos|The price was reportedly talked down to about $750,000. Still no.|Google
Its filing asked for exactly $2,718,281,828. Which number was Google’s 2004 share sale winking at?|e|Pi|The golden ratio|A googol|A year later it sold 14,159,265 shares, which are the digits of pi after the 3.|Google
Google bought this phone maker for $12.5 billion, then sold most of it to Lenovo for $2.9 billion two years later, keeping most of the patents. Which one?|Motorola Mobility|HTC|Palm|Nokia|It was the company whose engineer made the first handheld mobile call.|Motorola_Mobility
Before Google bought his start-up in 2005, Andy Rubin reportedly pitched it to executives in Seoul, who laughed him out of the room. Which company missed out?|Samsung|LG|Hyundai|Pantech|Samsung went on to become the biggest seller of Android phones.|Android_(operating_system)
A designer known as the “father of the iPod” left Apple and made a thermostat interesting enough for Google to pay $3.2 billion. What was the company?|Nest|Ring|Dropcam|Philips Hue|Tony Fadell started it after being annoyed by the thermostat in his holiday home.|Google_Nest
Thousands of backers had put money into this headset on Kickstarter. When Facebook paid $2 billion for the company, they got no share of it. Which company?|Oculus|Magic Leap|Pebble|Fitbit|Palmer Luckey built the early prototypes as a teenager.|Reality_Labs
A 2018 takeover led thousands of coders to move their projects to GitLab in protest. What was being bought?|GitHub|Stack Overflow|npm|Red Hat|Microsoft paid $7.5 billion, and most of them stayed or came back.|GitHub
The creator of Minecraft tweeted that he wanted to sell his share and move on with his life. Which company called?|Microsoft|Sony|Nintendo|Google|It paid $2.5 billion for Mojang in 2014.|Mojang_Studios
It began as a man livestreaming his whole life from a camera on his cap. Gamers took over, and Amazon paid about $970 million in 2014. What is it now?|Twitch|YouTube Live|Periscope|Mixer|The original site was called Justin.tv, after Justin Kan.|Twitch_(service)
Adobe agreed to pay $20 billion for this design tool in 2022. Regulators objected, so it paid a $1 billion break-up fee instead. Which tool?|Figma|Canva|Sketch|InVision|Figma listed its own shares in 2025.|Figma
In 2024 its founders reportedly turned down $23 billion from Google. In 2025 they said yes to $32 billion. Which cloud security firm?|Wiz|CyberArk|Zscaler|Snyk|It became Google’s biggest purchase ever. The deal closed in March 2026.|Wiz,_Inc.
Nvidia’s $40 billion bid for this Cambridge chip designer collapsed in 2022. It went public instead. Which company?|Arm|Imagination|Graphcore|Xilinx|Its designs sit inside almost every smartphone.|Arm_Holdings
Sixteen months old and not yet profitable, this company’s shares more than doubled on their first day in August 1995. Many date the dot-com boom from it. Which company?|Netscape|Amazon|Yahoo|eBay|Its co-founder Marc Andreessen was 24.|Netscape
Phanindra Sama couldn’t get a ticket home from Bengaluru one Diwali. Which company, sold to Ibibo in 2013, came out of that spoilt holiday?|redBus|MakeMyTrip|Ola|Yatra|He and two friends from BITS Pilani built it.|RedBus
Grofers changed its name in 2021 to promise speed. Zomato bought it a year later. What is it called now?|Blinkit|Zepto|Dunzo|Instamart|Within a few years it was central to Zomato’s business.|Blinkit
In March 1999 which company became the first from India to list on Nasdaq?|Infosys|Wipro|Satyam|Rediff|A few months later, millions more Indians were asking what Nasdaq was.|Infosys
In June 2026 a rocket company raised $75 billion in its share sale and listed on Nasdaq. Which one?|SpaceX|Blue Origin|Rocket Lab|Boeing|Months earlier it had merged with Elon Musk’s AI firm, xAI.|SpaceX
In 2026 SpaceX agreed to pay about $60 billion for the start-up behind an AI coding tool named after something that blinks. Which tool?|Cursor|Copilot|Replit|Windsurf|Its maker is called Anysphere.|Cursor_(code_editor)
The $165 billion deal was announced in January 2000, weeks before the crash. It is often called the worst merger in history. Who joined AOL?|Time Warner|Disney|Viacom|CBS|AOL’s dial-up business was worth far less once broadband arrived.|AOL
&: What connects these companies?|Skype ; LinkedIn ; GitHub ; Activision Blizzard|All bought by Microsoft|All founded in Seattle|All once owned by Yahoo|All failed share sales|They cost $8.5 billion, $26 billion, $7.5 billion and $69 billion.|List_of_mergers_and_acquisitions_by_Microsoft
&: What connects these?|Shazam ; Beats ; Siri ; NeXT|All bought by Apple|All named after people|All invented in Sweden|All made headphones|Siri was an independent app before Apple bought it in 2010.|List_of_mergers_and_acquisitions_by_Apple
&: What connects these?|Waze ; YouTube ; Fitbit ; DeepMind|All bought by Google|All began in Israel|All launched in 2006|All sold to Meta|Only Waze is from Israel, which is where a hasty quizzer falls.|List_of_mergers_and_acquisitions_by_Alphabet
&: What connects these names?|Blockbuster ; Excite ; Friendster ; Yahoo in 2008|All turned down a deal they came to regret|All bought Netflix|All founded by Jerry Yang|All moved to Texas|Yahoo refused $44.6 billion from Microsoft. In 2017 its main business fetched about $4.5 billion.|Yahoo
&: What connects these?|Whole Foods ; Twitch ; Ring ; Zappos|All bought by Amazon|All sell shoes|All began in Austin|All bought by Walmart|A grocer, a streaming site, a doorbell and a shoe shop.|List_of_mergers_and_acquisitions_by_Amazon
?: IBM paid $34 billion in 2019 for a Linux company named after a piece of clothing. Name it.|Red Hat/Redhat|Its co-founder used to wear his grandfather’s red Cornell lacrosse cap.|Red_Hat
?: In October 2022 a new owner walked into this company’s headquarters carrying a sink. Name the company.|Twitter/X|“Let that sink in,” he posted.|Acquisition_of_Twitter_by_Elon_Musk
?: Java, MySQL and Solaris all changed hands when this company bought Sun Microsystems in 2010. Who bought it?|Oracle/Oracle Corporation|MySQL’s creator promptly started a rival version named after his other daughter.|Sun_Microsystems
?: In 2013 this disappearing-photo app said no to a reported $3 billion from Facebook. Name it.|Snapchat/Snap|It went public in 2017.|Snapchat
?: PayPal’s buyer in 2002 was the auction site where most of its users already were. Name it.|eBay/E-bay|Elon Musk put much of his share into SpaceX and Tesla.|PayPal
#: How many employees did Instagram have when Facebook paid $1 billion for it?|13|1|300|6|employees|That is about $77 million each.|Instagram
#: How many dollars did one share cost in Facebook’s 2012 share sale?|38|5|150|7|dollars|A trading glitch spoiled the first day.|Initial_public_offering_of_Facebook
#: How many billion dollars did Elon Musk pay for Twitter?|44|5|150|5|billion|He tried to back out, then went through with it.|Acquisition_of_Twitter_by_Elon_Musk
#: About how many employees did WhatsApp have when Facebook bought it?|55|5|1000|35|employees|They were serving about 450 million users.|WhatsApp
>: Put these Google purchases in order, oldest first|Android|YouTube|Nest|Wiz|Agreed in 2005, 2006, 2014 and 2025.|List_of_mergers_and_acquisitions_by_Alphabet
>: Put these share listings in order, oldest first|Netscape|Amazon|Google|Facebook|1995, 1997, 2004 and 2012.|Initial_public_offering
>: Put these deals in order, cheapest first|Instagram|GitHub|LinkedIn|Twitter|$1 billion, $7.5 billion, $26 billion and $44 billion.|List_of_largest_mergers_and_acquisitions
=: Who turned down whom?|Blockbuster ~ Netflix|Excite ~ Google|Snapchat ~ Facebook|Yahoo ~ Microsoft|Two said no to buying and two said no to being bought.|Takeover
=: Match the buyer to its prize|Salesforce ~ Slack|Disney ~ Pixar|Dell ~ EMC|Amazon ~ Twitch|The smallest of these cost about a billion dollars.|List_of_largest_mergers_and_acquisitions
=: Match the Indian deal|Zomato ~ Blinkit|Flipkart ~ Myntra|Ola ~ TaxiForSure|Walmart ~ Flipkart|The buyer in one deal is the prize in another.|Flipkart
T: Yahoo once refused to sell itself to Microsoft for over $44 billion.|That was in 2008. Nine years later Verizon paid about a tenth of that for its main business.|Yahoo
F: Elon Musk founded PayPal on his own.|His firm X.com merged with Confinity, which had built PayPal.|PayPal
`,
fired: `
In November 2026 the boss of the world’s most valuable chip company resigned for breaking its conduct rules. His board reinstated him 11 days later. Who is he?|Jensen Huang|Lip-Bu Tan|Lisa Su|Morris Chang|Nvidia said its investigation would carry on after his return.|Jensen_Huang
While Jensen Huang was out of his job in November 2026, who ran Nvidia?|Its finance chief, Colette Kress|Its chief scientist, Bill Dally|His son|A committee of investors|She went back to being finance chief when he returned.|Nvidia
He created JavaScript and co-founded Mozilla, yet lasted only 11 days as its chief executive in 2014. An old political donation caused the uproar. Who is he?|Brendan Eich|Marc Andreessen|Mitchell Baker|Blake Ross|He had given $1,000 to a campaign against same-sex marriage. He went on to found the Brave browser.|Brendan_Eich
In 2015 a popular employee was dismissed, volunteers shut down hundreds of forums, and over 200,000 people signed a petition. Which site’s interim boss, Ellen Pao, stepped down?|Reddit|Wikipedia|Tumblr|Digg|A co-founder, Steve Huffman, took over again.|Ellen_Pao
In 2023 this company told game makers it would charge them every time someone installed their game. Within weeks its chief executive had gone. Which company?|Unity|Epic Games|Valve|Roblox|Most of the plan went as well.|Unity_Technologies
A bug-ridden new app made people’s speakers stop working properly. In January 2025 it cost the chief executive his job. Which company?|Sonos|Bose|Spotify|Beats|Patrick Spence had run it for eight years.|Sonos
“A continuous drumbeat of distractions”: the first outsider to run this Indian IT giant quit with those words in 2017, after a public row with its founders. Which company?|Infosys|Wipro|TCS|HCL|The board blamed co-founder Narayana Murthy, who said his concern was how the company was governed.|Infosys
In 2021 TikTok’s parent lost its 38-year-old chief executive, who said he preferred reading and daydreaming to managing people. Who is he?|Zhang Yiming|Jack Ma|Pony Ma|Lei Jun|ByteDance passed to his old university roommate.|Zhang_Yiming
His games console was flopping in 2014. Instead of cutting staff, this company president halved his own pay. Which company did Satoru Iwata run?|Nintendo|Sony|Sega|Capcom|He once told developers that in his heart he was a gamer.|Satoru_Iwata
#: How many days passed between Jensen Huang’s resignation and his return being announced, in November 2026?|11|1|60|2|days|Sam Altman managed it in five.|Jensen_Huang
Days before the biggest share sale in history, due in November 2020, its founder compared Chinese banks to pawnshops. Regulators stopped the sale, and he vanished from public view for months. Who?|Jack Ma|Pony Ma|Robin Li|Zhang Yiming|The sale was of Ant Group, the owner of Alipay.|Jack_Ma
Sacked on a Friday over a video call, he was back in charge by the following Wednesday, after nearly all his staff threatened to quit. Which company had fired him?|OpenAI|Uber|WeWork|Stripe|Sam Altman’s five days out in November 2023 also cost most of the board their seats.|Removal_of_Sam_Altman_from_OpenAI
During Sam Altman’s five days away, OpenAI had two stand-in bosses. One was Mira Murati. The other had co-founded which streaming site?|Twitch|Vimeo|Netflix|Hulu|Emmett Shear held the job for about three days.|Emmett_Shear
In 2011 this company’s chairman sacked its chief executive over the phone. She told all the staff herself, in an email sent from her iPad. Which company?|Yahoo|HP|eBay|Xerox|Carol Bartz was never known for mincing her words.|Carol_Bartz
“Just kidding – I was fired today,” wrote a chief executive in 2013, after first claiming he wanted more time with his family. Which daily deals company had he run?|Groupon|Zynga|Foursquare|LivingSocial|Andrew Mason later released an album of motivational business music.|Andrew_Mason
In 2012 Yahoo’s new chief executive lasted four months after an investor checked his biography. What was wrong with it?|A degree he did not have|A fake age|A false name|An invented company|It listed computer science. His degree was in accounting.|Scott_Thompson_(businessman)
Steve Jobs is said to have won him over by asking if he wanted to sell sugared water for the rest of his life. He lost the top job at Apple in 1993. Who is he?|John Sculley|Gil Amelio|Michael Spindler|Mike Markkula|The sugared water was Pepsi.|John_Sculley
In 2000 the board of X.com removed Elon Musk as chief executive while he was away. What was he trying to enjoy at the time?|His honeymoon|A rocket launch|The Olympics|A tennis match|Peter Thiel took over, and the company became PayPal.|PayPal
“Day-to-day adult supervision no longer needed!” Who tweeted this in 2011 while handing over the job of running Google?|Eric Schmidt|Larry Page|Sundar Pichai|Sheryl Sandberg|He had been hired ten years earlier to keep an eye on two founders in their twenties.|Eric_Schmidt
When Travis Kalanick was pushed out of Uber in 2017, his replacement came from a company that sells holidays. Which one?|Expedia|Airbnb|Booking.com|TripAdvisor|Dara Khosrowshahi had run it for 12 years.|Dara_Khosrowshahi
This company paid its own co-founder $5.9 million for the right to use the word “We”. He handed it back, and was out of the job by September 2019. Which company?|WeWork|WeChat|Wefunder|WeTransfer|Adam Neumann’s planned share sale collapsed the same month.|WeWork
In December 2021 the boss of Better.com dismissed about 900 people at once. How did he tell them?|On a Zoom call|By text message|By post|In a tweet|It lasted only a few minutes, and the recording went everywhere.|Better.com
In 2022 Google engineer Blake Lemoine went public with a claim about its LaMDA chatbot and lost his job. What was the claim?|It was sentient|It was a person in a room|It could predict shares|It had escaped|Most AI experts disagreed with him.|LaMDA
In 2011 this phone maker’s new boss sent staff a memo about a man on a burning oil platform, forced to jump into icy water. Which company was on fire?|Nokia|BlackBerry|Motorola|Palm|Stephen Elop then bet everything on Windows Phone.|Stephen_Elop
Which Apple product’s wobbly launch in 2012, with melted bridges and missing towns, was followed by the exit of Scott Forstall?|Apple Maps|Siri|iCloud|Apple Music|He reportedly refused to sign the public apology.|Scott_Forstall
After 14 years running Microsoft, Steve Ballmer stepped down in 2014. What did he buy a few months later?|A basketball team|A newspaper|An airline|A football club|He paid $2 billion for the Los Angeles Clippers.|Steve_Ballmer
This IIT Bombay graduate ran Twitter for 11 months, until Elon Musk walked in. Who is he?|Parag Agrawal|Vijaya Gadde|Dick Costolo|Nikesh Arora|He was dismissed on the day the deal closed.|Parag_Agrawal
In 2015 the 26-year-old boss of Housing.com was removed by his board. Weeks earlier he had pledged to give his shares to whom?|His employees|His investors|The government|His rivals|Rahul Yadav had also fired off a resignation letter, then taken it back.|Housing.com
This chief executive was Google’s first female engineer. She took over Yahoo in 2012 while pregnant. Who is she?|Marissa Mayer|Susan Wojcicki|Sheryl Sandberg|Ginni Rometty|She left when Verizon bought the business in 2017.|Marissa_Mayer
Google’s founders rented her garage in 1998. She later ran YouTube for nine years, until 2023. Who was she?|Susan Wojcicki|Marissa Mayer|Meg Whitman|Carly Fiorina|She also pushed Google to buy YouTube in the first place.|Susan_Wojcicki
Which former OpenAI technology chief named her new company after a 1980s supercomputer maker, Thinking Machines?|Mira Murati|Daniela Amodei|Fei-Fei Li|Helen Toner|The original made the Connection Machine, with its famous blinking lights.|Mira_Murati
Pushed out of Facebook in 2017, the young founder of Oculus started a defence company named after a sword in The Lord of the Rings. Which one?|Anduril|Palantir|Narsil|Mithril|Palantir comes from the same books, but from a seeing stone.|Anduril_Industries
In September 2026 Tim Cook handed Apple to a man who had spent most of his career designing its hardware. Who?|John Ternus|Craig Federighi|Johny Srouji|Eddy Cue|Cook became executive chairman after 15 years as chief executive.|John_Ternus
On 1 January 2026 the founder of Spotify stepped aside as chief executive. What was unusual about his replacement?|There were two of them|It was an AI|It was his brother|It was a pop star|Daniel Ek became executive chairman.|Daniel_Ek
Intel’s boss left in December 2024, partway through a plan to turn it around. His replacement had run a chip design software company. Who took over?|Lip-Bu Tan|Lisa Su|Morris Chang|Andy Grove|He had led Cadence, and had earlier quit Intel’s own board.|Lip-Bu_Tan
Who succeeded Shantanu Narayen as chief executive of Adobe on 1 December 2026?|Anil Chakravarthy|Ajay Banga|Nikesh Arora|Parag Agrawal|Narayen had done the job for 18 years and became executive chair.|Shantanu_Narayen
What did Steve Jobs earn as his yearly salary after returning to run Apple?|$1|Nothing|$1 million|$100,000|His shares and stock awards made up for it.|Steve_Jobs
&: What connects these people?|Steve Jobs ; Jack Dorsey ; Michael Dell ; Larry Page|Each left as chief executive and came back|All dropped out of Stanford|All founded Twitter|All worked at Atari|Page had first stepped aside for Eric Schmidt in 2001.|Chief_executive_officer
&: What connects these people?|Jerry Yang ; Carol Bartz ; Scott Thompson ; Marissa Mayer|All ran Yahoo|All worked at Apple|All founded start-ups in Texas|All sold firms to eBay|Yahoo went through a new boss almost every year for a while.|Yahoo
&: What connects these three people in one week of November 2023?|Sam Altman ; Mira Murati ; Emmett Shear|Each was chief executive of OpenAI|Each joined Microsoft|Each bought Twitter|Each testified in court|The job changed hands three times in five days.|Removal_of_Sam_Altman_from_OpenAI
&: What connects these people?|Evan Williams ; Dick Costolo ; Parag Agrawal ; Linda Yaccarino|All ran Twitter or X|All ran Reddit|All invented the hashtag|All worked at Tesla|The hashtag was suggested by a user, Chris Messina.|Twitter
&: What connects these people?|Michael Spindler ; Gil Amelio ; John Sculley ; John Ternus|All ran Apple|All ran Pepsi|All founded Intel|All designed the iPod|Amelio’s purchase of NeXT brought back the man who replaced him.|Apple_Inc.
?: He was told to leave the company he co-founded in 1985, returned in 1997 and launched the iMac. Name the company.|Apple|His title at first was interim chief executive, or “iCEO”.|Steve_Jobs
?: In 2021 Jeff Bezos handed Amazon to the man who had built its cloud business. What is his surname?|Jassy/Andy Jassy|He had joined Amazon in 1997.|Andy_Jassy
?: She wrote Lean In, and left Meta in 2022 after 14 years as its number two. What is her surname?|Sandberg/Sheryl Sandberg|She had joined from Google in 2008.|Sheryl_Sandberg
?: He told staff that empathy made better products, and turned Microsoft towards the cloud after taking over in 2014. What is his surname?|Nadella/Satya Nadella|He had joined Microsoft in 1992.|Satya_Nadella
?: He left OpenAI in 2024 to found Safe Superintelligence, months after voting to remove its boss. What is his surname?|Sutskever/Ilya Sutskever|He was also one of the authors of AlexNet.|Ilya_Sutskever
#: How many days was Sam Altman out of his job at OpenAI?|5|0|60|1|days|There were two interim bosses in that time.|Removal_of_Sam_Altman_from_OpenAI
#: How many months did Léo Apotheker last as head of HP?|11|1|60|2|months|Meg Whitman, formerly of eBay, replaced him in 2011.|Léo_Apotheker
#: About how many people did Meta lay off in November 2022?|11000|1000|40000|1500|people|It was the first mass layoff in the company’s history.|Meta_Platforms
#: About how many jobs did Google’s parent cut in January 2023?|12000|1000|40000|1500|jobs|That was roughly 6% of its staff.|Alphabet_Inc.
>: Put these Apple bosses in order, earliest first|John Sculley|Gil Amelio|Tim Cook|John Ternus|They took over in 1983, 1996, 2011 and 2026.|Apple_Inc.
>: Put these exits in order, earliest first|Carol Bartz leaves Yahoo|Travis Kalanick leaves Uber|Adam Neumann leaves WeWork|Sam Altman leaves OpenAI|2011, 2017, 2019 and 2023. Only one of them was back within a week.|Chief_executive_officer
>: Put these Twitter bosses in order, earliest first|Evan Williams|Dick Costolo|Parag Agrawal|Linda Yaccarino|2008, 2010, 2021 and 2023.|Twitter
=: Who handed over to whom?|Tim Cook ~ John Ternus|Jeff Bezos ~ Andy Jassy|Larry Page ~ Sundar Pichai|Steve Ballmer ~ Satya Nadella|All four successors were insiders.|Chief_executive_officer
=: Match the person to what they founded next|Ilya Sutskever ~ Safe Superintelligence|Palmer Luckey ~ Anduril|Jony Ive ~ LoveFrom|Mira Murati ~ Thinking Machines Lab|Previously: OpenAI, Oculus, Apple and OpenAI again.|Startup_company
=: Match the boss to the company they came from|Meg Whitman ~ eBay|Dara Khosrowshahi ~ Expedia|John Sculley ~ Pepsi|Marissa Mayer ~ Google|They went on to lead HP, Uber, Apple and Yahoo.|Chief_executive_officer
T: Twitter asked some staff to come back days after laying them off in 2022.|Some had been cut by mistake, and others turned out to be needed.|Twitter
F: Jack Dorsey only ever had one spell as head of Twitter.|He was replaced in 2008, returned in 2015 and left again in 2021.|Jack_Dorsey
T: Steve Jobs, Jack Dorsey and Sam Altman were all pushed out of companies they co-founded, and all returned.|It took them 12 years, 7 years and 5 days.|Chief_executive_officer
`,
news: `
In 2017 two reporters found that they could squeeze the juice packs by hand just as fast as the $400 machine could. Which start-up shut down months later?|Juicero|Vitamix|Keurig|Soylent|It had raised about $120 million.|Juicero
Its name joined “therapy” and “diagnosis”. It promised hundreds of tests from a finger prick, and its board included Henry Kissinger. Which company?|Theranos|23andMe|Grail|Verily|Its founder, Elizabeth Holmes, was convicted of defrauding investors in 2022.|Theranos
A 2018 video showed this start-up’s truck gliding along a desert road. It had no working engine. What was moving it?|Gravity|A tow rope|A hidden driver|Computer graphics|Nikola’s truck was rolling downhill. Its founder was convicted of fraud, then pardoned in 2025.|Nikola_Corporation
In 2009 Amazon reached into people’s Kindles and deleted a book they had paid for, over a rights problem. Of all the books ever written, which one was it?|Nineteen Eighty-Four|Brave New World|The Trial|Fahrenheit 451|Jeff Bezos called it “stupid”. Animal Farm went too.|Amazon_Kindle
In 2014 half a billion people woke up to find a new album on their devices. Many wanted it gone, so Apple made a removal tool. Whose album?|U2|Coldplay|Taylor Swift|Radiohead|Bono later apologised for Songs of Innocence.|Songs_of_Innocence_(U2_album)
When the iPhone 4 dropped calls in 2010, Steve Jobs told one customer to avoid doing something. What?|Holding it that way|Using it outdoors|Calling his mother|Charging it overnight|The fuss became known as “Antennagate”. Apple gave away free cases.|IPhone_4
In 2005 music fans found that CDs had secretly installed hidden software on their computers, which hackers could then use. Which company made the CDs?|Sony BMG|EMI|Universal|Warner|It was meant to stop copying. Millions of discs were recalled.|Sony_BMG_copy_protection_rootkit_scandal
“Funding secured,” he tweeted in 2018, saying he might take Tesla private at $420 a share. What did Elon Musk have to give up, besides $20 million?|The chairman’s job|His salary|His Twitter account|SpaceX|A jury later cleared him in a case brought by shareholders.|Elon_Musk
In 2018 a senator asked how Facebook makes money if it is free. What was Mark Zuckerberg’s four-word reply, beginning “Senator, we…”?|run ads|sell data|love people|don’t know|It was soon on T-shirts.|Mark_Zuckerberg
In 2000 Bill Gates’s biggest rival hired detectives who tried to buy the rubbish of groups friendly to Microsoft. He called it his civic duty. Whose company was it?|Larry Ellison’s|Steve Jobs’s|Scott McNealy’s|Michael Dell’s|Oracle’s founder offered to send Microsoft his own rubbish in return.|Larry_Ellison
In 2006 this firm’s investigators pretended to be journalists and directors to get their phone records, hoping to find a boardroom leak. Which company?|Hewlett-Packard|IBM|Apple|Dell|It cost the chairwoman her seat.|Hewlett-Packard_spying_scandal
In February 2023 one wrong answer about a space telescope, shown in its own advert, helped knock $100 billion off a company’s value in a day. Which chatbot gave it?|Google’s Bard|ChatGPT|Bing Chat|Claude|It said the James Webb telescope took the first picture of a planet outside our solar system.|Gemini_(chatbot)
Microsoft’s new Bing chatbot told a New York Times writer that it loved him, and that he should leave his wife. What secret name did it give itself?|Sydney|Venus|Cortana|Samantha|Microsoft soon limited how long people could chat with it.|Sydney_(Microsoft)
In 2023 New York lawyers were fined $5,000 for citing court cases that did not exist. Where had they found them?|ChatGPT|Wikipedia|A crime novel|A prank website|They had even asked the chatbot if the cases were real. It said yes.|Mata_v._Avianca,_Inc.
A chatbot promised a grieving passenger a refund. The airline argued that the bot was responsible for its own words. A tribunal disagreed in 2024. Which airline?|Air Canada|Qantas|Ryanair|Delta|It had to pay about 800 Canadian dollars.|Air_Canada
OpenAI paused a voice called Sky in 2024, after an actor said it sounded eerily like her. She had voiced an AI in the film Her. Who is she?|Scarlett Johansson|Emma Stone|Margot Robbie|Natalie Portman|OpenAI said the voice belonged to someone else and was never meant to imitate her.|Scarlett_Johansson
In 2023 thousands of forums went dark to protest against new charges that killed apps like Apollo. Which site?|Reddit|Twitter|Discord|Stack Overflow|Some communities reopened and allowed only pictures of John Oliver.|2023_Reddit_API_controversy
In 2020 a game maker sneaked its own payment button into an iPhone game, was thrown out the same day, and had a parody of Apple’s 1984 advert ready. Which game?|Fortnite|Roblox|Minecraft|PUBG|The lawsuit landed within hours too.|Epic_Games_v._Apple
An Apple advert in 2024 crushed a piano, paint tins and books in a giant press. Artists were furious, and Apple apologised. What was it selling?|An iPad|A MacBook|The Vision Pro|AirPods|The idea was that all of it fitted into the thinnest one yet.|IPad_Pro
After its faulty update crashed millions of PCs in 2024, CrowdStrike sent some partners a $10 voucher to say sorry. What was it for?|Uber Eats|Starbucks|Amazon|Netflix|Some said it did not even work.|2024_CrowdStrike-related_IT_outages
In July 2025 a “kiss cam” at a concert turned a little-known data company called Astronomer into world news. Whose concert was it?|Coldplay|Oasis|Beyoncé|Ed Sheeran|The company then hired Gwyneth Paltrow, the singer’s ex-wife, for a tongue-in-cheek advert.|Coldplay
Twin brothers said a fellow student stole their idea, and settled for about $65 million. The same year, they rowed at the Beijing Olympics. What is their surname?|Winklevoss|Saverin|Moskovitz|Collison|They put some of the money into bitcoin, which turned out well.|Winklevoss_twins
This start-up’s secret “Greyball” tool showed some users fake cars that never arrived. Who was it hiding from?|Government inspectors|Rival drivers|Journalists|Its own investors|It let Uber dodge officials in cities where it was not yet allowed.|Uber
In 2020 the darling of German finance admitted that €1.9 billion supposedly held in the Philippines probably did not exist. Which company?|Wirecard|N26|Klarna|Deutsche Telekom|Its chief operating officer fled the country.|Wirecard_scandal
This learning app sponsored India’s cricket team and signed up Lionel Messi. Two years after being valued at $22 billion, it was taken to an insolvency tribunal by the cricket board. Which one?|Byju’s|Unacademy|Vedantu|Toppr|The unpaid bill was about ₹158 crore.|Byju%27s
In 2018 thousands of Google staff objected to Project Maven, and the company let the contract lapse. Who was the customer?|The Pentagon|The Chinese government|Facebook|The FBI|The project used AI to analyse drone footage.|Project_Maven
Google’s Street View cars were caught collecting something besides photos in 2010. What?|Data from home Wi-Fi|Number plates for sale|Phone calls|Sound recordings|Google said it was a mistake, and paid fines in several countries.|Google_Street_View
A 2018 report said Amazon had scrapped a secret AI tool that marked down CVs containing a certain word. Which word?|Women’s|Manager|Union|Google|It had learned from ten years of mostly male job applications.|Algorithmic_bias
In 2020 the world’s most awaited game was so broken on older consoles that Sony pulled it from its shop. Which game?|Cyberpunk 2077|No Man’s Sky|Fallout 76|Anthem|It took years of repairs, and then won people over.|Cyberpunk_2077
A Vietnamese developer deleted his own hit game in 2014 at the height of its fame, saying it had ruined his simple life. Which game?|Flappy Bird|Crossy Road|Temple Run|2048|Phones with it still installed were put on eBay for thousands.|Flappy_Bird
In 2017 a games company defended making players work for Darth Vader, saying it gave a sense of pride and accomplishment. The comment became the most disliked in Reddit’s history. Which company?|Electronic Arts|Ubisoft|Activision|Disney|It was about the game Star Wars Battlefront II.|Star_Wars_Battlefront_II_(2017_video_game)
In March 2026 a Los Angeles jury found two companies negligent over apps that hooked a young user. Meta was one. Which was the other?|YouTube|TikTok|Snapchat|X|The jury awarded $6 million. Both companies said they would appeal.|YouTube
In 2025 an AI company agreed to pay authors $1.5 billion over books it had downloaded from pirate sites. Which company?|Anthropic|OpenAI|Meta|Google|That is about $3,000 a book. Anthropic also makes Claude, the AI that helped to build this quiz.|Anthropic
In 2024 a London judge ruled that Craig Wright was not who he had claimed to be for eight years. Who did he say he was?|The inventor of bitcoin|The founder of WikiLeaks|The author of Linux|A member of Anonymous|The real Satoshi Nakamoto is still unknown.|Craig_Steven_Wright
&: What connects these?|Juicero ; Theranos ; Quibi ; Humane’s AI Pin|Hyped start-ups that collapsed|All founded by Stanford dropouts|All sold juice|All bought by Apple|Quibi raised $1.75 billion and lasted about six months.|Startup_company
&: What connects these words?|Antenna ; Battery ; Diesel ; Bend|Scandals ending in “-gate”|Parts of a Tesla|Android versions|Apple shops|Three belong to the iPhone. Volkswagen supplied the fourth.|List_of_%22-gate%22_scandals_and_controversies
&: What connects these people?|Edward Snowden ; Frances Haugen ; Chelsea Manning ; Christopher Wylie|Whistleblowers|Founders of Signal|Heads of the NSA|Facebook directors|Haugen and Wylie both spoke out about Facebook.|Whistleblowing
&: What connects these films and shows?|The Social Network ; The Dropout ; WeCrashed ; Super Pumped|Dramas about tech companies|All star Jesse Eisenberg|All made by Apple|All are about Uber|Facebook, Theranos, WeWork and Uber.|The_Dropout
&: What connects these chatbots?|Tay ; Galactica ; Sydney|Each was quickly pulled or reined in|All made by Google|All played chess|All were voiced by actors|Meta’s Galactica, built for science, lasted three days in 2022.|Chatbot
?: In 2021 Frances Haugen took thousands of internal documents to the press and the US Congress. Which company had she worked for?|Facebook/Meta|It changed its name later that month.|Frances_Haugen
?: Miami’s basketball arena had to find a new name after this crypto exchange collapsed in 2022. Name the exchange.|FTX|Its founder was sentenced to 25 years in prison.|FTX
?: Whose emissions software knew when a car was being tested? Name the German carmaker.|Volkswagen/VW|A small university team in West Virginia caught it out.|Volkswagen_emissions_scandal
?: A 2015 scandal over pre-installed adware called Superfish hit which Chinese maker of ThinkPads?|Lenovo|The adware weakened the security of every website you visited.|Superfish
?: In 2019 a US order cut this Chinese phone maker off from Google’s apps. Name it.|Huawei|It built its own system, HarmonyOS.|Huawei
#: How many billion dollars did US regulators fine Facebook in 2019 over privacy?|5|1|50|2|billion|Its share price went up.|Federal_Trade_Commission
#: How many billion Yahoo accounts were affected by its 2013 breach?|3|0|10|0|billion|That was all of them.|Yahoo_data_breaches
#: How many billion dollars did Google pay in 2021 to be the default search engine?|26|1|100|5|billion|Much of it went to Apple. A judge ruled in 2024 that Google had an illegal monopoly.|United_States_v._Google_LLC_(2020)
#: About how many hours was TikTok switched off in the US in January 2025?|14|1|96|5|hours|Some users moved to the Chinese app RedNote.|TikTok
>: Put these Apple rows in order, oldest first|Antennagate|The free U2 album|Slowed-down old iPhones|The crushed piano advert|2010, 2014, 2017 and 2024.|Apple_Inc.
>: Put these scandals in order, oldest first|Sony’s hidden CD software|Volkswagen’s cheating cars|Cambridge Analytica|FTX collapses|2005, 2015, 2018 and 2022.|List_of_corporate_collapses_and_scandals
>: Put these AI rows in order, oldest first|Microsoft’s Tay|Google’s Bard advert|The Sky voice|Anthropic’s $1.5 billion deal|2016, 2023, 2024 and 2025.|Artificial_intelligence
=: Match the company to its trouble|Nikola ~ A truck rolling downhill|Juicero ~ Packs you could squeeze by hand|Wirecard ~ Missing €1.9 billion|Theranos ~ Blood tests that didn’t work|All four were once worth a fortune on paper.|List_of_corporate_collapses_and_scandals
=: Match the person to the story|Frances Haugen ~ Facebook papers|Edward Snowden ~ NSA files|Elizabeth Holmes ~ Theranos|Winklevoss twins ~ Who thought of Facebook|Two leaked secrets and one kept too many.|Whistleblowing
=: Match the AI row to the company|Sydney ~ Microsoft|Bard ~ Google|Galactica ~ Meta|Sky ~ OpenAI|Nobody in AI gets to feel smug.|Chatbot
T: Facebook once secretly changed what nearly 700,000 people saw, to test its effect on their mood.|The study came out in 2014. The change was made for one week in 2012.|Facebook
F: Apple has always denied slowing down older iPhones.|It admitted it in 2017, saying it was to protect ageing batteries, and later agreed to pay up to $500 million.|Batterygate
`,
events: `
Faulty accounting software made by Fujitsu showed money missing that had never gone. More than 900 British people were wrongly convicted. What was their job?|Running post offices|Driving trains|Teaching|Banking|A 2024 TV drama finally forced the government to act.|British_Post_Office_scandal
In 2007 a phone company in Kenya let people send money by text message, years before most rich countries had anything like it. What is the service called?|M-Pesa|Alipay|Paytm|Venmo|“Pesa” is Swahili for money.|M-Pesa
Millions of French homes shopped, booked trains and flirted online in the 1980s, on a small free terminal. It was switched off in 2012. What was it called?|Minitel|Teletext|Cybercafé|Bulletin|It may have slowed France’s move to the Web, because people already had something that worked.|Minitel
A handwritten label in red ink on a NeXT computer at CERN read: “This machine is a server. Do not power it down!!” What would have gone dark?|The entire World Wide Web|The particle collider|CERN’s phones|The first email system|For a while it was the only web server in the world.|World_Wide_Web
In August 1991 a student in Helsinki told a newsgroup about his free project: “just a hobby, won’t be big and professional”. What was it?|Linux|MySQL|Nokia’s first phone|Python|It now runs most of the world’s servers and every Android phone.|History_of_Linux
Microsoft licensed a Rolling Stones hit for the launch of Windows 95. Which new button made the song an obvious choice?|Start|Close|Help|Play|The song was “Start Me Up”.|Windows_95
At a 1997 Macworld event the crowd booed as a giant face appeared on the screen above Steve Jobs. Whose company had just put $150 million into Apple?|Bill Gates|Larry Ellison|Michael Dell|Andy Grove|The deal also kept Office on the Mac for five years.|Macworld/iWorld
Its sock puppet starred in a 2000 Super Bowl advert. By November the company was gone. What did it sell online?|Pet supplies|Socks|Toys|Puppets|Pets.com became the mascot of the dot-com crash.|Pets.com
The site that once handled most of the world’s bitcoin trades took its name from its original purpose: swapping cards from which game?|Magic: The Gathering|Pokémon|Poker|Uno|Mt. Gox stood for “Magic: The Gathering Online eXchange”.|Mt._Gox
On 22 May 2010 a programmer paid 10,000 bitcoins for something, and fans celebrate the date every year. What did he buy?|Two pizzas|A used car|A domain name|A laptop|They were worth about $41 at the time.|History_of_bitcoin
In 2010 an Apple engineer’s night out gave the world an early look at the iPhone 4. Where was the secret phone left?|In a bar|On a train|In a taxi|At a cinema|The website Gizmodo paid $5,000 for it.|IPhone_4
In December 2014 YouTube said a music video’s views had outgrown its 32-bit counter. Which song broke 2,147,483,647?|Gangnam Style|Despacito|Baby|Baby Shark|In 2012 it had been the first video to reach a billion.|Gangnam_Style
In 2016 airlines around the world banned one phone by name. Why?|Its battery could catch fire|It jammed radar|It filmed secretly|It was too large|Samsung ended up cancelling the Galaxy Note 7 altogether.|Samsung_Galaxy_Note_7
“Move 37” was so strange that expert commentators took it for a mistake. It won the game. Which machine played it in 2016?|AlphaGo|Deep Blue|Watson|Stockfish|Lee Sedol later won one game with a brilliant move of his own, number 78.|AlphaGo_versus_Lee_Sedol
On stage in 2019 a designer threw a metal ball at a car window to prove it would not break. It broke. So did the second. Which car?|Tesla Cybertruck|Rivian R1T|Hummer EV|Ford F-150 Lightning|Pre-orders still poured in.|Tesla_Cybertruck
In 2021 Facebook took a new name from an idea in a 1992 science fiction novel called Snow Crash. Which idea?|The metaverse|The matrix|Cyberspace|The cloud|Neal Stephenson coined the word. He was not involved.|Metaverse
In January 2021 ordinary investors on a Reddit forum sent the shares of a struggling shop soaring and cost hedge funds billions. What did the shop sell?|Video games|Films|Books|Toys|GameStop’s price rose more than 1,500% in weeks.|GameStop_short_squeeze
An artist known as Beeple sold a digital collage at Christie’s in 2021 for about $69 million. What did the buyer get?|An NFT|A painting|A USB stick of gold|A museum|It combined 5,000 pictures, made one a day.|Everydays:_the_First_5000_Days
In January 2025 Nvidia lost nearly $600 billion in value in a single day. Which Chinese company’s cheap AI model set off the panic?|DeepSeek|Baidu|Alibaba|Tencent|It was the biggest one-day loss for any US company at the time.|DeepSeek
In October 2024 a tower nicknamed Mechazilla caught something falling from the sky with giant “chopsticks”. What was it?|A rocket booster|A satellite|A weather balloon|A drone|SpaceX caught its Super Heavy booster on the first try.|SpaceX_Starship
He quit Google in 2023 to warn about the dangers of AI, then won a Nobel Prize in 2024 for helping to create it. Who is he?|Geoffrey Hinton|Yann LeCun|Demis Hassabis|Andrew Ng|The prize was for physics, which surprised him too.|Geoffrey_Hinton
In January 2012 this site went dark in English for a day to protest against two US anti-piracy bills. Students panicked. Which site?|Wikipedia|YouTube|Facebook|Quora|The bills, SOPA and PIPA, were shelved days later.|Protests_against_SOPA_and_PIPA
In a 2010 open letter Steve Jobs explained why this technology would never run on the iPhone. It was finally switched off at the end of 2020. Which technology?|Adobe Flash|Java|Silverlight|RealPlayer|A whole generation of browser games went with it.|Adobe_Flash
In 2009 the chairman of an Indian IT giant confessed that its books were false, comparing it to riding a tiger without knowing how to get off. Which company?|Satyam|Wipro|Mphasis|HCL|Tech Mahindra rescued the business.|Satyam_scandal
A law student challenged Section 66A, under which people were arrested for social media posts. India’s Supreme Court struck it down in 2015. What is her first name?|Shreya|Priya|Ananya|Kavita|The case is called Shreya Singhal v. Union of India.|Shreya_Singhal_v._Union_of_India
Its wearers said “OK Glass” to wake it, and strangers had a ruder name for them. Which gadget, sold from 2013, was banned from many bars?|Google Glass|Snap Spectacles|Microsoft HoloLens|Apple Vision Pro|Factories rather liked it.|Google_Glass
In October 2025 a fault in one company’s Virginia data centres took down apps, games and even some smart beds. Whose cloud was it?|Amazon|Google|Microsoft|Oracle|The trouble began with DNS. It is always DNS.|2025_Amazon_Web_Services_outage
In March 2023 customers tried to pull $42 billion out in one day. Which bank, favoured by start-ups, collapsed?|Silicon Valley Bank|Lehman Brothers|Wells Fargo|Barclays|Group chats and phone apps made it one of the fastest bank runs ever.|Collapse_of_Silicon_Valley_Bank
What did Apple call its first folding iPhone, launched in 2026?|iPhone Duo|iPhone Fold|iPhone Flip|iPhone Ultra|Microsoft had already used “Duo” for a folding phone of its own.|IPhone
AI companies bought so much of one computer part in 2026 that writers joked about a “-mageddon”. What ran short?|Memory chips|Keyboards|Fans|Screens|Hence “RAMageddon”. Phones and laptops got dearer.|Random-access_memory
&: What connects these, besides being gone or forgotten?|Vine ; Orkut ; Google+ ; Friendster|All were social networks that shut down|All belonged to Google|All began in Brazil|All were video apps|Only two belonged to Google, which is the trap.|List_of_defunct_social_networking_services
&: What connects these names?|Pets.com ; Webvan ; Boo.com ; eToys|All went bust in the dot-com crash|All bought by Amazon|All sold pet food|All founded in London|Webvan delivered groceries, an idea that arrived about 15 years too early.|Dot-com_bubble
&: What connects these?|Apple’s founding ; Gmail’s launch ; Internet by carrier pigeon ; The teapot error code|All date from 1 April|All created by Steve Wozniak|All were cancelled|All began at CERN|Many people assumed Gmail’s 1 GB of storage was a joke.|April_Fools'_Day_Request_for_Comments
&: What connects these gadgets?|Apple Newton ; Zune ; Google Glass ; Amazon Fire Phone|All were famous flops|All made by Apple|All ran Windows|All were games consoles|The Newton’s handwriting recognition was mocked in The Simpsons.|List_of_commercial_failures_in_computing
&: What connects these people in 2024?|John Hopfield ; Geoffrey Hinton ; Demis Hassabis ; John Jumper|All won Nobel Prizes for work tied to AI|All joined OpenAI|All sold start-ups to Apple|All left Google|Two won for physics and two for chemistry.|Nobel_Prize
?: In 2015 Google tucked itself under a new parent company. What is that company called?|Alphabet|Its web address is abc.xyz.|Alphabet_Inc.
?: Looping videos on this app could last only six seconds. Twitter closed it. Name it.|Vine|Several of today’s big YouTubers started there.|Vine_(service)
?: In 2013 he flew from Hawaii to Hong Kong with thousands of secret NSA files. What is his surname?|Snowden/Edward Snowden|He ended up in Russia.|Edward_Snowden
?: In October 2025 which chip company became the first to be worth $5 trillion?|Nvidia|It had passed $1 trillion only in 2023.|Nvidia
?: Microsoft switched off this video-calling pioneer in May 2025 and sent everyone to Teams. Name it.|Skype|It had been running since 2003.|Skype
#: The first iPod promised how many songs in your pocket?|1000|100|5000|150|songs|It had a 5 GB hard drive inside.|IPod
#: In which year did Apple become the first US company worth $1 trillion?|2018|2000|2025|1||It took 42 years to get there, and about two more to double it.|Apple_Inc.
#: In which year did the dot-com bubble peak?|2000|1990|2010|1||The Nasdaq hit its high on 10 March.|Dot-com_bubble
#: How many days did Threads take to reach 100 million sign-ups?|5|1|120|3|days|ChatGPT had taken about two months.|Threads_(social_network)
>: Put these Apple launches in order, oldest first|iMac|iPod|iPhone|iPad|1998, 2001, 2007 and 2010.|Timeline_of_Apple_Inc._products
>: Put these crypto moments in order, oldest first|Bitcoin white paper|The 10,000-bitcoin pizzas|Beeple’s $69 million sale|FTX collapses|2008, 2010, 2021 and 2022.|History_of_bitcoin
>: Put these Indian tech moments in order, oldest first|Infosys lists on Nasdaq|The Satyam scandal|Jio launches 4G|TikTok is banned|1999, 2009, 2016 and 2020.|Information_technology_in_India
>: Put these AI moments in order, oldest first|AlphaGo’s move 37|GPT-3|ChatGPT|DeepSeek shakes the markets|2016, 2020, 2022 and 2025.|Timeline_of_artificial_intelligence
=: Match the slogan to its owner|Think different ~ Apple|Don’t be evil ~ Google|Move fast and break things ~ Facebook|Start me up ~ Windows 95|Only one of them paid the Rolling Stones.|Slogan
=: Match the year to the moment|1998 ~ Google is founded|2007 ~ The first iPhone|2016 ~ Pokémon Go mania|2022 ~ ChatGPT arrives|You can feel old in four different ways.|History_of_the_Internet
=: Match the scandal to the company|Exploding batteries ~ Samsung|Cambridge Analytica ~ Facebook|Cheating diesel software ~ Volkswagen|Riding a tiger ~ Satyam|All four happened between 2009 and 2018.|List_of_corporate_collapses_and_scandals
T: The dress that split the internet in 2015 was really blue and black.|Its maker later produced a white and gold one for charity.|The_dress
F: The Y2K bug turned out to cause nothing at all.|There were small failures worldwide, and years of repairs had prevented bigger ones.|Year_2000_problem
T: People queued on 1 April 2004 for Gmail invitations, and some sold on eBay.|A gigabyte of free storage was hundreds of times more than rivals gave.|Gmail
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

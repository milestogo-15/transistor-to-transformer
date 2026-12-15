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
india: `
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
Which city is often called the Silicon Valley of India?|Bengaluru|Jaipur|Kochi|Lucknow|The traffic is world-class too.|Bengaluru
What was Mangalyaan sent to study?|Mars|Venus|The Sun|Jupiter|India reached Mars orbit on its first try, in 2014.|Mars_Orbiter_Mission
What does Aditya-L1 study?|The Sun|The Moon|Mars|Comets|Aditya is a name for the Sun.|Aditya-L1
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
What is DigiLocker for?|Storing official documents|Locking your phone|Saving games|Online lockers at stations|It means one less folder to lose.|DigiLocker
What is FASTag used for?|Paying road tolls|Fast food|Express courier|School attendance|It uses a radio tag on your windscreen.|FASTag
What was Koo?|An Indian rival to Twitter|A pigeon-tracking app|A bank|A game|It closed in 2024.|Koo_(social_network)
What was the Simputer?|A low-cost Indian handheld computer|A chess computer|A satellite|A cooking robot|Designers in Bengaluru built it for people new to computers.|Simputer
Which software company did Sridhar Vembu co-found?|Zoho|Wipro|Freshworks|Mindtree|He moved to a village in Tamil Nadu and kept running it.|Sridhar_Vembu
What is Digital India?|A government campaign launched in 2015|A 1980s TV show|A Bollywood film|A cricket league|It covers internet access, services and digital skills.|Digital_India
In which city is the headquarters of TCS?|Mumbai|Chennai|Pune|Delhi|Tata Consultancy Services began in 1968.|Tata_Consultancy_Services
What did Vikram Sarabhai help to start?|India’s space programme|Indian Railways|Bollywood|The IPL|Chandrayaan’s Vikram lander is named after him.|Vikram_Sarabhai
What is Bhashini?|A government language-translation platform|A satellite|A phone brand|A payment app|It aims to make digital services work in many Indian languages.|Digital_India
T: An Indian rocket launched 104 satellites in one go in 2017.|It set a world record at the time.|PSLV-C37
F: Chandrayaan-2’s lander touched down safely in 2019.|It crashed, but the orbiter kept working. Chandrayaan-3 succeeded in 2023.|Chandrayaan-2
F: UPI works only with one bank.|It connects hundreds of them.|Unified_Payments_Interface
F: Wipro began in the 1990s.|It was founded in 1945, before independence.|Wipro
T: India banned TikTok in 2020.|Dozens of other Chinese apps went at the same time.|TikTok
#: In which year did UPI launch?|2016|1995|2025|1||It now handles billions of payments a month.|Unified_Payments_Interface
#: In which year was ISRO founded?|1969|1940|2000|3||It was formed on Independence Day.|ISRO
#: In which year was Infosys founded?|1981|1960|2010|2||Seven engineers started it with very little money.|Infosys
#: India’s phone country code is +?|91|1|200|0||Pakistan is +92 and the UK is +44.|Telephone_numbers_in_India
#: In which year did Chandrayaan-3 land on the Moon?|2023|2000|2025|1||The date, 23 August, is now National Space Day.|Chandrayaan-3
?: What is the surname of Google’s Indian-born CEO?|Pichai/Sundar Pichai|He grew up in Chennai.|Sundar_Pichai
>: Put these Indian space missions in order, oldest first|Aryabhata|Chandrayaan-1|Mangalyaan|Chandrayaan-3|1975, 2008, 2013 and 2023.|Indian_space_programme
>: Put these companies in order, oldest first|Wipro|TCS|Infosys|Flipkart|1945, 1968, 1981 and 2007.|Information_technology_in_India
>: Put these Indian milestones in order, oldest first|PARAM 8000 supercomputer|UIDAI is set up|UPI launches|Chandrayaan-3 lands|1991, 2009, 2016 and 2023.|Digital_India
>: Put these Indian start-ups in order, oldest first|Flipkart|Zomato|Paytm|OYO|2007, 2008, 2010 and 2013.|Startup_India
=: Match the founder to the company|Azim Premji ~ Wipro|Nithin Kamath ~ Zerodha|Deepinder Goyal ~ Zomato|Sridhar Vembu ~ Zoho|Premji inherited the family firm and transformed it.|Information_technology_in_India
=: Match the service to its job|UPI ~ Payments|FASTag ~ Tolls|DigiLocker ~ Documents|IRCTC ~ Train tickets|All four live on most Indian phones.|Digital_India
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

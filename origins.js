(() => {
  const {dataset} = window.AbCatalogue;
  const places = `
France|Rouen, France|pascaline
France|Lyon, France|jacquard-loom
France|Paris, France (publication)|binary-arithmetic
Germany|Mainz, Holy Roman Empire (present-day Germany)|gutenberg-bible
Germany|Nuremberg, Holy Roman Empire (present-day Germany)|regiomontanus-s-ephemerides
Germany|Tübingen, Holy Roman Empire (present-day Germany)|schickard-s-calculating-clock
Italy|Venice, Venetian Republic (present-day Italy)|summa-de-arithmetica
Belgium|Leuven, Habsburg Netherlands (present-day Belgium)|surveying-by-triangulation
Uzbekistan|Samarkand, Timurid Empire (present-day Uzbekistan)|key-to-arithmetic
United Kingdom|Edinburgh, Scotland|napier-s-logarithms,napier-s-bones
United Kingdom|London, England (demonstration)|stepped-reckoner,electrical-telegraph
United Kingdom|England|slide-rule
United Kingdom|London, England|difference-engine,analytical-engine,lovelace-s-note-g
United Kingdom|England|boolean-algebra
United Kingdom|London, England|vacuum-tube-diode
United Kingdom|Manchester, England|manchester-baby,virtual-memory
United Kingdom|Bletchley Park, England|colossus
United Kingdom|Cambridge, England|turing-machine,arm,edsac,acorn-archimedes
United Kingdom|London, England|deepmind
Germany|Berlin, Germany|z3
Germany|Southern Germany|plankalkul
Switzerland / France|CERN, near Geneva, Switzerland / France|cern,the-first-website,worldwideweb-browser
Netherlands|Eindhoven, Netherlands|asml
Sweden|Stockholm, Sweden|erlang,spotify
Japan|Tokyo, Japan|pac-man,fujitsu,toshiba,flash-memory
Japan|Matsumoto, Japan|ruby
South Korea|Daegu, Korea (then under Japanese rule)|samsung
Taiwan|Taipei area, Taiwan|acer
Taiwan|Hsinchu, Taiwan|tsmc
China|Beijing, China|lenovo,tiktok
Israel|Central Israel|icq
Estonia / Nordic region|Estonia and Nordic founders' teams|skype
Distributed|International working group|css,tls,websocket,oauth-2-0,http-3,webassembly,opentelemetry
Distributed|International open-source contributors|apache-http-server,mysql,php,wordpress,postgresql
Distributed|Author and place of composition unresolved|bitcoin-white-paper
Distributed|International collaboration|stable-diffusion
Distributed|International working group|model-context-protocol-2025-specification
Distributed|Distributed originating team|telegram
Norway|Oslo, Norway|simula-67
Finland|Helsinki, Finland|linux
Netherlands|CWI, Amsterdam, Netherlands|python
Italy|Italy|redis
United States|Pennsylvania, USA|a-0-compiler
United States|Philadelphia, Pennsylvania, USA|eniac,univac-i,eckert-mauchly-computer-corporation,stored-program-design-report
United States|Washington, DC, USA|hollerith-tabulator,arpa-darpa,cobol
United States|Cambridge, Massachusetts, USA|switching-circuit-theory,spacewar,sketchpad,eliza,emacs,visicalc,lotus-1-2-3,lisp,harvard-mark-i,differential-analyzer,ctss-time-sharing,network-email
United States|Boston, Massachusetts, USA (charter)|mit
United States|Ames, Iowa, USA|atanasoff-berry-computer
United States|Oakland, California, USA (early campus)|uc-berkeley
United States|Pittsburgh, Pennsylvania, USA, and RAND in California|general-problem-solver
United States|Hanover, New Hampshire, USA|basic,dartmouth-basic
United States|Endicott, New York, USA|ibm
United States|New York State, USA|fortran,fortran-compiler,dram
United States|Murray Hill, New Jersey, USA|the-transistor,mosfet,unix,c,c-plus-plus,information-theory
United States|New York City, New York, USA|bell-labs
United States|Poughkeepsie, New York, and other IBM sites|ibm-system-360
United States|San Jose, California, USA|ibm-ramac,relational-model,system-r,sql,zoom
United States|United States, IBM and aerospace partners|ibm-ims
United States|Maynard, Massachusetts, USA|digital-equipment-corporation
United States|Chippewa Falls, Wisconsin, USA|cray-research,cray-1
United States|Dallas, Texas, and Silicon Valley, California|integrated-circuit
United States|Silicon Valley, California, USA|fairchild-semiconductor,intel,intel-4004,amd,hewlett-packard,photoshop,chrome,workday-hcm,linkedin,apache-kafka,netscape,netscape-navigator,http-cookies,java,sun-microsystems,oracle,oracle-database,vmware,paypal-predecessor,hotmail,ebay,javascript,moore-s-observation,unicode-1-0
United States|Palo Alto, California, USA|xerox-parc,xerox-alto,alto-executive,smalltalk,ethernet,android,react
United States|Cambridge, Massachusetts, USA (original launch)|facebook,meta
United States|Facebook AI Research, USA|pytorch
United States|Menlo Park, California, USA|graphql
United States|Berkeley, California, USA|ingres,apache-spark,vllm-pagedattention
United States|Cupertino area, California, USA|apple,apple-ii,macintosh,macintosh-system-software,itunes,iphone,swift
United States|Boca Raton, Florida, USA|ibm-pc
United States|Dallas area, Texas, USA|doom
United States|Austin, Texas, USA|dell
United States|United States|wordstar,autocad,mathematica,microsoft-excel,microsoft-word,git,ms-dos,sqlite,ascii
United States|Albuquerque, New Mexico, USA|microsoft
United States|Seattle region, Washington, USA|windows,internet-explorer,pagemaker,aws-s3,aws-ec2,aws-lambda,amazon,amazon-store,c-sharp,typescript,microsoft-azure
United States|Urbana–Champaign, Illinois, USA|mosaic
United States|Stanford and Menlo Park, California, USA|google,google-search,yahoo,cisco
United States|Mountain View, California, USA|gmail,google-maps,mozilla-foundation,firefox,whatsapp,mapreduce,bigtable,google-dapper,borg,tensor-processing-unit,go,transformer,tensorflow,google-s-search-cluster,bert
United States|California, USA|netflix,napster,nvidia,geforce-256,cuda,supermicro,github-copilot
Switzerland|Microsoft development team, Zürich, Switzerland|visual-studio-code
United States|Los Angeles, California, USA|snapchat,dns
United States|Los Angeles and Menlo Park, California, USA|arpanet
United States|United States, early university and defense research network|tcp-ip
United States|Cambridge, Massachusetts, and Berkeley, California|cap-theorem
United States|Irvine, California, USA|rest
United States|Cambridge, Massachusetts, USA|content-delivery-networks,wikipedia
United States|San Mateo, California, USA|youtube
United States|San Francisco Bay Area, California, USA|twitter,dropbox,github,airbnb,uber,instagram,stripe,stripe-company,docker,kubernetes,discord,figma,notion,salesforce,cloudflare,databricks,openai,chatgpt,whisper,midjourney,perplexity,anthropic,claude,model-context-protocol,cursor,the-on-line-system-demo,gpt-3
United States|New York City, New York, USA|mongodb,elevenlabs-speech-platform
United States|United States, with teams in France|hugging-face
United States|Mozilla-led project, USA and distributed|rust
United States|Massachusetts, USA|reddit
United States|Microsoft research, USA|lora
United States|United States and distributed collaborators|terraform
Australia|Sydney, Australia|jira
Canada / United States|Vancouver, Canada, with a team in the United States|slack
Canada|Toronto, Canada|alexnet
United Kingdom / United States|Teams in the UK and US|retrieval-augmented-generation
United States|San Francisco Bay Area, California, USA|ajax
`;
  const index = new Map(places.trim().split('\n').flatMap(row => {
    const [region, location, ids] = row.split('|');
    return ids.split(',').map(id => [id, {region, location}]);
  }));
  const sourceById = {
    'z3':'https://www.computerhistory.org/timeline/computers/',
    'the-transistor':'https://www.nokia.com/bell-labs/about/awards/1956-nobel-prize-physics/',
    'manchester-baby':'https://www.manchester.ac.uk/about/news/oh-baby-first-photograph-of-early-modern-computer/',
    'the-first-website':'https://home.cern/science/computing/the-birth-of-the-web/',
    'eniac':'https://www.seas.upenn.edu/about/history-heritage/eniac/',
    'arpanet':'https://www.lk.cs.ucla.edu/internet_first_words.html',
    'eliza':'https://doi.org/10.1145/365153.365168',
    'sketchpad':'https://dspace.mit.edu/handle/1721.1/14979'
  };
  for (const entry of dataset) {
    const origin = index.get(entry.id);
    entry.region = origin?.region ?? 'Unresolved';
    entry.location = origin?.location ?? 'Origin still to be researched';
    entry.originSource = sourceById[entry.id];
  }
})();

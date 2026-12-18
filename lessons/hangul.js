// Hangul introduction. The letter buttons say consonant names and model vowels with silent ㅇ.
window.HARU_LESSONS.push({
  id:"hangul", version:1, number:"00", level:"Beginner", minutes:20,
  title:"Learn Hangul", accent:"& say hello", korean:"한글과 인사",
  art:"assets/hello.webp", sky:"#d7f5e8",
  artAlt:"A tiger with a green schoolbag waves beside a sparrow on a spring morning in Seoul.",
  audio:{},
  speech:{},
  sections:[
    {
      label:"Your first word", title:"Read your first word",
      blocks:[
        {"type": "bridge", "text": "Read 하루 one square at a time. You’ll use the same skill to tell a classmate your name."},
        {type:"text",text:"The word 하루 means “a day.” In 한글 (Hangul), the Korean alphabet, each square block is **one syllable**. Can you hear both beats in 하루?"},
        {type:"syllables",readChunks:true,words:[
          ["하루","a day","ha ru","day"],["나무","tree","na mu","tree"],["바다","sea","ba da","sea"]
        ]},
        {type:"composer", start:"가", focus:"vowel", tiles:"ㅏㅗㅜ", stroke:"ㅏ", prompt:"Start with 가. Swap ㅏ for ㅗ. Where did the vowel move? Say both blocks, then listen."},
        {type:"tip",title:"Try it",text:"Tap 하, then 루. Say the two sounds together before you play 하루. Switch to 나무 or 바다 and try again."},
        {type:"subhead",text:"Where do the letters go?"},
        {type:"text",text:"Read the blocks from left to right. Inside a block, start with the consonant. The shape of the vowel tells you where to look next."},
        {type:"text",text:"**Side by side.** In 하, the tall vowel ㅏ sits to the right of ㅎ. You can see the same layout in 나 and 바."},
        {type:"text",text:"**Top to bottom.** In 루, the wide vowel ㅜ sits under ㄹ. Look for that same vowel under ㅁ in 무."},
        {type:"note",title:"Why does the letter sound different on its own?",text:"Tap ㄹ to hear the letter’s name, 리을. Tap 하루 to hear what it does between two vowels. Your tongue briefly taps the ridge behind your upper teeth. The English letters under the blocks are reading hints. Follow the Korean audio as you practice."}
      ]
    },
    {
      label:"Vowels",title:"Hear ten basic vowels",
      blocks:[
        {"type": "patternPeek", "label": "Vowel placement", "formula": "ㅎ + ㅏ → 하 · ㄹ + ㅜ → 루", "note": "In 하, ㅏ goes to the right of ㅎ. In 루, ㅜ goes underneath ㄹ. Read each completed square as one syllable."},
        {type:"text",text:"How do you write a vowel sound on its own? Put ㅇ in the first position. It’s **silent at the start**, so 아 sounds like the vowel ㅏ alone."},
        {type:"subhead",text:"Vowels on the right"},
        {type:"letters",rows:[["ㅏ","아","a"],["ㅑ","야","ya"],["ㅓ","어","eo"],["ㅕ","여","yeo"],["ㅣ","이","i"]]},
        {type:"text",text:"Start with 아, like “ah.” For 어, open your mouth a little less and keep your lips relaxed. The two letters in “eo” stand for a single vowel sound. 이 sounds close to “ee.”"},
        {type:"subhead",text:"Vowels underneath"},
        {type:"letters",rows:[["ㅗ","오","o"],["ㅛ","요","yo"],["ㅜ","우","u"],["ㅠ","유","yu"],["ㅡ","으","eu"]]},
        {type:"text",text:"Round your lips for 오, then bring them closer together for 우. Hold 우 and spread your lips while keeping your tongue high. Listen to 으 and try to match it."},
        {type:"composer", start:"아", focus:"vowel", tiles:"ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ", stroke:"ㅜ", prompt:"Make 우 and 유. Keep ㅇ in place and change only the vowel. Read the two blocks together as 우유."},
        {type:"tip",title:"Spot the extra stroke",text:"Play 아 and 야, then 우 and 유. A second short stroke adds a “y” sound in these pairs."},
        {type:"subhead",text:"Read a whole word"},
        {type:"text",text:"Try 우유. Both blocks start with silent ㅇ. Say 우 and 유 in two beats and you’ve just said **milk**."},
        {type:"note",title:"What about the vowels in a greeting?",text:"You’ll also see ㅔ in 세 and ㅖ in 예. Tap 에, then 예 to hear the difference. You can learn the remaining vowel combinations as you meet them."},
        {"type": "contrast", "chinese": "雨 in 우산 (雨傘) and 牛 in 우유 (牛乳) both read 우. What each word means depends on the character.", "japanese": "Think of です when introducing yourself. The last sound of your Korean name determines whether to use 이에요 or 예요."}
      ]
    },
    {
      label:"Consonants",title:"Change the first sound",
      blocks:[
        {type:"text",text:"Keep the vowel ㅏ and change the consonant. Tap a **single letter** for its name, then the **syllable** underneath to hear the sound it makes with ㅏ."},
        {type:"letters",rows:[["ㄱ","가","ga"],["ㄴ","나","na"],["ㄷ","다","da"],["ㄹ","라","ra"],["ㅁ","마","ma"]]},
        {type:"letters",rows:[["ㅂ","바","ba"],["ㅅ","사","sa"],["ㅇ","아","a"],["ㅈ","자","ja"],["ㅎ","하","ha"]]},
        {type:"text",text:"Say 나, then 마. For ㄴ, touch the ridge behind your front teeth with your tongue. For ㅁ, close your lips. Now put 나 and 무 together to read 나무."},
        {type:"composer", start:"라", focus:"initial", tiles:"ㄹㅂㅅㅈ", stroke:"ㄹ", prompt:"Keep ㅏ and build 라, 바, 사 and 자. Open the stroke guide and trace the consonant you just used."},
        {type:"subhead",text:"Four sounds with a puff of air"},
        {type:"letters",rows:[["ㅋ","카","ka"],["ㅌ","타","ta"],["ㅍ","파","pa"],["ㅊ","차","cha"]]},
        {type:"tip",title:"Use your palm",text:"Hold a hand near your mouth. Try 가 and 카, then 바 and 파. Aim for a stronger puff of air on 카 and 파."},
        {type:"subhead",text:"Read a café sign"},
        {type:"text",text:"In 커피, the first block pairs ㅋ with ㅓ. The second pairs ㅍ with ㅣ. Say the word out loud. Can you hear the English word **coffee**?"},
        {type:"note",title:"Are these all the consonants?",text:"These are the fourteen basic consonants. You’ll also see five doubled letters for tense sounds. Compare the tense sound in 아빠, “dad,” with the puff of air in 아파, “it hurts.”"}
      ]
    },
    {
      label:"Final consonants",title:"Look under the vowel",
      blocks:[
        {type:"text",text:"Compare 사 and 산. Both start with ㅅ and ㅏ. The extra ㄴ sits underneath and adds an “n” sound. This final consonant is called **받침**."},
        {type:"syllables",words:[
          ["우산","umbrella","u san","umbrella"],["가방","bag","ga bang","bag"],["하늘","sky","ha neul","sky"]
        ]},
        {type:"text",text:"Find the bottom letter in the second block of each word. In 산 it’s ㄴ. In 방, ㅇ sounds like “ng” in “sing.” In 늘, ㄹ sounds like an “l.”"},
        {type:"composer", start:"사", focus:"final", tiles:" ㄴㅁㅇㄹ", stroke:"ㄴ", prompt:"Add ㄴ to turn 사 into 산. Listen, then remove the final and say what changed."},
        {type:"tip",title:"Is the bottom letter a vowel?",text:"Look at 무 and 물. In 무 the bottom letter is ㅜ, a vowel. Only 물 has a final consonant, the ㄹ below ㅜ."},
        {type:"subhead",text:"Why call it 받침?"},
        {type:"text",text:"받치다 means “to support from below.” Adding ㅁ to the stem 받치 gives the noun 받침. Think of the final consonant as the support under the rest of the block."},
        {type:"note",title:"What do the two halves of 우산 mean?",text:"Some Korean words come from Chinese roots. The characters used to write those roots are called 한자 (Hanja). In 우산 (雨傘), 우 (雨) means rain and 산 (傘) means umbrella. In Vocabulary, search for 雨 to find this entry."},
        {"type": "soundFocus", "words": ["이름은"]}
      ]
    },
    {
      label:"Greetings",title:"Say hello and give your name",
      blocks:[
        {type:"text",text:"You’re meeting a classmate for the first time. Start with 안녕하세요. Read its five blocks slowly, then play the whole greeting."},
        {type:"examples",rows:[
          ["안녕하세요!","Hello! · an-nyeong-ha-se-yo",["plain"]],
          ["저는 유나예요.","I’m Yuna.",["topic","verb"]],
          ["저는 민준이에요.","I’m Minjun.",["topic","verb"]],
          ["만나서 반가워요.","Nice to meet you.",["plain","verb"]]
        ]},
        {type:"subhead",text:"A greeting with a history"},
        {type:"text",text:"안녕 (安寧) means peace or well-being. 안녕하세요 comes from 안녕하다, “to be well.” You can answer with another 안녕하세요. With a close friend, 안녕 can mean either “hi” or “bye.”"},
        {type:"subhead",text:"Which ending goes with your name?"},
        {type:"text",text:"저는 introduces you as the topic. Look at the **last block of the name**. After a vowel, add 예요. After a final consonant, add 이에요. Write the ending right next to the name."},
        {type:"examples",rows:[
          ["유나예요.","I’m Yuna. · 나 ends in the vowel ㅏ.",["verb"]],
          ["민준이에요.","I’m Minjun. · 준 ends in the consonant ㄴ.",["verb"]],
          ["학생이에요.","I’m a student. · 생 ends in ㅇ.",["verb"]]
        ]},
        {type:"tip",title:"Your turn",text:"Say 안녕하세요, then introduce yourself with 저는 and your name. Finish your name with 예요 after a vowel or 이에요 after a final consonant, as in 유나예요 and 민준이에요."},
        {"type": "repair", "ask": "Introduce Minjun. Which ending follows 준?", "answer": "저는 민준이에요.", "why": "준 ends in ㄴ. Compare 유나예요, where 나 ends in a vowel."}
      ]
    },
    {
      label:"First conversation",title:"Meet a classmate",
      blocks:[
        {type:"text",text:"Play Yuna’s first two lines. Answer as Minjun before you listen to his reply. Then switch roles."},
        {type:"examples", register: {casual: [0, "안녕!"], level: "해요체", note: "When Yuna and Minjun first meet, both say 안녕하세요. Try introducing yourself with your own name and keeping the polite ending in 예요 or 이에요."},speakers:["유나","유나","민준","민준","유나","민준"],rows:[
          ["안녕하세요!","Yuna · Hello!",["plain"]],
          ["제 이름은 유나예요.","Yuna · My name is Yuna.",["plain","topic","verb"]],
          ["안녕하세요!","Minjun · Hello!",["plain"]],
          ["저는 민준이에요.","Minjun · I’m Minjun.",["topic","verb"]],
          ["만나서 반가워요.","Yuna · Nice to meet you.",["plain","verb"]],
          ["저도 반가워요.","Minjun · Nice to meet you, too.",["plain","verb"]]
        ]},
        {type:"subhead",text:"Listen for the link"},
        {type:"text",text:"When the next ending starts with a silent ㅇ, you’ll often hear the final consonant move over. Compare the spelling with the sound in brackets."},
        {type:"sounds",rows:[["이름은","이르믄","name + topic"],["민준이에요","민주니에요","I’m Minjun"],["물이에요","무리에요","It’s water"]]},
        {type:"text",text:"In 이름은, your lips close for ㅁ, then open straight into the vowel ㅡ. Play 제 이름은 유나예요 again and listen for that movement."},
        {type:"tip",title:"Looking ahead to Lesson 02",text:"Find the last letter in 저 and 이름. 저 ends in a vowel, so you see 저는. 이름 ends in ㅁ, so you see 이름은. In Lesson 02 you’ll use these endings to mark a topic."},
        {"type": "frame", "line": "안녕하세요! 저는 ___이에요 / 예요.", "prompt": "Say your name, then introduce someone whose name ends differently."},
        {"type": "bridge", "text": "You can introduce yourself. Next, tell your classmate what you do in the morning.", "next": true}
      ]
    }
  ],
  words:[
    ["하루","a day","Nouns","Native Korean · one day"],
    ["나무","tree, wood","Nouns","Native Korean · 나 + 무 are its two syllables"],
    ["바다","sea","Nouns","Native Korean · both syllables use ㅏ"],
    ["우유","milk","Nouns","牛乳 · cow + milk"],
    ["커피","coffee","Nouns","English loanword · coffee"],
    ["우산","umbrella","Nouns","雨傘 · rain + umbrella"],
    ["가방","bag","Nouns","From Japanese かばん (鞄)"],
    ["하늘","sky","Nouns","Native Korean · 늘 ends in ㄹ"],
    ["물","water","Nouns","Native Korean · 물이에요 sounds like 무리에요"],
    ["아빠","dad","Nouns","Native Korean · familiar word for father"],
    ["학생","student","Nouns","學生 · 學 is the root for learning"],
    ["이름","name","Nouns","Native Korean · 이름은 sounds like 이르믄"],
    ["인사","greeting","Greetings","人事 · person + affair · also used for an introduction"],
    ["안녕","hi, bye","Greetings","安寧 · peace or well-being · casual greeting"],
    ["안녕하다","to be well","Greetings","安寧 + 하다 · the base form behind 안녕하세요"],
    ["안녕하세요","hello","Greetings","안녕하 + 세요 · polite greeting"],
    ["만나다","to meet","Greetings","Native Korean · 만나서 means “on meeting” here"],
    ["반갑다","to be glad to see someone","Greetings","Native Korean · polite form 반가워요"],
    ["만나서 반가워요","nice to meet you","Greetings","만나다 + 반갑다 · glad to meet you"],
    ["저","I, me","Introductions","Native Korean · humble way to refer to yourself"],
    ["저는","as for me","Introductions","저 + 는 · introduces you as the topic"],
    ["제","my","Introductions","Short for 저의 · 제 이름 means my name"],
    ["저도","me too","Introductions","저 + 도 · 도 adds the sense of “also”"],
    ["아파","it hurts","Expressions","From the native Korean word 아프다 · informal speech"],
    ["이다","to be","Introductions","Attach to a noun to say what someone or something is"],
    ["이에요","am, is, are","Introductions","Polite form of 이다 after a final consonant"],
    ["예요","am, is, are","Introductions","Shortened form of 이에요 after a vowel"],
    ["한글","Hangul, the Korean alphabet","Writing","글 means writing or script"],
    ["한자","Chinese characters","Writing","漢字 · Chinese + character"],
    ["자음","consonant","Writing","子音 · 子 means child and 音 means sound"],
    ["모음","vowel","Writing","母音 · 母 means mother and 音 means sound"],
    ["음절","syllable","Writing","音節 · sound + division · one written block"],
    ["받치다","to support from below","Writing","Native Korean · the verb behind 받침"],
    ["받침","final consonant","Writing","받치 + ㅁ · a support underneath a syllable"]
  ],
  quiz:[
    {name:"Reading blocks",items:[
      {"audioBeforeAnswer": "none", ask:"How many syllables are in this word?",line:"하루",options:["One","Two","Four"],answer:1,
       why:"하 and 루 each form a block. Each block represents one syllable."},
      {"audioBeforeAnswer": "none", ask:"Which block combines ㅎ with ㅏ?",options:["후","허","하","호"],answer:2,
       why:"In 하, the short stroke on ㅏ points right. 허 has a stroke pointing left."},
      {"audioBeforeAnswer": "prompt", ask:"Which word means “tree”?",options:["나무","바다","하루"],answer:0,
       why:"나무 means tree. 바다 means sea and 하루 means a day."},
      {"audioBeforeAnswer": "none", ask:"Which vowel sits under ㄹ in the second block?",line:"하루",options:["ㅗ","ㅏ","ㅡ","ㅜ"],answer:3,
       why:"The short stroke of ㅜ points down. Combine ㄹ with ㅜ to make 루."}
    ]},
    {name:"Letters and sounds",items:[
      {"audioBeforeAnswer": "none", ask:"Why can you hear just a vowel in 아?",options:["ㅏ is silent.","Initial ㅇ is silent.","ㅇ always sounds like “ng.”"],answer:1,
       why:"At the beginning of a syllable, ㅇ holds the first position without adding a sound."},
      {"audioBeforeAnswer": "none", ask:"Add one short stroke to 우 to make the sound “yu.” Which block do you get?",options:["유","요","야","여"],answer:0,
       why:"The two short strokes in ㅠ point down. 우 becomes 유, as in 우유."},
      {"audioBeforeAnswer": "none", ask:"Which pair begins with the same consonant?",options:["무, 누","하, 바","나, 누"],answer:2,
       why:"나 and 누 both begin with ㄴ. The vowel changes from ㅏ to ㅜ."},
      {"audioBeforeAnswer": "none", ask:"Say these sounds with your palm near your lips. Which one begins with the stronger puff of air?",options:["바","파"],answer:1,
       why:"The ㅍ of 파 has a stronger puff than the ㅂ of 바. Listen for ㅍ again in 커피."}
    ]},
    {name:"Final consonants and roots",items:[
      {"audioBeforeAnswer": "none", ask:"Which block has a final consonant?",options:["무","우","하","물"],answer:3,
       why:"Look below the vowel ㅜ. In 물 you’ll see an extra ㄹ."},
      {"audioBeforeAnswer": "none", ask:"What sound does the last ㅇ make in this word?",line:"가방",options:["It’s silent.","“ng” as in sing","“n” as in sun"],answer:1,
       why:"The ㅇ sits at the bottom of 방, where it sounds like “ng.”"},
      {"audioBeforeAnswer": "prompt", ask:"What does 우 (雨) contribute to the word 우산?",options:["Rain","Milk","Tree"],answer:0,
       why:"우산 (雨傘) combines rain and umbrella. The same syllable can have another root in another word, as in 우유 (牛乳)."},
      {"audioBeforeAnswer": "none", ask:"Which sound spelling matches the word in this introduction?",line:"이름은",options:["[이름는]","[이르문]","[이르믄]"],answer:2,
       why:"The ㅁ of 름 links to the vowel ㅡ in 은. Keep writing 이름은."}
    ]},
    {name:"Meeting someone",items:[
      {"audioBeforeAnswer": "prompt", ask:"Which greeting would you use to say a polite hello to a new classmate?",options:["안녕!","안녕하세요!","저도 반가워요."],answer:1,
       why:"안녕하세요 is a polite hello. Its root 안녕 (安寧) means peace or well-being."},
      {"audioBeforeAnswer": "none", ask:"Complete “I’m Minjun.” Look at the last block of the name.",line:"저는 민준__",options:["예요","는","이에요"],answer:2,
       solution:"저는 민준이에요.",why:"준 ends in ㄴ, so attach 이에요 to 민준."},
      {ask:"Say “My name is Yuna.” Start with the word for “my.”",tiles:["이름은","유나예요","제","민준이에요"],order:[2,0,1],
       why:"제 이름은 means “my name” as the topic. 유나 ends in a vowel, so it takes 예요."},
      {ask:"Your classmate says “Nice to meet you.” Reply “Nice to meet you, too.” Start with “me too.”",tiles:["반가워요","만나서","저도","저는"],order:[2,0],
       why:"저도 means “me too.” Add 반가워요 to return the greeting."}
    ]}
  ],
  sources:[
    ["UNSW Canberra","Hangul letters and stroke order","https://www.unsw.edu.au/content/dam/pdfs/unsw-canberra/research/2022-10-korean-research-initiatives/2022-10-B1Unit02.pdf"],
    ["National Institute of Korean Language","How letters form Hangul syllables","https://www.korean.go.kr/eng_hangeul/principle/001.html"],
    ["Korean Language and Culture · UBC","Letter names and syllable practice","https://korean.arts.ubc.ca/exercises-korn-102/lesson-3/lesson-exercise-1/"],
    ["Korean Basic Dictionary","하루 · a day","https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=49315&nation=eng"],
    ["National Institute of Korean Language","How 받침 is formed","https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=5751&mn_id=217&pageIndex=245"],
    ["Korean Basic Dictionary","우산 · the roots for rain and umbrella","https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=71103"],
    ["Korean Basic Dictionary","안녕 · well-being and greetings","https://krdict.korean.go.kr/eng/dicMarinerSearch/search?ParaWordNo=&mainSearchWord=%EC%95%88%EB%85%95&nation=eng&nationCode=6"],
    ["Korean Language and Culture · UBC","Polite introductions with 이에요 and 예요","https://korean.arts.ubc.ca/lesson-5-lesson-notes/5-3-the-copula-equational-sentences-2/"],
    ["National Institute of Korean Language","Standard pronunciation, rule 13","https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=311009"]
  ]
})

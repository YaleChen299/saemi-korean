// Edit this file to change the lesson. Korean text gets pronunciation buttons automatically.
// See lesson-template.js in the starter kit for a small working example.
window.HARU_LESSONS.push({
  id: "particles", version: 1, number: "02", level: "Beginner", minutes: 15,
  title: "Sentence structure", accent: "& particles", korean: "문장 구성과 조사",
  art: "assets/spring.webp", sky: "#d7f5e8",
  artAlt: "A little tiger reads with a sparrow on a spring hillside overlooking Seoul.",
  audio: {}, // Each key can point to a recording, e.g. "책": "audio/book.mp3".
  speech: { "제2과": "제 이 과", "ㄱ":"기역","ㄹ":"리을","ㅇ":"이응","ㅊ":"치읓","ㄴ":"니은","ㅁ":"미음" },
  sections: [
    {
      label: "Word order", title: "Korean word order",
      blocks: [
        {"type": "bridge", "text": "Who sees whom? Follow the particles when the cat and dog change places in the sentence."},
        {type:"text", text:"Who sees whom? In 고양이가 개를 봐요, find 가 on the cat and 를 on the dog. Swap the first two tiles and ask the same question again. The verb stays at the end."},
        {type:"diagram", parts:[
          ["subject","고양이가","the cat","cat"], ["object","개를","the dog","dog"], ["verb","봐요","sees","eyes"]
        ], translation:"The cat sees the dog.", swap:[1,0,2],
        note:"The cat still does the seeing. 가 travels with 고양이 and 를 travels with 개. Putting the object first can shift the emphasis."},
        {type:"tip",title:"Try it",text:"Swap 고양이가 and 개를 in the diagram. Which animal is looking at the other one? Which particle tells you?"},
        {type:"subhead",text:"What if we change the particles?"},
        {type:"text",text:"Keep the nouns in the same order. Change only the endings that tell you who sees whom."},
        {type:"examples",rows:[
          ["고양이가 개를 봐요.","The cat sees the dog.",["subject","object","verb"]],
          ["고양이를 개가 봐요.","The dog sees the cat.",["object","subject","verb"]]
        ]},
        {type:"text",text:"These endings are **particles** (조사, 助詞). They attach directly to the noun. With the verb 보다, the subject is the one looking, and the object is what they see."},
        {type:"note",title:"Does every sentence have three parts?",text:"No. A descriptive predicate can finish a sentence on its own. 날씨가 좋아요 means “The weather is nice.” When you both know the topic, 좋아요 can be a complete answer."}
      ]
    },
    {
      label:"Particle forms",title:"Choosing a particle",
      blocks:[
        {"type": "patternPeek", "label": "Choosing a particle", "formula": "책은 · 책이 · 책을 / 커피는 · 커피가 · 커피를", "note": "First decide what the noun does in your sentence. Then check its final block to pick the matching form of the particle."},
        {type:"text",text:"Make two decisions. First, choose the noun’s **role** in the sentence. Then look at its last syllable. A consonant at the bottom of a syllable is called 받침."},
        {type:"forms",head:["Role","Ends in a consonant","Ends in a vowel"],rows:[
          ["topic","은","책은","는","커피는"],["subject","이","책이","가","커피가"],["object","을","책을","를","커피를"]
        ]},
        {type:"text",text:"Try the object column first. Predict how to say “a book” and “an apple” as the thing being read or eaten. Select 책, then 사과 below and check 책을 against 사과를. Now try 가방: the final ㅇ counts as a consonant."},
        {type:"subhead",text:"Try another noun"},
        {type:"attach",words:[["책","book"],["사과","apple"],["학생","student"],["친구","friend"],["가방","bag"],["물","water"],["고양이","cat"],["논문","paper"]],roles:[["topic","은","는"],["subject","이","가"],["object","을","를"]]},
        {type:"subhead",text:"Mark the direct object"},
        {type:"examples",rows:[
          ["저는 책을 읽어요.","I read a book.",["topic","object","verb"]],
          ["저는 커피를 마셔요.","I drink coffee.",["topic","object","verb"]]
        ]},
        {type:"tip",title:"Write it as one unit",text:"책 + 을 becomes 책을. Leave a space before the verb in 책을 읽어요."}
      ]
    },
    {
      label:"Topic vs. subject",title:"Topic or subject?",
      blocks:[
        {type:"text", text:"A **topic** is what the speaker frames the sentence around. A **subject** is the noun that the predicate describes or the one that performs the action. Often they refer to the same person."},
        {type:"subhead",text:"Who will do it?"},
        {type:"examples",rows:[
          ["누가 해요?","Who’s doing it?",["subject","verb"]],
          ["제가 해요.","I am. / I’ll do it.",["subject","verb"]]
        ]},
        {type:"text", text:"이/가 marks the subject. Here it puts the answer to “who?” in focus. The polite pronoun 저 becomes 제가 with 가. Similarly, 나 becomes 내가 and 누구 becomes 누가."},
        {type:"subhead",text:"What about you?"},
        {type:"examples",rows:[
          ["저는 커피를 마셔요.","As for me, I drink coffee.",["topic","object","verb"]],
          ["친구는 차를 마셔요.","My friend, on the other hand, drinks tea.",["topic","object","verb"]]
        ]},
        {type:"text",text:"은/는 sets up a topic or a contrast. It can also mark something you would otherwise label as the object."},
        {type:"examples",rows:[["커피는 마셔요.","Coffee, I do drink. (Other drinks, perhaps not.)",["topic","verb"]]]},
        {type:"tip",title:"A useful test",text:"Answer 누가 해요? with 제가 해요. Now imagine taking turns: what do you drink, and what does your friend drink? Listen to the contrast in 저는 and 친구는."},
        {type:"note",title:"How can a topic and a subject coexist?",text:"In 저는 수학이 좋아요, 저 frames the statement from my perspective. 수학 is the subject of 좋다. The natural English translation is “I like math.”"},
        {"type": "contrast", "chinese": "In 猫看狗, swapping the nouns changes who sees whom. In Korean, first find the noun carrying 를 or 을.", "japanese": "Japanese を often helps you spot the job of 을/를. Learn 커피를 좋아해요 as a whole phrase alongside コーヒーが好きです."}
      ]
    },
    {
      label:"Everyday patterns",title:"Everyday patterns",
      blocks:[
        {type:"subhead",text:"Two ways to say “I like it”"},
        {type:"examples",rows:[
          ["저는 커피가 좋아요.","I like coffee. / Coffee appeals to me.",["topic","subject","verb"]],
          ["저는 커피를 좋아해요.","I like coffee.",["topic","object","verb"]],
          ["저는 수학이 좋아요.","I like math.",["topic","subject","verb"]]
        ]},
        {type:"text",text:"좋다 describes a quality or preference. The thing that appeals to you takes 이/가. 좋아하다 is an action verb with a direct object marked by 을/를."},
        {type:"subhead",text:"Existence and possession"},
        {type:"examples",rows:[
          ["책상 위에 책이 있어요.","There’s a book on the desk.",["plain","place","subject","verb"]],
          ["저는 책이 있어요.","I have a book.",["topic","subject","verb"]],
          ["저는 시간이 없어요.","I don’t have time.",["topic","subject","verb"]]
        ]},
        {type:"text",text:"With 있다 and 없다, mark what is present or absent with 이/가. A location with 에 tells you where it is. A personal topic often turns the same pattern into “have” or “lack.”"},
        {type:"subhead",text:"Pointing to things"},
        {type:"text",text:"Use 이것 for this thing near you, 그것 for that thing near the listener or already mentioned, and 저것 for that thing over there. Listen for these common spoken contractions."},
        {type:"examples",rows:[
          ["이건 뭐예요?","What is this?  ·  이것은 becomes 이건.",["topic","verb"]],
          ["이게 좋아요.","I like this one.  ·  이것이 becomes 이게.",["subject","verb"]],
          ["이걸 주세요.","Please give me this one.  ·  이것을 becomes 이걸.",["object","verb"]]
        ]},
        {type:"tip",title:"At a café",text:"Point to the menu and say 이걸 주세요. The polite ending makes this a handy request even if you don’t know the name of the drink."},
        {"type": "repair", "ask": "Say you study at the library. Which particle marks the place where you study?", "answer": "도서관에서 공부해요.", "why": "Use 에서 for the activity site. Compare 도서관에 가요 for the destination."}
      ]
    },
    {
      label:"Sentence builder",title:"Build a longer sentence",
      blocks:[
        {type:"text",text:"Tap 논문을 and 읽어요 to hear the object and verb. Add the time and place, then say “Today I read a paper at the library.” Play the whole sentence to compare. Remove 저는 and try again. Can your listener still tell who is reading?"},
        {type:"builder",parts:[
          ["topic","저는","I",true],["time","오늘","today",false],["place","도서관에서","at the library",false],
          ["object","논문을","a research paper",true],["manner","열심히","diligently",false],["verb","읽어요","read",true]
        ],core:[3,5],english:[0,5,3,4,2,1],implicit:"(I)"},
        {type:"subhead",text:"Why does the place take 에서?"},
        {type:"examples",rows:[
          ["도서관에 책이 있어요.","There are books in the library.",["place","subject","verb"]],
          ["도서관에서 책을 읽어요.","I read a book at the library.",["place","object","verb"]]
        ]},
        {type:"text",text:"Use 에 for where something exists, and 에서 for where an activity happens. The position of the verb stays stable as the sentence grows."},
        {type:"note",title:"How does 읽다 become 읽어요?",text:"Remove the dictionary ending 다. The last vowel in the stem 읽 is ㅣ, so the polite present ending here is 어요. When speaking, 읽어요 sounds like 일거요."},
        {type:"tip",title:"Try a translation",text:"Build “Today I read a research paper diligently at the library.” Start with 저는. Say your sentence aloud, then switch off 저는 and say it again as an answer to someone asking about your day."},
        {"type": "soundFocus", "words": ["책을", "책도"]}
      ]
    },
    {
      label:"Pronunciation",title:"From spelling to sound",
      blocks:[
        {type:"text",text:"When a particle starts with a vowel, a final consonant often moves into the next syllable in speech. This linking is called 연음 (連音). The spelling stays the same."},
        {type:"sounds",rows:[["책이","채기","book + subject"],["책을","채글","book + object"],["꽃이","꼬치","flower + subject"],["옷이","오시","clothes + subject"],["읽어요","일거요","read, polite form"]]},
        {type:"text",text:"In 읽어요 the two final consonants split. ㄹ stays behind and ㄱ moves over. A final ㅇ stays in place, as in 가방이."},
        {type:"subhead",text:"What drops out in conversation?"},
        {type:"examples",rows:[
          ["저는 밥을 먹어요.","I eat a meal.",["topic","object","verb"]],
          ["밥 먹어요?","Are you eating? / Shall we eat?",["plain","verb"]],
          ["커피 마셔요?","Do you drink coffee?",["plain","verb"]]
        ]},
        {type:"text",text:"Speakers often omit recoverable arguments and particles. Keep the particles when the roles might be confusing or when the contrast matters."},
        {type:"tip",title:"Before the quiz",text:"Use 책 as the object of 읽어요: after its final ㄱ, choose 을. Write 책을, then listen for [채글]. Where do you hear the ㄱ when you say the two syllables together?"},
        {type:"forms",head:["Role","Consonant","Vowel"],rows:[["topic","은","밥은","는","차는"],["subject","이","밥이","가","차가"],["object","을","밥을","를","차를"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "개가 고양이를 봐요.", "ask": "Which scene matches the sentence?", "options": ["A dog looks at a cat.", "A cat looks at a dog.", "A cat looks at a book."], "answer": 0, "why": "가 marks the dog as the one looking. 를 marks the cat as the one it sees."},
            {"clip": "책상 위에 책이 있어요.", "ask": "Where would you reach for the book?", "options": ["Inside a bag.", "Under a desk.", "On top of a desk."], "answer": 2, "why": "Listen for 위에 after 책상. It places the book on the desk."}
          ]
        },
        {"type": "frame", "line": "저는 ___에서 ___을/를 읽어요.", "prompt": "Choose a place and something you read there. Add a second object with 도."},
        {
          type: "task",
          followUp: "Swap the cat and the dog. Change their particles so the other animal does the looking.",
          prompt: "A friend asks what the animals are doing. In Korean, say that the cat sees the dog. Then say where the cat is. Pick your own location before comparing.",
          answer: "고양이가 개를 봐요. 고양이가 책상 아래에 있어요.",
          meaning: "The cat sees the dog. The cat is under the desk.",
          criteria: ["Did 가 mark the animal looking and 를 the animal it sees?"]
        },
        {"type": "bridge", "text": "You can mark who did what. Next, say when it happened.", "next": true}
      ]
    }
  ],
  // Korean, English, group, origin or usage note
  words:[
    ["고양이","cat","Nouns","Native Korean"],
    ["개","dog","Nouns","Native Korean"],
    ["책","book","Nouns","冊 · book or volume"],
    ["책상","desk","Nouns","冊床 · book + table"],
    ["위","top, above","Nouns","Native Korean · 위에 means on top of"],
    ["커피","coffee","Nouns","English loanword · coffee"],
    ["차","tea","Nouns","茶 · tea"],
    ["밥","cooked rice, meal","Nouns","Native Korean"],
    ["물","water","Nouns","Native Korean"],
    ["사과","apple","Nouns","沙果 · apple"],
    ["친구","friend","Nouns","親舊 · close + longstanding"],
    ["학생","student","Nouns","學生 · a learner"],
    ["가방","bag","Nouns","From Japanese かばん (鞄)"],
    ["수학","mathematics","Nouns","數學 · number + study"],
    ["논문","research paper","Nouns","論文 · argument + writing"],
    ["도서관","library","Nouns","圖書館 · books + building"],
    ["시간","time","Nouns","時間 · time interval"],
    ["날씨","weather","Nouns","Native Korean"],
    ["꽃","flower","Nouns","Native Korean"],
    ["옷","clothes","Nouns","Native Korean"],
    ["저","I, me","Expressions","Humble first person · 제가 as subject"],
    ["나","I, me","Expressions","Plain first person · 내가 as subject"],
    ["누구","who","Expressions","누가 with the subject marker"],
    ["이것","this thing","Expressions","이 + 것 · near the speaker"],
    ["그것","that thing","Expressions","그 + 것 · near the listener or already mentioned"],
    ["저것","that thing over there","Expressions","저 + 것 · away from both speakers"],
    ["오늘","today","Expressions","Native Korean"],
    ["열심히","diligently","Expressions","熱心 + 히 · zeal + adverb ending"],
    ["주세요","please give me","Expressions","주다 + polite request ending"],
    ["뭐예요","what is it?","Expressions","뭐 is short for 무엇"],
    ["보다","to see, watch","Predicates","Native Korean · 보 + 아요 becomes 봐요"],
    ["읽다","to read","Predicates","Native Korean · 읽어요 sounds like 일거요"],
    ["먹다","to eat","Predicates","Native Korean · 먹어요"],
    ["마시다","to drink","Predicates","Native Korean · 마셔요"],
    ["하다","to do","Predicates","Native Korean · 해요"],
    ["좋다","to be good","Predicates","Native Korean · 좋아요"],
    ["좋아하다","to like","Predicates","좋아 + 하다 · 좋아해요"],
    ["있다","to exist, have","Predicates","Native Korean · 있어요"],
    ["없다","to be absent, lack","Predicates","Native Korean · 없어요"],
    ["문장","sentence","Grammar","文章 · writing"],
    ["구성","composition, structure","Grammar","構成 · arrangement"],
    ["조사","particle","Grammar","助詞 · helping word"],
    ["받침","final consonant","Grammar","Native Korean · from 받치다, to support"],
    ["연음","linking sounds","Grammar","連音 · connect + sound"],
    ["은","topic or contrast","Grammar","After a consonant · 책은"],
    ["는","topic or contrast","Grammar","After a vowel · 저는"],
    ["이","subject marker","Grammar","After a consonant · 학생이"],
    ["가","subject marker","Grammar","After a vowel · 친구가"],
    ["을","object marker","Grammar","After a consonant · 밥을"],
    ["를","object marker","Grammar","After a vowel · 차를"],
    ["에","at, to","Grammar","Location of existence or destination"],
    ["에서","at, in, from","Grammar","Place of an activity or point of origin"]
  ],
  quiz:[
    {name:"Particle forms",items:[
      {ask:"Mark the book as the object.",line:"저는 책__ 읽어요.",options:["를","을","이","은"],answer:1,solution:"저는 책을 읽어요.",why:"책 ends in ㄱ. For a direct object after a consonant, use 을."},
      {ask:"Mark the student as the topic.",line:"학생__ 책을 읽어요.",options:["는","을","은","가"],answer:2,solution:"학생은 책을 읽어요.",why:"The final ㅇ in 학생 counts as a consonant. Its topic form is 학생은."},
      {ask:"Use the subject marker for the cat.",line:"고양이__ 개를 봐요.",options:["가","이","를","는"],answer:0,solution:"고양이가 개를 봐요.",why:"The last syllable of 고양이 ends in a vowel, so add 가."},
      {ask:"Mark coffee as the direct object.",line:"친구는 커피__ 마셔요.",options:["가","을","는","를"],answer:3,solution:"친구는 커피를 마셔요.",why:"커피 ends in a vowel. Use 를 for its object form."}
    ]},
    {name:"Topic and focus",items:[
      {ask:"Someone asks “Who will do it?” Which answer puts the spotlight on you?",line:"누가 해요?",options:["저는 해요.","제가 해요.","저를 해요."],answer:1,solution:"제가 해요.",why:"The question asks for the subject. 저 combines with 가 as 제가. 저는 could introduce a contrast instead."},
      {ask:"Which pair most clearly contrasts two people’s drinks?",options:["저는 차를 마셔요. 친구는 커피를 마셔요.","제가 차를 마셔요. 친구가 커피를 마셔요."],answer:0,why:"Both are grammatical. Repeated 는 sets the two people up as contrasting topics."},
      {ask:"Which word marks the grammatical subject here?",line:"저는 수학이 좋아요.",options:["저는","좋아요","수학이"],answer:2,why:"저는 sets the perspective. 수학 takes 이 because it is what appeals to the speaker."},
      {ask:"Who sees whom?",line:"개를 고양이가 봐요.",options:["The dog sees the cat.","The cat sees the dog.","The cat sees another cat."],answer:1,why:"Follow the particles. 가 marks the cat as subject, even though the dog comes first."}
    ]},
    {name:"Sentence building",items:[
      {ask:"I read a book. Start with the topic and keep the full particles.",tiles:["읽어요","책을","저는","책이"],order:[2,1,0],why:"저는 introduces the topic. 책을 marks what you read. 읽어요 goes last."},
      {ask:"There is a book on the desk. Start with the location.",tiles:["책이","있어요","책상","위에","책을"],order:[2,3,0,1],why:"책상 위에 gives the location. The book exists there, so it takes 이."},
      {ask:"I like coffee. Start with the topic and use the verb 좋아하다.",tiles:["커피가","저는","좋아해요","커피를","좋아요"],order:[1,3,2],why:"좋아하다 takes a direct object. 커피가 좋아요 is a different, equally natural construction with 좋다."},
      {ask:"I read a paper at the library. Use topic, place, object, verb in that order.",tiles:["논문을","도서관에","읽어요","저는","도서관에서"],order:[3,4,0,2],why:"Reading is an activity, so the place takes 에서. 논문 ends in ㄴ, so the object form is 논문을."}
    ]},
    {name:"Grammar in context",items:[
      {ask:"Why does time take 이 here?",line:"저는 시간이 없어요.",options:["It is a direct object.","Time is what is absent.","All time words take 이."],answer:1,why:"없다 describes absence. 시간이 is the subject. The topic 저는 tells us who lacks time."},
      {"audioBeforeAnswer": "none", ask:"Which spelling in sound brackets represents the usual pronunciation?",line:"꽃이",options:["[꼬치]","[꼬시]","[꼰니]"],answer:0,why:"The final ㅊ links to the vowel in 이. The spelling stays 꽃이."},
      {ask:"What does 이걸 stand for in this request?",line:"이걸 주세요.",options:["이것은","이것이","이것을"],answer:2,why:"The thing you are asking for is the direct object. 이것을 contracts to 이걸."},
      {ask:"Why does this café question sound natural?",line:"커피 마셔요?",options:["Coffee is the subject.","마시다 never takes an object.","Context lets the speaker leave out the object marker."],answer:2,why:"커피 is still the object. Casual conversation often leaves out a predictable 를."}
    ]}
  ],
  sources:[
    ["Korean Language and Culture · UBC","Sentence subjects and topics","https://korean.sites.olt.ubc.ca/lesson-5-lesson-notes/5-2-sentence-subjects-and-topics/"],
    ["Korean Language and Culture · UBC","The topic particle and contrast","https://korean.arts.ubc.ca/lesson-6-lesson-notes/6-6-more-about-the-topic-particle-%EC%9D%80%EB%8A%94/"],
    ["Word order and scrambling","Subject, object and verb order in Korean","https://pmc.ncbi.nlm.nih.gov/articles/PMC11078219/"],
    ["National Institute of Korean Language","Standard pronunciation, rule 13","https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=311009"],
    ["Korean Basic Dictionary","The word for apple","https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66371"],
    ["National Institute of Korean Language","The origin of the word for bag","https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=8960&mn_id=182"],
    ["National Institute of Korean Language","Two ways to express a preference","https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=325280"]
  ]
})

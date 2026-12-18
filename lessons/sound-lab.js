// 새미 · Unit 23
window.HARU_LESSONS.push({
  scene: [["soup", "국물", "broth"], ["flower", "꽃", "flower"], ["petal", "꽃잎", "petal"]],
  id: "sound-lab",
  version: 1,
  number: "23",
  level: "Beginner",
  minutes: 40,
  title: "Korean",
  accent: "sound changes",
  korean: "음운 변동과 연음",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  dialogueSenses: {"저": "저#that"},
  sections: [
    {
      label: "Conversation",
      title: "A flower by the soup bowl",
      blocks: [
        {"type": "bridge", "text": "The spelling 꽃 stays on the page. Predict what your ear will hear at a pause, before a particle and inside a compound."},
        {type: "text", text: "Listen to the conversation for two things: what the soup is like and what part of the flower catches the speaker’s eye. Then replay the words 국물 and 꽃잎 in context."},
        {
          type: "exchange", register: {casual: [1, "국물이 맛있어."], level: "해요체", note: "Compare 국물이 맛있어요 and 꽃잎이 예뻐요. The sounds inside the nouns change when read aloud, but both replies address the listener politely with 요."},
          rows: [["A", "국물이 어때요?", "How’s the broth?"], ["B", "국물이 맛있어요.", "The broth is delicious."], ["A", "저 꽃이 보여요?", "Can you see that flower?"], ["B", "네, 꽃잎이 예뻐요.", "Yes, the petals are pretty."]]
        },
        {"type": "breakdown", "chunks": [["Response", 1], ["Subject", 1], ["Predicate", 1]], "line": "네, 꽃잎이 예뻐요.", "parts": ["네 · yes", "꽃 + 잎 + 이 · petal, subject", "예쁘 + 어요 · is pretty"]},
        {type:"tip", title:"Listen for one difference", text:"In 저 꽃이 보여요?, listen for 치 in 꽃이 [꼬치]. In the reply, listen for 니 in 꽃잎이 [꼰니피]. Now say the question and answer aloud. Can you hear that difference in your own voice?"},
        {type:"text", text:"A sound that can distinguish words is an **음운 (音韻)**. When its environment changes what you hear, ask two questions. What happened to the sound? Which neighboring sound or word part explains it?"}
      ]
    },
    {
      label: "Four types of change",
      title: "What happens to the sound?",
      blocks: [
        {"type": "patternPeek", "label": "What follows the final consonant?", "formula": "꽃 + 이 / 꽃 + 잎", "note": "Identify the boundary first. 이 is a particle; 잎 is another noun in a compound. The same written 꽃 calls for different readings."},
        {type:"text", text:"Korean school grammar groups 음운 변동 (音韻 變動) into four types. Follow the sounds, even when the number of written blocks stays the same. In the diagrams, A and B stand for sounds. ∅ means no sound."},
        {type:"soundOverview"},
        {type:"subhead", text:"When a sound just moves"},
        {type:"text", text:"Compare 꽃 [꼳] with 꽃이 [꼬치]. Start both analyses from written 꽃. At a pause, ㅊ takes the final sound ㄷ. Before the particle 이, the original ㅊ starts the next syllable. That movement is **연음 (連音)**. Count it separately from the four changes."},
        {type:"examples", rows:[
          ["꽃.", "A flower. The sound changes at the end."],
          ["꽃이 예뻐요.", "The flower is pretty. The consonant moves."],
          ["같이 가요.", "Let’s go together. Here ㅌ becomes ㅊ."]
        ]},
        {type:"note", title:"Two names for the same category", text:"School texts commonly use 교체 (交替) for substitution. The reference grammar 한국어 표준 문법 uses 대치 (代置). You may also see 경음화 (硬音化) for 된소리되기 and 유기음화 (有氣音化) or 격음화 (激音化) for 거센소리되기. The rule guide gives these names together. A reference such as 음운론 (音韻論) 9.2 points to a topic in 한국어 표준 문법. A § number points to an official pronunciation rule."}
      ]
    },
    {
      label: "Worked examples",
      title: "Follow the boundary",
      blocks: [
        {type:"text", text:"Write the original form first. Use + for a boundary and brackets for the final reading. A particle or ending has a grammatical job. A second root contributes its own meaning. That distinction changes what happens after a 받침."},
        {type:"subhead", text:"A particle or a second root?"},
        {type:"text", text:"In 꽃이, 이 marks the subject. In 꽃잎, 잎 means leaf. Follow each part below. These steps show one classroom analysis. The standard specifies the resulting pronunciation."},
        {type:"soundSteps", rows:[
          ["꽃이","꽃 + 이",[
            ["link","The ㅊ moves to the beginning of 이. Its sound stays the same."]
          ]],
          ["꽃잎","꽃 + 잎",[
            ["insert","Add ㄴ before the second root 잎."],
            ["final","The ㅊ closes as ㄷ. At the end of the word, ㅍ closes as ㅂ."],
            ["nasal","Before the inserted ㄴ, the first ㄷ sound becomes ㄴ."]
          ]],
          ["꽃잎이","꽃 + 잎 + 이",[
            ["insert","The compound still gains ㄴ before 잎."],
            ["final","The first final ㅊ still closes as ㄷ."],
            ["nasal","This ㄷ becomes ㄴ before ㄴ."],
            ["link","With the particle 이, the original ㅍ starts the last syllable."]
          ]]
        ]},
        {type:"subhead", text:"Two changes in a single verb"},
        {type:"soundSteps", rows:[
          ["읽는","읽- + -는",[
            ["cluster","Of the two sounds in ㄺ, only ㄱ remains here."],
            ["nasal","Before ㄴ, that ㄱ becomes ㅇ."]
          ]],
          ["닫히다","닫- + -히- + -다",[
            ["air","The ㄷ and ㅎ combine into one aspirated ㅌ."],
            ["palatal","The resulting ㅌ becomes ㅊ before the suffix vowel ㅣ."]
          ]]
        ]},
        {type:"note", title:"Word origins", text:"In 연음 (連音), 連 means connect and 音 means sound. In 비음화 (鼻音化), 鼻 means nose, 音 means sound and 化 means becoming. Compare 유음화 (流音化) and 구개음화 (口蓋音化). Look for 化 in Hanja & roots."},
        {"type": "repair", "ask": "Compare the flower with its petal. Which word has the inserted nasal?", "answer": "꽃잎", "why": "꽃이 links into the particle 이. In 꽃잎, a different boundary leads to the reading [꼰닙]."}
      ]
    },
    {
      label: "Rule guide",
      title: "Find a rule by category",
      blocks: [
        {type:"text", text:"Choose a group, then open a rule for its conditions, an example and related terms. The first four groups describe sound changes. The last two cover linking and special readings."},
        {type:"rules"},
        {type:"note", title:"How to read the numbers", text:"§ refers to an article of 표준 발음법, Part 2 of 표준어 규정. The official chapters group rules by topic, such as finals (§§8–16), assimilation (§§17–22), tensification (§§23–28) and insertion (§§29–30). A classroom category can span several chapters. Rules marked Grammar analysis describe how a form is built. Dictionary readings apply to the particular word. Brackets omit vowel length and pitch."},
        {type:"subhead", text:"Check the space between words"},
        {type:"text", text:"Read each line in one breath, then pause between the words. A pause can interrupt a change. The guides keep the written spaces so you can match the sounds to the spelling."},
        {type:"examples", rows:[
          ["밥 먹어요.", "I’m eating. Before ㅁ, the final ㅂ becomes ㅁ. The ㄱ of 먹 links to 어."],
          ["갈 수 있어요.", "I can go. After the modifier ending ㄹ, the ㅅ in 수 becomes tense. The ㅆ in 있어요 links to 어."],
          ["옷이 작아요.", "The clothes are small. Before the particle 이, listen for the original ㅅ."],
          ["옷 안", "Inside the garment. Before the content word 안, the representative ㄷ sound links."]
        ]},
        {"type": "contrast", "chinese": "你好 shows how neighbours can affect pronunciation. For 국물, check the consonants touching at the boundary, rather than looking for a tone change.", "japanese": "A familiar word may sound different inside a compound in Japanese too. Predict each Korean example from its particular boundary and rule."}
      ]
    },
    {
      label: "Try it",
      title: "Test a boundary",
      blocks: [
        {"type": "text", "text": "Try 꽃이 and 꽃잎 in the first activity. Look at what follows 꽃, predict the reading, then reveal it. In the A/B activity, find the word for “petal.” In the classification below, choose one example, say what happened to the target sound and select its group. Use the feedback to check your reasoning."},
        {type:"practice", kind:"sound-lab", rows:[]},
        {type:"practice", kind:"classify", rows:[
          ["국물","Focus on the ㄱ of 국. It sounds like ㅇ. What happened?","nasal","Before ㅁ, one final stop becomes a nasal. The number of sounds stays the same."],
          ["좋아요","What happened to the ㅎ before 아요?","loss","The vowel ending follows the stem. The ㅎ disappears without leaving a new consonant."],
          ["좋다","What happened to the pair ㅎ and ㄷ?","air","Both sounds contribute to a single ㅌ. Compare 좋아요, where the ㅎ simply disappears."],
          ["담요","What accounts for the ㄴ before 요?","insert","The second syllable gains an initial ㄴ that was absent from the spelling."],
          ["꽃이","The ㅊ starts the second syllable. Did its identity change?","link","The same ㅊ moves before a vowel-initial particle. It was already present in 꽃."],
          ["같이","Focus on the change from ㅌ to ㅊ.","palatal","The suffix 이 triggers palatalization. One consonant replaces another."],
          ["연락","Why are there two adjacent ㄹ sounds?","liquid","The ㄴ takes the sound of its neighbor ㄹ. No consonant is added."],
          ["읽는","Consider only the first step. What happens when ㄺ leaves just ㄱ?","cluster","One member of the cluster drops. The remaining ㄱ then becomes ㅇ before ㄴ."],
          ["학교","What happens to the initial ㄱ in 교?","tense","After a final ㄱ the plain ㄱ becomes ㄲ. A tense consonant counts as one sound."],
          ["꽃잎","Consider only the new ㄴ before 잎.","insert","The extra ㄴ appears at a compound boundary. It then triggers nasal assimilation."],
          ["닫히다","Focus on the first step, ㄷ and ㅎ becoming ㅌ.","air","Two sounds yield one aspirated consonant. Palatalization then changes ㅌ to ㅊ."],
          ["읽어요","Both consonants of ㄺ are still audible. What happens to ㄱ?","split","The ㄹ stays in the first syllable and the ㄱ begins the next one."]
        ]},
        {"type": "soundFocus", "words": ["꽃", "꽃이", "꽃잎"]}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Start with clips 1–4. Which word means “petal,” and how does it sound with 이 after it? Check the transcripts. Pick another clip and explain one step in its pronunciation before opening its reading."},
        {
          type: "ear",
          rows: [
            ["꽃", "flower"],
            ["꽃이", "flower + subject"],
            ["꽃잎", "petal"],
            ["꽃잎이", "petal + subject"],
            ["읽어요", "read, polite"],
            ["국물", "broth"],
            ["한국말", "Korean speech"],
            ["연락", "contact"],
            ["같이", "together"],
            ["학교", "school"],
            ["좋다", "be good"],
            ["좋아요", "is good"],
            ["담요", "blanket"],
            ["음료", "beverage"],
            ["읽는", "reading, before a noun"],
            ["닫히다", "to close, passive"]
          ]
        },
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "꽃잎이 떨어졌어요.", "ask": "What fell?", "options": ["A leaf from a tree.", "A whole flower.", "A petal."], "answer": 2, "why": "Listen for [꼰니피]. The extra nasal helps distinguish 꽃잎이 (a petal) from 꽃이 [꼬치] (a flower)."},
            {"clip": "국물이 뜨거워요.", "ask": "What is the speaker warning you about?", "options": ["The soup is cold.", "The broth is hot.", "The rice is hot."], "answer": 1, "why": "[궁물] is 국물, the liquid part of soup. 뜨거워요 tells you it is hot."}
          ]
        },
        {"type": "frame", "line": "꽃 → 꽃이 → 꽃잎 → 꽃잎이", "prompt": "Predict each reading aloud. Explain one boundary, then check it against the guide."},
        {
          type: "task",
          followUp: "Use 꽃잎이 in a new sentence about a flower. Say the whole sentence, then explain which sound links to 이.",
          prompt: "Choose a phrase from a different lesson and use it in a Korean sentence of your own. Say it aloud, then write the target phrase, mark where its parts meet, and give its reading and rule group. Compare your method with the model and explain why 꽃이 and 꽃잎 sound different.",
          answer: "수업이 끝났어요. 수업 + 이 → 수업이 [수어비]. 꽃 + 이 → 꽃이 [꼬치]. 꽃 + 잎 → 꽃잎 [꼰닙].",
          meaning: "“Class has ended.” In 수업이 and 꽃이, the final consonant links to 이 (§13). In 꽃잎, ㄴ insertion adds a sound (§29); final neutralization and nasal assimilation replace sounds (§§9, 18).",
          criteria: ["Did you identify the boundary, preserve the spelling and justify the bracketed reading?", "Can you name the group for each sound change and explain which sound simply moves?"]
        },
        {"type": "bridge", "text": "Use the sound rules during your final outing. Listen for what changed, then repair the plan aloud.", "next": true}
      ]
    }
  ],
  words: [
    ["국물", "broth", "Core words", "국 + 물 · soup + water"],
    ["꽃", "flower", "Core words", "Native Korean"],
    ["잎", "leaf", "Core words", "Native Korean"],
    ["꽃잎", "petal", "Core words", "꽃 + 잎 · flower + leaf"],
    ["연음", "linking", "Core words", "連音 · linking sounds"],
    ["비음화", "nasal assimilation", "Core words", "鼻音化"],
    ["유음화", "liquid assimilation", "Core words", "流音化"],
    ["구개음화", "palatalization", "Core words", "口蓋音化"],
    ["한국말", "Korean speech", "In practice", "韓國 + 말"],
    ["연락", "contact", "In practice", "連絡"],
    ["같이", "together", "In practice", "같 + 이"],
    ["학교", "school", "In practice", "學校"],
    ["좋다", "be good", "In practice", "Compare 좋아요"],
    ["된소리되기", "tensification", "In practice", "된소리 + 되기"],
    ["첨가", "insertion", "In practice", "添加 · addition"],
    ["탈락", "deletion", "In practice", "脫落 · dropping out"],
    ["축약", "coalescence", "In practice", "縮約 · contraction"],
    ["교체", "substitution", "In practice", "交替 · replacement"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"audioBeforeAnswer": "none", "ask": "Choose the sound of 꽃 with the subject marker 이.", "options": ["[꼰닙]", "[꼳]", "[꼬치]"], "answer": 2, "why": "연음 (§13) moves the original ㅊ to the next syllable. Its position changes without substitution."},
        {"audioBeforeAnswer": "none", "ask": "What makes the first final consonant in 국물 sound like ㅇ?", "options": ["The following ㅁ", "The vowel ㅜ", "The final ㄹ"], "answer": 0, "why": "Before ㅁ, final ㄱ becomes ㅇ. This is 비음화 (§18), a type of 교체."},
        {"audioBeforeAnswer": "none", "ask": "Choose the reading of 읽는.", "options": ["[일근]", "[잉는]", "[일글]"], "answer": 1, "why": "First 자음군 단순화 removes ㄹ (탈락, §11). Then 비음화 changes the remaining ㄱ to ㅇ before ㄴ (교체, §18)."}
      ]
    },
    {
      name: "Context",
      items: [
        {"audioBeforeAnswer": "none", "ask": "Which example involves palatalization of ㅌ?", "options": ["같이", "꽃이", "국물"], "answer": 0, "why": "구개음화 (§17) is 교체. In 같이, ㅌ meets the suffix 이 and yields ㅊ. 꽃이 already contains ㅊ."},
        {
          "audioBeforeAnswer": "none", ask: "A classmate wrote 갈께요 after hearing a promise. Choose the spelling.",
          options: ["갈께요", "갈까요", "갈게요"],
          answer: 2,
          why: "Write 갈게요. The ending begins with ㄹ, and ㄱ becomes ㄲ in [갈께요]. This is 된소리되기 (교체, §27)."
        },
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Yes, the petals are pretty.", "How’s the broth?", "The broth is delicious."],
          answer: 0,
          why: "In this exchange, “네, 꽃잎이 예뻐요.” means “Yes, the petals are pretty.”",
          line: "네, 꽃잎이 예뻐요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Can you see that flower?” using 3 tiles. Start with 저.",
          tiles: ["보여요", "국물", "저", "꽃이"],
          order: [2, 3, 0],
          solution: "저 꽃이 보여요?",
          why: "저 points to a flower over there. With the subject marker 이, the final ㅊ of 꽃 starts the next spoken syllable."
        },
        {"ask": "Build “How’s the broth?” using 2 tiles. Keep the particle.", "tiles": ["국물", "국물이", "어때요"], "order": [1, 2], "solution": "국물이 어때요?", "why": "Keep 이 on 국물. ㄱ becomes ㅇ before ㅁ, then ㄹ links to 이. Listen for [궁무리]."},
        {"ask": "Build “The broth is delicious.” using 2 tiles. Keep the particle.", "tiles": ["맛있어요", "국물", "국물이"], "order": [2, 0], "solution": "국물이 맛있어요.", "why": "국물이 [궁무리] names what tastes good. The guide uses [마시써요], one of two standard readings of 맛있어요."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"audioBeforeAnswer": "none", "ask": "Which rule gives 연락 its two adjacent ㄹ sounds?", "options": ["비음화", "구개음화", "유음화"], "answer": 2, "why": "The ㄴ next to ㄹ becomes ㄹ, so 연락 sounds like [열락]. This is liquid assimilation (교체, §20). Compare 국물 [궁물], where the new sound is nasal."},
        {"audioBeforeAnswer": "none", "ask": "Which pair shows what happens to ㅎ in 좋다 and 좋아요, in that order?", "options": ["[조타] and [조아요]", "[조다] and [조하요]", "[조타] and [조하요]"], "answer": 0, "why": "Both readings follow §12. In 좋다, ㅎ and ㄷ combine into ㅌ (축약). In 좋아요, the ㅎ drops before a vowel (탈락)."},
        {
          "audioBeforeAnswer": "none", ask: "Which reading fits this sentence when spoken in one breath?",
          options: ["[바 머거요]", "[밤 머거요]", "[밤 멍어요]"],
          answer: 1,
          why: "The ㅂ of 밥 becomes ㅁ before the ㅁ of 먹 (§18). The ㄱ in 먹 then links to the vowel ending (§13). Keep 밥 먹어요 in writing.",
          line: "밥 먹어요."
        }
      ]
    }
  ],
  sources: [
    ["Academy of Korean Studies", "음운 (音韻) and 변동 (變動)", "https://encykorea.aks.ac.kr/Article/E0078746"],
    ["김종덕 · 한국어 발음교육론", "경음화 (硬音化) and 격음화 (激音化)", "https://dl.nanet.go.kr/detail/MONO1201773918"],
    ["국립국어원 온용어", "관형사형 어미 (冠形詞形語尾)", "https://kli.korean.go.kr/term/trgtWord/indexTrgtWord.do?trgtWordNo=2051241"],
    ["상명대학교 · 한국어 음운의 이해", "자음군 단순화 (子音群 單純化)", "https://contents.kocw.or.kr/document/lec/2012/Sangmyung/KimMiHyoung/06.pdf#page=28"],
    ["지학사 · 언어와 매체", "03 음운의 변동 · textbook categories and examples, pp. 18–20 (PDF)", "https://www.jihak.co.kr/upload/public/pdf-viewer/RF/331116.pdf#page=18"],
    ["2022 revised curriculum · 공통국어", "The four classroom categories of 음운 변동 (PDF)", "https://www.goe.go.kr/resource/old/BBSMSTR_000000030224/BBS_202503100916462092.pdf#page=54"],
    ["유현경 외 · 한국어 표준 문법", "Terminology index · 음운론, chapters 8–13 (National Assembly Library)", "https://dl.nanet.go.kr/SearchDetailView.do?cn=MONO12023000008103"],
    ["National Institute of Korean Language", "경음화 · articles 23–28 and commentary", "https://www.korean.go.kr/front/page/pageView.do?page_id=P000102"],
    ["National Institute of Korean Language", "Alternative analyses of 보아 → 봐", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=261&pageIndex=1&qna_seq=332241"],
    ["National Institute of Korean Language", "The y glide in 피어 and 되어 · article 22", "https://korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=329945"],
    ["National Institute of Korean Language", "The pronunciation of 져, 쪄, 쳐", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=326956"],
    ["National Institute of Korean Language", "사이시옷 · article 30", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=319192"],
    ["Korean Basic Dictionary", "닫히다 · contracted form 닫혀 [다처]", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=62364&lang=eng"],
    ["Korean Basic Dictionary", "국물 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord=국물&nation=eng"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["National Institute of Korean Language", "Linking and clusters", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&qna_seq=307869"],
    ["National Institute of Korean Language", "The compound 꽃잎", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=330937"],
    ["National Institute of Korean Language", "Alternative pronunciations of 맛있다", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=73&pageIndex=1&qna_seq=334266"],
    ["National Institute of Korean Language", "Linking and sound change", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=327068&searchCondition=&searchKeyword="],
    ["National Institute of Korean Language", "Liquid assimilation", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=261&pageIndex=1&qna_seq=318252"],
    ["National Institute of Korean Language", "Cluster reduction and nasal assimilation", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=57&pageIndex=1&qna_seq=332704"]
  ]
})

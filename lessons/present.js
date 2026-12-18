// 새미 · Unit 01
window.HARU_LESSONS.push({
  scene: [["cup", "커피", "coffee"], ["book", "책", "book"], ["pen", "쓰다", "write"]],
  id: "present",
  version: 1,
  wordPromptAnswer: "공부 (工夫) is a noun. Add 하다 (to do) to form 공부하다 (to study). You hear this verb as 공부해요 in the example.",
  number: "01",
  level: "Beginner",
  minutes: 25,
  title: "Everyday verbs",
  accent: "& polite endings",
  korean: "해요체와 기본 활용",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A morning at the desk",
      blocks: [
        {"type": "bridge", "text": "You can greet a classmate. When they ask about your morning, how will you turn 마시다 and 읽다 into a reply?"},
        {type: "text", text: "Listen to the morning conversation. What two things does B do? Find the verb at the end of each answer and repeat it with 요."},
        {"type": "exchange", register: {casual: [0, "아침에 뭐 해?"], level: "해요체", note: "A asks 뭐 해요? and B answers 마셔요. Questions and statements can both end in 요. Try giving your own morning routine in the same style."}, "rows": [["A", "아침에 뭐 해요?", "What do you do in the morning?"], ["B", "커피를 마셔요. 책도 읽어요.", "I drink coffee. I read books too."], ["A", "저도 책을 읽어요.", "I read books too."]]},
        {"type": "breakdown", "chunks": [["Time", 1], ["Question word", 1], ["Predicate", 1]], "line": "아침에 뭐 해요?", "parts": ["아침 + 에 · in the morning", "뭐 · what", "하 + 여요 → 해요 · do, politely"]},
        {"type": "tip", "title": "In conversation", "text": "Listen to 아침에 뭐 해요? and 책도 읽어요. Both end in 요. Answer the question with one thing you do in the morning. If you read too, try 저도 책을 읽어요."}
      ]
    },
    {
      label: "Pattern",
      title: "Choose the ending",
      blocks: [
        {"type": "patternPeek", "label": "Choosing a polite ending", "formula": "ㅏ·ㅗ → -아요　/　-어요　/　하다 → 해요", "note": "Find the last vowel of the stem. Try 앉아요 beside 먹어요, then learn 해요 as the form of 하다."},
        {"type": "text", "text": "Drop the dictionary ending 다. In 읽다, the stem is 읽. Look inside its last block for the vowel. With ㅏ or ㅗ, use 아요. With most other vowels, use 어요. Learn 하다 → 해요 as a unit."},
        {"type": "examples", "rows": [["앉아요.", "Sit down. / I sit."], ["먹어요.", "I eat."], ["책을 읽어요.", "I read a book."], ["공부해요.", "I study."]]},
        {"type": "repair", "ask": "Turn 마시다 into a polite reply about coffee.", "answer": "커피를 마셔요.", "why": "Remove 다 first. 시 and 어 combine to give 셔."}
      ]
    },
    {
      label: "In context",
      title: "When vowels meet",
      blocks: [
        {
          type: "text",
          text: "After a vowel the sounds can merge. 가 + 아요 gives 가요. 오 + 아요 gives 와요. In 읽어요, a consonant keeps the vowels apart. A final ㅡ often drops. Look back to choose 아 or 어. With no earlier vowel, use 어. Save 르 for Unit 04."
        },
        {"type": "examples", "rows": [["영화를 봐요.", "I watch a movie."], ["커피를 마셔요.", "I drink coffee."], ["써요.", "I write."]]},
        {"type": "examples", "rows": [["바빠요.", "I’m busy."], ["예뻐요.", "It’s pretty."]]},
        {"type": "tip", "title": "Describing a state", "text": "바빠요 is a complete answer meaning “I’m busy.” Try 예뻐요 (“It’s pretty”) the same way. Each Korean word describes a state on its own."},
        {"type": "note", "title": "Word origins", "text": "In Korean, 공부 (工夫) means study. In Japanese, the same characters often refer to finding a clever way to do something."},
        {"type": "soundFocus", "words": ["읽다", "읽어요"]},
        {"type": "contrast", "chinese": "In 我喝咖啡 the drink comes last. In 커피를 마셔요, name the drink before the action.", "japanese": "Japanese 飲みます and Korean 마셔요 can both address a new classmate politely. For the Korean ending, look at the stem vowel."}
      ]
    },
    {
      label: "Try it",
      title: "Polite endings",
      blocks: [
        {"type": "text", "text": "Pick the book. Use 읽 + 어요 to say “I read a book,” then reveal the sentence. Next try both coffee cues. Say the same words first as a statement and then as a question. What changes at the end?"},
        {
          type: "practice",
          kind: "present",
          rows: [
            ["Book · 읽다", "읽 + 어요 (vowel: ㅣ /i/)", "책을 읽어요.", "I read a book. The vowel in 읽 selects 어요."],
            ["Cup · 마시다", "마시 + 어요 (vowel: ㅣ /i/)", "커피를 마셔요.", "I drink coffee. 시 + 어 contracts to 셔."],
            ["Ask · 마시다", "마시 + 어요 · rising pitch", "커피를 마셔요?", "Do you drink coffee? Listen for the rise."],
            ["Notebook · 쓰다", "쓰 + 어요 (vowel: ㅡ)", "글을 써요.", "I write. There is no earlier vowel to inspect."],
            ["Busy · 바쁘다", "바쁘 + 아요 (vowel: ㅏ)", "오늘 바빠요.", "I’m busy today. The ㅏ in 바 decides the ending."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Listen to clips 1 and 2 before opening their transcripts. Both start with 읽. Which one lets you hear ㄱ at the start of the next syllable? Open the readings to check."},
        {"type": "ear", "rows": [["읽다", "read · dictionary"], ["읽어요", "read · polite"], ["저도", "me too"], ["아침에", "in the morning"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "아침에 물을 마셔요.", "ask": "What does the speaker do in the morning?", "options": ["Reads a book.", "Drinks water.", "Drinks coffee."], "answer": 1, "why": "물을 tells you what the speaker drinks. Listen again for 마셔요 at the end."},
            {"clip": "아침에 뭐 해요?", "ask": "What information should your reply give?", "options": ["Your name.", "What time it is.", "Something you do in the morning."], "answer": 2, "why": "아침에 sets the time. 뭐 해요 asks what you do."}
          ]
        },
        {"type": "frame", "line": "아침에 ___을/를 마셔요.", "prompt": "Name your own drink. Ask your partner the same thing, then add one other morning activity."},
        {
          type: "task",
          followUp: "Change one morning activity. Ask your question again using the new verb.",
          prompt: "Say three lines in Korean: two different things you do in the morning, then a question asking whether a friend does one of them too. If you are studying alone, ask the question aloud. Compare the last line with your first two.",
          answer: "아침에 커피를 마셔요. 책도 읽어요. 커피를 마셔요?",
          meaning: "I drink coffee and read books in the morning. Do you drink coffee?",
          criteria: ["Did both statements end politely and did the last line sound like a question?"]
        },
        {"type": "bridge", "text": "Keep your morning verbs. Next, use particles to show who does each action.", "next": true}
      ]
    }
  ],
  words: [
    ["아침", "morning", "Core words", "Native Korean"],
    ["책", "book", "Core words", "冊"],
    ["커피", "coffee", "Core words", "English loanword · coffee"],
    ["마시다", "drink", "Core words", "Native Korean"],
    ["읽다", "read", "Core words", "Native Korean"],
    ["쓰다", "write", "Core words", "Native Korean"],
    ["바쁘다", "be busy", "Core words", "Native Korean"],
    ["공부하다", "study", "Core words", "工夫 + 하다"],
    ["가다", "go", "In practice", "가요"],
    ["오다", "come", "In practice", "와요"],
    ["보다", "see", "In practice", "봐요"],
    ["예쁘다", "be pretty", "In practice", "예뻐요"],
    ["저도", "me too", "In practice", "저 + 도"],
    ["먹다", "eat", "In practice", "먹어요"],
    ["앉다", "sit", "In practice", "앉아요"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "What is the polite present of 쓰다?", "options": ["썼어요", "써요", "쓸 거예요"], "answer": 1, "why": "쓰 loses ㅡ. With no earlier vowel, choose 어요. 썼어요 is past and 쓸 거예요 is a plan."},
        {"ask": "Give the polite present of 오다.", "options": ["와요", "오요", "왔어요"], "answer": 0, "why": "오 + 아요 contracts to 와요."},
        {"ask": "Which is the present form of 공부하다?", "options": ["공부해요", "공부하요", "공부했어요"], "answer": 0, "why": "The 하다 part becomes 해요."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "A friend asks what you drink every morning. Answer with 마시다.",
          options: ["커피를 마셨어요.", "커피를 마셔요.", "커피를 마실 거예요."],
          answer: 1,
          why: "시 and 어 contract to 셔. The others point to the past and future."
        },
        {"ask": "Why does 바쁘다 give 바빠요?", "options": ["The last letter is ㅂ.", "An earlier ㅏ survives.", "All ㅡ stems take 아요."], "answer": 1, "why": "After dropping ㅡ, look back to 바."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["What do you do in the morning?", "I drink coffee. I read books too.", "I read books too."],
          answer: 2,
          why: "In this exchange, “저도 책을 읽어요.” means “I read books too.”",
          line: "저도 책을 읽어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “What do you do in the morning?” using 3 tiles. Start with 아침에.",
          tiles: ["해요", "아침", "아침에", "뭐"],
          order: [2, 3, 0],
          solution: "아침에 뭐 해요?",
          why: "아침에 places the action in the morning. Ask what with 뭐 before the polite verb 해요."
        },
        {
          ask: "Build “I read books too.” using 3 tiles. Start with 저도.",
          tiles: ["아침", "저도", "책을", "읽어요"],
          order: [1, 2, 3],
          solution: "저도 책을 읽어요.",
          why: "저도 adds the speaker to the people who read. 책을 marks what they read."
        },
        {"ask": "Build “I read a book.” using 2 tiles.", "tiles": ["읽어요", "아침", "책을"], "order": [2, 0], "solution": "책을 읽어요.", "why": "Keep 을 on 책, the object. 읽 takes 어요 because its vowel is ㅣ."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “coffee”?", "options": ["커피", "아침", "책"], "answer": 0, "why": "커피 means “coffee.” English loanword · coffee."},
        {"ask": "Which line expresses “I drink coffee.”?", "options": ["커피를 마셔요.", "앉아요.", "먹어요."], "answer": 0, "why": "커피를 마셔요. means “I drink coffee.” Pay attention to 마셔요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["read · polite", "read · dictionary", "me too"],
          answer: 1,
          why: "읽다 means “read · dictionary” here. Compare 읽어요 (“read · polite”).",
          line: "읽다"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "공부하다 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=23394"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Polite verbs and vowel changes", "https://korean.arts.ubc.ca/lesson-7-lesson-notes/7-1-verbs-the-polite-style-and-the-infinitive/"]
  ]
})

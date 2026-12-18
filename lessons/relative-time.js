// 새미 · Unit 20
window.HARU_LESSONS.push({
  scene: [["book", "소설", "novel"], ["clock", "지금", "now"], ["day", "다음", "next"]],
  id: "relative-time",
  version: 1,
  number: "20",
  level: "Beginner",
  minutes: 25,
  title: "Which book,",
  accent: "and when?",
  korean: "관형절의 시간 표현",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Three reading shelves",
      blocks: [
        {"type": "bridge", "text": "Three books sit on your shelf. Distinguish the one you finished, the one you’re reading and the one you’ll read next."},
        {type: "text", text: "Listen for when the speaker bought the Korean book and when they are reading it. What do they say about the next book?"},
        {
          type: "exchange", register: {casual: [0, "지금 읽는 책이 뭐야?"], level: "해요체", note: "In 지금 읽는 책이 뭐예요?, 읽는 describes the book. The polite ending belongs on the main question 뭐예요, even though 읽는 comes first."},
          rows: [
            ["A", "지금 읽는 책이 뭐예요?", "What book are you reading now?"],
            ["B", "어제 산 한국어 책이에요.", "It’s the Korean textbook I bought yesterday."],
            ["A", "다음에 읽을 책도 샀어요?", "Did you buy the book you’ll read next too?"],
            ["B", "아니요, 아직 안 샀어요.", "No, I haven’t bought it yet."]
          ]
        },
        {"type": "breakdown", "chunks": [["Description", 2], ["Subject", 1], ["Question word", 1]], "line": "지금 읽는 책이 뭐예요?", "parts": ["지금 · now", "읽 + 는 · reading", "책 + 이 · book, subject", "뭐 + 예요 · what is it"]},
        {"type": "tip", "title": "In conversation", "text": "In 다음에 읽을 책도 샀어요?, the reading is still ahead, but the question asks whether the purchase already happened. Say the line again and listen for 읽을 and 샀어요."}
      ]
    },
    {
      label: "Pattern",
      title: "Three versions of a book",
      blocks: [
        {"type": "patternPeek", "label": "Time inside a noun phrase", "formula": "읽은 책 · 읽는 책 · 읽을 책", "note": "Choose the modifier for the reading event. Choose the ending of the main verb separately for what happens to that book."},
        {
          type: "text",
          text: "Before a noun, use ㄴ or 은 for a completed action, 는 for an ongoing or repeated action, and ㄹ or 을 for an intended one. The time word can sit inside this description. Compare 영화 after 보다."
        },
        {
          type: "examples",
          rows: [
            ["어제 읽은 책.", "The book I read yesterday."],
            ["지금 읽는 책.", "The book I’m reading now."],
            ["내일 읽을 책.", "The book I’ll read tomorrow."],
            ["본 영화.", "A movie I saw."],
            ["보는 영화.", "A movie I’m watching."],
            ["볼 영화.", "A movie I’ll see."]
          ]
        },
        {"type": "repair", "ask": "Name a book you finished reading yesterday.", "answer": "어제 읽은 책이에요.", "why": "읽은 locates the reading before now. 지금 읽는 책 identifies the book in progress."}
      ]
    },
    {
      label: "In context",
      title: "Two clocks in one sentence",
      blocks: [
        {
          type: "text",
          text: "좋은 describes a quality. 읽은 signals a completed action. In a longer sentence, first find the noun that finishes the description. Its particle tells you what job that entire phrase has in the main sentence."
        },
        {"type": "examples", "rows": [["어제 산 책을 내일 읽을 거예요.", "Tomorrow I’ll read the book I bought yesterday."], ["제가 읽은 책을 돌려줬어요.", "I returned the book I had read."], ["좋은 책을 샀어요.", "I bought a good book."]]},
        {"type": "note", "title": "Word origins", "text": "한국어 (韓國語) combines 韓國 “Korea” with 語 “language.” Compare 영어 (英語), English."},
        {"type": "soundFocus", "words": ["읽는"]},
        {"type": "contrast", "chinese": "昨天买的书 keeps 书 at the end. Korean also ends the phrase with 책 and marks the earlier purchase on 산.", "japanese": "Compare 昨日買った本 with 어제 산 책. The time of buying can differ from the time of the sentence’s main action."}
      ]
    },
    {
      label: "Try it",
      title: "Two timelines",
      blocks: [
        {"type": "text", "text": "Choose the finished book and tomorrow’s recommendation. Say “Tomorrow I’ll recommend the book I read yesterday.” Change only the reading time, then only the recommendation time. Check which verb ending changes each time."},
        {"type": "practice", "kind": "relative-time", "rows": []}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Listen to clips 1–3. After each, add 책 aloud and decide whether the reading is finished, ongoing or still ahead. Open the transcripts to check the final syllable."},
        {"type": "ear", "rows": [["읽은", "completed"], ["읽는", "ongoing"], ["읽을", "intended"], ["읽을 책", "book to read"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "어제 산 책을 내일 읽을 거예요.", "ask": "Which event has already happened?", "options": ["Reading and buying the book.", "Reading the book.", "Buying the book."], "answer": 2, "why": "어제 산 describes the book that was bought yesterday. 내일 읽을 거예요 puts the reading tomorrow."},
            {"clip": "지금 읽는 책을 어제 추천했어요.", "ask": "When did the speaker recommend the book?", "options": ["Tomorrow.", "Yesterday.", "Right now."], "answer": 1, "why": "지금 goes with 읽는. The time attached to 추천했어요 is 어제."}
          ]
        },
        {"type": "frame", "line": "어제 산 책을 내일 ___.", "prompt": "Choose a past event to identify a book, then say what you will do with it tomorrow."},
        {
          type: "task",
          followUp: "Imagine recommending today something you will read tomorrow. Say the whole sentence and point out the time of each action.",
          prompt: "Choose a book or film. Describe it three ways: one you finished yesterday, one you are enjoying now, and one you plan to read or watch tomorrow. Then make a full sentence about buying it on one day and reading or watching it on another.",
          answer: "어제 읽은 책. 지금 읽는 책. 내일 읽을 책. 어제 산 책을 내일 읽을 거예요.",
          meaning: "The book I read yesterday, the one I’m reading now and the one I’ll read tomorrow. Tomorrow I’ll read the book I bought yesterday.",
          criteria: ["Did you identify the purchase time independently of the reading time?"]
        },
        {"type": "bridge", "text": "You can identify two choices precisely. Next, explain which one suits you better.", "next": true}
      ]
    }
  ],
  words: [
    ["사다", "buy", "Core words", "Native Korean"],
    ["읽다", "read", "Core words", "Native Korean"],
    ["빌리다", "borrow", "Core words", "Native Korean"],
    ["돌려주다", "return", "Core words", "Native Korean"],
    ["다음", "next", "Core words", "다음에 · next time"],
    ["아직", "still or yet", "Core words", "With a negative, “not yet”"],
    ["소설", "novel", "Core words", "小說"],
    ["한국어", "Korean language", "Core words", "韓國語"],
    ["어제", "yesterday", "In practice", "어제 산 책"],
    ["지금", "now", "In practice", "只今"],
    ["내일", "tomorrow", "In practice", "來日"],
    ["영화", "film", "In practice", "映畫"],
    ["보다", "watch", "In practice", "본, 보는, 볼"],
    ["책", "book", "In practice", "冊"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Form “the movie I saw yesterday.”", "options": ["제가 어제 볼 영화", "제가 내일 보는 영화", "제가 어제 본 영화"], "answer": 2, "why": "본 marks the completed act of watching."},
        {"ask": "Give the intended modifier of 읽다.", "options": ["읽은", "읽을", "읽는"], "answer": 1, "why": "을 follows this consonant stem for an intended action."},
        {"ask": "Which describes a quality?", "options": ["읽은 책", "산 책", "좋은 책"], "answer": 2, "why": "좋다 describes the book. The others describe completed actions."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "In 어제 산 책을 내일 읽을 거예요 what happened yesterday?", "options": ["The reading", "The return", "The purchase"], "answer": 2, "why": "산 ends the description of the book."},
        {"ask": "A book is on your desk mid-chapter. Pick a current description.", "options": ["어제 읽은 책", "지금 읽는 책", "내일 읽을 책"], "answer": 1, "why": "지금 and 는 place the reading in progress."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["No, I haven’t bought it yet.", "What book are you reading now?", "It’s the Korean textbook I bought yesterday."],
          answer: 0,
          why: "In this exchange, “아니요, 아직 안 샀어요.” means “No, I haven’t bought it yet.”",
          line: "아니요, 아직 안 샀어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Tomorrow I’ll read the book I bought yesterday.” using 6 tiles. Begin with 어제 산 책을 내일.",
          tiles: ["거예요", "사다", "어제", "산", "책을", "내일", "읽을"],
          order: [2, 3, 4, 5, 6, 0],
          solution: "어제 산 책을 내일 읽을 거예요.",
          why: "어제 산 modifies 책. 내일 belongs to the main action 읽을 거예요. Each time word has its own job."
        },
        {
          ask: "Build “What book are you reading now?” using 4 tiles. Begin with 지금 읽는.",
          tiles: ["사다", "지금", "읽는", "책이", "뭐예요"],
          order: [1, 2, 3, 4],
          solution: "지금 읽는 책이 뭐예요?",
          why: "읽는 describes the reading in progress. Attach 이 to 책 to ask what that book is."
        },
        {
          ask: "Build “It’s the Korean textbook I bought yesterday.” using 4 tiles. Begin with 어제 산.",
          tiles: ["책이에요", "사다", "어제", "산", "한국어"],
          order: [2, 3, 4, 0],
          solution: "어제 산 한국어 책이에요.",
          why: "어제 산 tells us which book. 한국어 identifies the subject of the book and 이에요 finishes the description."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “borrow”?", "options": ["사다", "빌리다", "읽다"], "answer": 1, "why": "빌리다 means “borrow.” Native Korean."},
        {"ask": "Which line expresses “I bought a good book.”?", "options": ["어제 읽은 책.", "좋은 책을 샀어요.", "지금 읽는 책."], "answer": 1, "why": "좋은 책을 샀어요. means “I bought a good book.” Pay attention to 샀어요."},
        {"ask": "Which meaning best matches this form?", "options": ["ongoing", "intended", "completed"], "answer": 2, "why": "읽은 means “completed” here. Compare 읽는 (“ongoing”).", "line": "읽은"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "한국어 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=26910"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["National Institute of Korean Language", "Why 읽는 sounds like 잉는", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=57&pageIndex=1&qna_seq=332704"]
  ]
})

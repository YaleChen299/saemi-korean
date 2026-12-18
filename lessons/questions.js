// 새미 · Unit 07
window.HARU_LESSONS.push({
  scene: [["book", "노트", "notebook"], ["pen", "연필", "pencil"], ["bag", "가방", "bag"]],
  id: "questions",
  version: 1,
  number: "07",
  level: "Beginner",
  minutes: 20,
  title: "Asking the",
  accent: "right question",
  korean: "의문사와 지시 표현",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "At the stationery shop",
      blocks: [
        {"type": "bridge", "text": "A notebook sits beside you and a bag sits across the shop. Point to each without moving either object."},
        {type: "text", text: "A notices something B bought. Listen for two different questions. Which answer names an object, and which names a place?"},
        {
          type: "exchange", register: {casual: [1, "내 노트야."], level: "해요체", note: "제 노트예요 uses the modest 제 for “my.” When the other speaker follows up with 어디에서 샀어요?, the question stays in the same everyday polite style."},
          rows: [["A", "이건 뭐예요?", "What’s this?"], ["B", "제 노트예요.", "It’s my notebook."], ["A", "어디에서 샀어요?", "Where did you buy it?"], ["B", "학교 앞 문구점에서 샀어요.", "I bought it at the stationery store in front of the school."]]
        },
        {"type": "breakdown", "chunks": [["Activity site", 1], ["Past predicate", 1]], "line": "어디에서 샀어요?", "parts": ["어디 + 에서 · at what place", "사 + 았어요 · bought"]},
        {"type": "tip", "title": "In conversation", "text": "In 어디에서 샀어요? the missing detail is the place. In the answer, 학교 앞 문구점에서 fills that spot. Try answering with another place and keep 에서 after it."}
      ]
    },
    {
      label: "Pattern",
      title: "Find the gap",
      blocks: [
        {"type": "patternPeek", "label": "Question forms you hear", "formula": "누구 + 가 → 누가 / 어디에서 → 어디서", "note": "Ask who bought something with 누가; ask where they bought it with 어디서. Keep the question word in the slot the answer would occupy."},
        {
          type: "text",
          text: "Keep the predicate and replace the missing information. Ask 언제 for time, 왜 for a reason, 어떻게 for method and 어디 for place. A subject 누구 + 가 contracts to 누가. The object 누구를 stays intact."
        },
        {"type": "examples", "rows": [["누가 왔어요?", "Who came?"], ["누구를 만났어요?", "Who did you meet?"], ["뭐 샀어요?", "What did you buy?"], ["언제 샀어요?", "When did you buy it?"], ["어떻게 가요?", "How do you get there?"]]},
        {"type": "repair", "ask": "Ask who bought the coffee. How do 누구 and 가 combine?", "answer": "누가 커피를 샀어요?", "why": "Use 누가 for the subject of this question."}
      ]
    },
    {
      label: "In context",
      title: "Point from your side",
      blocks: [
        {
          type: "text",
          text: "Use 이 by the speaker, 그 by the listener or for something already mentioned, and 저 far from both. Place these before a noun or combine them with 것. 이것은, 이것이 and 이것을 often become 이건, 이게 and 이걸. Ask 몇 with a counter and 얼마 for price."
        },
        {
          type: "examples",
          rows: [["이 책이요.", "This book, please."], ["이걸 주세요.", "I’ll take this one."], ["여기 있어요.", "It’s here."], ["거기 있어요.", "It’s there by you."], ["저기 있어요.", "It’s over there."], ["얼마예요?", "How much is it?"]]
        },
        {"type": "note", "title": "Word origins", "text": "문구점 ends with 店, a shop. 文具 refers to stationery. The same 店 appears in 서점 (書店), a bookstore."},
        {"type": "soundFocus", "words": ["학교"]},
        {"type": "contrast", "chinese": "那 can point near the listener or further away. Choose 그거 for the one by your partner and 저거 for the one away from both of you.", "japanese": "これ・それ・あれ give a starting point for 이거・그거・저거. Move the object and ask the question again."}
      ]
    },
    {
      label: "Try it",
      title: "Change seats",
      blocks: [
        {"type": "text", "text": "The tiger holds the notebook; the sparrow holds the pencil. Choose Tiger · notebook, point to the notebook and name it with 이, 그 or 저. Check, then switch to Sparrow · notebook. The object stays put. What changes when the other speaker names it?"},
        {
          type: "practice",
          kind: "questions",
          rows: [
            ["Tiger · notebook", "Tiger speaks", "이 노트예요.", "This notebook, next to me."],
            ["Sparrow · notebook", "The sparrow speaks", "그 노트예요.", "That notebook, next to you."],
            ["Tiger · pencil", "Tiger speaks", "그 연필이에요.", "That pencil, next to you."],
            ["Sparrow · pencil", "The sparrow speaks", "이 연필이에요.", "This pencil, next to me."],
            ["Either · bag", "Far from both", "저 가방이에요.", "That bag over there."],
            ["From memory", "The notebook you mentioned is out of sight.", "그 노트는 얼마예요?", "How much is that notebook? Prior mention is enough."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Listen to clips 1–3. Which form would complete “Who came?” and which would you use for the person you met? Check the transcripts for 누가 and 누구를. Clip 4 gives a place rather than a person."},
        {"type": "ear", "rows": [["누구", "who"], ["누가", "who as subject"], ["누구를", "whom"], ["학교 앞", "in front of school"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "어디에서 샀어요?", "ask": "Which reply answers the question?", "options": ["At a stationery shop.", "Yesterday afternoon.", "A notebook."], "answer": 0, "why": "어디에서 asks for the place where the purchase happened."},
            {"clip": "이 노트는 얼마예요?", "ask": "Which detail does the customer need?", "options": ["The owner of the notebook.", "The price of this notebook.", "The number of notebooks."], "answer": 1, "why": "이 노트 means this notebook. 얼마 asks for its price here."}
          ]
        },
        {"type": "frame", "line": "이건 뭐예요? 저건 누구 거예요?", "prompt": "Point to two real things at different distances and answer as your partner."},
        {
          type: "task",
          followUp: "Answer your own three questions as the shopper. Invent the item, shop and day.",
          prompt: "A friend went shopping. Ask three short questions in Korean: what did you buy, where did you buy it, and when? Use 샀어요 each time. Check whether changing the question word changes the information you ask for.",
          answer: "뭐 샀어요? 어디에서 샀어요? 언제 샀어요?",
          meaning: "What did you buy? Where did you buy it? When did you buy it?",
          criteria: ["Did you keep the purchase fixed while asking for three different facts?"]
        },
        {"type": "bridge", "text": "You can point to the item you want. Next, tell the shopkeeper how many.", "next": true}
      ]
    }
  ],
  words: [
    ["이것", "this thing", "Core words", "이 + 것"],
    ["그것", "that thing", "Core words", "그 + 것"],
    ["저것", "that thing over there", "Core words", "저 + 것"],
    ["어디", "where", "Core words", "Native Korean"],
    ["언제", "when", "Core words", "Native Korean"],
    ["노트", "notebook", "Core words", "English note · a notebook in Korean"],
    ["문구점", "stationery shop", "Core words", "文具店"],
    ["사다", "buy", "Core words", "Native Korean"],
    ["뭐", "what", "In practice", "Short for 무엇"],
    ["누구", "who", "In practice", "누가 as subject"],
    ["왜", "why", "In practice", "Ask for a reason"],
    ["어떻게", "how", "In practice", "어떻다 + 게"],
    ["얼마", "how much", "In practice", "Ask about price"],
    ["몇", "how many", "In practice", "Use with a counter"],
    ["연필", "pencil", "In practice", "鉛筆 · lead + writing brush"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Ask who came.", "options": ["누구를 왔어요?", "어디에 왔어요?", "누가 왔어요?"], "answer": 2, "why": "누구 + 가 contracts to 누가."},
        {"ask": "Expand 이걸 in 이걸 주세요.", "options": ["이것이", "이것은", "이것을"], "answer": 2, "why": "The requested item is an object."},
        {"ask": "Ask where the purchase happened. Complete __ 샀어요?", "options": ["어디에서", "언제", "누구를"], "answer": 0, "why": "에서 marks the site of an activity."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "The listener is holding a notebook. Which phrase points to it?", "options": ["그 노트", "이 노트", "저 노트"], "answer": 0, "why": "그 commonly points to something near the listener."},
        {"ask": "Your friend bought a bag. Which asks for its price?", "options": ["얼마예요?", "몇 명이에요?", "누구예요?"], "answer": 0, "why": "얼마 asks how much. 몇 명 asks how many people."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["What’s this?", "It’s my notebook.", "I bought it at the stationery store in front of the school."],
          answer: 2,
          why: "In this exchange, “학교 앞 문구점에서 샀어요.” means “I bought it at the stationery store in front of the school.”",
          line: "학교 앞 문구점에서 샀어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “I bought it at the stationery store in front of the school.” using 4 tiles. Begin with 학교 앞.",
          tiles: ["샀어요", "이것", "학교", "앞", "문구점에서"],
          order: [2, 3, 4, 0],
          solution: "학교 앞 문구점에서 샀어요.",
          why: "학교 앞 locates the shop. Attach 에서 to 문구점 because the purchase happened there."
        },
        {"ask": "Build “What’s this?” using 2 tiles.", "tiles": ["이것", "이건", "뭐예요"], "order": [1, 2], "solution": "이건 뭐예요?", "why": "이건 is short for 이것은. Ask what it is with 뭐예요."},
        {"ask": "Build “It’s my notebook.” using 2 tiles.", "tiles": ["노트예요", "이것", "제"], "order": [2, 0], "solution": "제 노트예요.", "why": "제 expresses possession. 노트 ends in a vowel, so it takes 예요."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “that thing over there”?", "options": ["저것", "이것", "그것"], "answer": 0, "why": "저것 means “that thing over there.” 저 + 것."},
        {"ask": "Which line expresses “It’s over there.”?", "options": ["누가 왔어요?", "저기 있어요.", "누구를 만났어요?"], "answer": 1, "why": "저기 있어요. means “It’s over there.” Pay attention to 있어요."},
        {"ask": "Which meaning best matches this form?", "options": ["who as subject", "who", "whom"], "answer": 1, "why": "누구 means “who” here. Compare 누가 (“who as subject”).", "line": "누구"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "문구점 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=55304"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

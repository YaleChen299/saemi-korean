// 새미 · Unit 12
window.HARU_LESSONS.push({
  scene: [["clock", "세 시", "three o’clock"], ["shop", "카페", "café"], ["cup", "두 잔", "two cups"]],
  id: "meeting",
  version: 1,
  number: "12",
  level: "Beginner",
  minutes: 28,
  title: "Meet",
  accent: "after class",
  korean: "수업 후의 약속",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A last-minute message",
      blocks: [
        {"type": "bridge", "text": "The café is closed. Your friend needs to know which details have changed and which still stand."},
        {type: "text", text: "Two classmates need a new place to meet. Before opening the translations, find the time they keep and the place they choose. Listen for 그럼 when one friend suggests a solution."},
        {
          type: "exchange", register: {casual: [0, "오늘 몇 시에 만나?"], level: "해요체", note: "The classmates suggest meeting with 만나요 and say goodbye with 이따 봐요. Both keep 요, so the revised plan sounds friendly and polite."},
          rows: [
            ["A", "오늘 몇 시에 만나요?", "What time are we meeting today?"],
            ["B", "세 시에 만나요. 카페가 닫혔어요.", "Let’s meet at three. The café is closed."],
            ["A", "그럼 도서관 앞에서 만나요.", "Then let’s meet in front of the library."],
            ["B", "좋아요. 이따 봐요.", "Sounds good. See you later."]
          ]
        },
        {"type": "breakdown", "chunks": [["Change of plan", 1], ["Meeting place", 2], ["Predicate", 1]], "line": "그럼 도서관 앞에서 만나요.", "parts": ["그럼 · in that case", "도서관 · library", "앞 + 에서 · out front, meeting site", "만나 + 요 · let’s meet"]},
        {"type": "tip", "title": "In conversation", "text": "The café is closed, so the classmates change the meeting place. Did they change the time too? Use 세 시에 and 도서관 앞에서 to confirm the whole plan aloud."}
      ]
    },
    {
      label: "Pattern",
      title: "Find the missing detail",
      blocks: [
        {"type": "patternPeek", "label": "Confirm the revised plan", "formula": "그럼 ___ 시에 ___ 앞에서 만나요. ___ 명이에요.", "note": "Repeat the meeting time, the meeting place and the number of people. A partner should be able to use your reply to place the order."},
        {
          type: "text",
          text: "Ask 누가 for the person doing the action. Ask 누구하고 for a companion. 하고 joins either noun shape. Use 이랑 after a consonant and 랑 after a vowel. Check the time and number of people separately."
        },
        {
          type: "examples",
          rows: [["누가 가요?", "Who’s going?"], ["누구하고 가요?", "Who are you going with?"], ["친구랑 가요.", "I’m going with a friend."], ["동생이랑 가요.", "I’m going with my younger sibling."], ["몇 명이에요?", "How many people are there?"]]
        },
        {"type": "repair", "ask": "You will see your friend tomorrow. How do you say goodbye?", "answer": "내일 봐요.", "why": "이따 봐요 points to later today. Use 내일 when the plan is for tomorrow."}
      ]
    },
    {
      label: "In context",
      title: "Read it back",
      blocks: [
        {
          type: "text",
          text: "Keep the time with 에. Mark the new destination with 에 on the way there and the meeting place with 에서. For a quick check, repeat the details with 요. Confirm the head count before ordering."
        },
        {
          type: "examples",
          rows: [["카페에 가요.", "I’m going to the café."], ["세 시에 도서관 앞에서요?", "At three in front of the library?"], ["같이 가요.", "Let’s go together."], ["가치가 있어요.", "It has value."], ["커피 두 잔 주세요.", "Two coffees, please."]]
        },
        {"type": "note", "title": "Word origins", "text": "그럼 is a shortened 그러면. The conditional 면 helps explain the meaning “if so” or “in that case.”"},
        {"type": "soundFocus", "words": ["같이"]},
        {"type": "contrast", "chinese": "待会儿见 is a good cue for 이따 봐요. To propose a new plan after hearing bad news, start with 그럼.", "japanese": "それなら helps convey the turn in 그럼 도서관 앞에서 만나요. Listen for the new location after 그럼."}
      ]
    },
    {
      label: "Try it",
      title: "Update three meeting details",
      blocks: [{"type": "text", "text": "You and a friend are meeting after class. Read the original plan, then open the new message. It changes just one thing. Select the final time, place and number of people, then confirm. If all three match, read the reply and order one coffee per person."}, {"type": "practice", "kind": "meeting", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Hear the words, then arrange a meeting",
      blocks: [
        {"type": "text", "text": "Play clips 1 and 2, then open both transcripts. They sound alike: 같이 means “together” and 가치 means “value.” Which fits “let’s go together”? Say 같이 가요. In clips 3 and 4, listen for the words for “closed” and “arrangement.”"},
        {"type": "ear", "rows": [["같이", "together"], ["가치", "value"], ["닫혔어요", "closed"], ["약속", "arrangement"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "네 시에 도서관 앞에서 만나요.", "ask": "Where and when should you meet?", "options": ["At four outside the café.", "At four outside the library.", "At three outside the library."], "answer": 1, "why": "네 시 gives the time; 도서관 앞 gives the place."},
            {"clip": "세 명이 갈 거예요. 커피 세 잔 주세요.", "ask": "What should the server prepare?", "options": ["Three coffees.", "Two coffees.", "Three waters."], "answer": 0, "why": "명 counts the people and 잔 counts the drinks. Listen for 커피 세 잔 in the order."}
          ]
        },
        {"type": "frame", "line": "그럼 ___ 시에 ___ 앞에서 만나요. ___ 명이에요.", "prompt": "Confirm the time, venue and headcount. Your partner should be able to order one drink per person."},
        {
          type: "task",
          followUp: "Try a new plan aloud: three people, four o’clock, outside the café. Confirm all three details, then order a coffee for each person.",
          prompt: "Start a new conversation. You and one friend planned to meet at three outside a café, but it is closed. Speak both parts in Korean or write four messages: ask about the time, explain the problem, suggest the library entrance, then agree. After you meet, order one coffee each at another shop. Compare your lines with the example below.",
          speakers: ["You", "Friend", "You", "Friend", "At the counter"],
          answer: "오늘 세 시에 만나요? 네, 그런데 카페가 닫혔어요. 그럼 도서관 앞에서 만나요. 좋아요. 커피 두 잔 주세요.",
          meaning: "You: Are we meeting at three today? Friend: Yes, but the café is closed. You: Then let’s meet in front of the library. Friend: Sounds good. At the other shop: Two coffees, please.",
          criteria: ["I kept the meeting time.", "I confirmed the new place.", "I ordered the correct quantity.", "I explained the change."]
        },
        {"type": "bridge", "text": "You agreed on a plan with a friend. Next, change how you speak when a professor enters the conversation.", "next": true}
      ]
    }
  ],
  words: [
    ["만나다", "meet", "Core words", "Native Korean"],
    ["같이", "together", "Core words", "같 + 이 · pronounced 가치"],
    ["이따", "later today", "Core words", "Native Korean"],
    ["동생", "younger sibling", "Core words", "同生 · younger sibling"],
    ["닫히다", "be closed", "Core words", "Native Korean"],
    ["카페", "café", "Core words", "Loanword · coffee shop"],
    ["그럼", "then", "Core words", "Short for 그러면"],
    ["약속", "arrangement", "Core words", "約束"],
    ["수업", "class", "In practice", "授業 · teaching"],
    ["앞", "front", "In practice", "앞에서"],
    ["친구", "friend", "In practice", "親舊"],
    ["가치", "value", "In practice", "價値 · sounds like 같이"],
    ["열리다", "be open", "In practice", "From 열다"],
    ["바꾸다", "change", "In practice", "바꿔요"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Ask who someone is going with.", "options": ["누구하고 가요?", "누가 가요?", "어디에 가요?"], "answer": 0, "why": "하고 asks about the companion here."},
        {"ask": "Choose the form for “with my younger sibling.”", "options": ["동생이랑", "동생랑", "동생을"], "answer": 0, "why": "생 ends with ㅇ. Use 이랑."},
        {"ask": "Mark a meeting site. Complete 도서관 앞__ 만나요.", "options": ["에", "에서", "로"], "answer": 1, "why": "Meeting is the activity at that location."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "Only the café has changed to the library entrance. Keep the three o’clock meeting.",
          options: ["네 시에 도서관 앞에서 만나요.", "세 시에 도서관 앞에서 만나요.", "세 시에 카페에서 만나요."],
          answer: 1,
          why: "Preserve 세 시 and update the place."
        },
        {"audioBeforeAnswer": "none", "ask": "Which spelling fits “Let’s go together”?", "options": ["같이 가요.", "가치 가요.", "같이 봐요."], "answer": 0, "why": "같이 means together. 가치 means value."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["What time are we meeting today?", "Sounds good. See you later.", "Let’s meet at three. The café is closed."],
          answer: 1,
          why: "In this exchange, “좋아요. 이따 봐요.” means “Sounds good. See you later.”",
          line: "좋아요. 이따 봐요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “What time are we meeting today?” using 4 tiles. Begin with 오늘 몇.",
          tiles: ["만나요", "만나다", "오늘", "몇", "시에"],
          order: [2, 3, 4, 0],
          solution: "오늘 몇 시에 만나요?",
          why: "오늘 sets the day. 몇 시에 asks for the meeting time."
        },
        {
          ask: "Build “Then let’s meet in front of the library.” using 4 tiles. Begin with 그럼 도서관.",
          tiles: ["만나다", "그럼", "도서관", "앞에서", "만나요"],
          order: [1, 2, 3, 4],
          solution: "그럼 도서관 앞에서 만나요.",
          why: "그럼 responds to a change. 앞 follows 도서관, and 에서 marks the meeting site."
        },
        {
          ask: "Build “At three in front of the library?” using 4 tiles. Begin with 세 시에.",
          tiles: ["앞에서요", "만나다", "세", "시에", "도서관"],
          order: [2, 3, 4, 0],
          solution: "세 시에 도서관 앞에서요?",
          why: "에 marks three o’clock. 에서 marks the meeting place. Adding 요 lets you confirm both details politely."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “later today”?", "options": ["만나다", "이따", "같이"], "answer": 1, "why": "이따 means “later today.” Native Korean."},
        {"ask": "Which line expresses “Two coffees, please.”?", "options": ["누가 가요?", "커피 두 잔 주세요.", "누구하고 가요?"], "answer": 1, "why": "커피 두 잔 주세요. means “Two coffees, please.” Pay attention to 주세요."},
        {"ask": "Which meaning best matches this form?", "options": ["together", "value", "closed"], "answer": 0, "why": "같이 means “together” here. Compare 가치 (“value”).", "line": "같이"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "닫히다 · contracted form 닫혀 [다처]", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=62364&lang=eng"],
    ["Korean Basic Dictionary", "닫히다 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=62364"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Companionship with 하고", "https://korean.arts.ubc.ca/lesson-6-lesson-notes/6-4-the-particle-%ED%95%98%EA%B3%A0-and-with/"]
  ]
})

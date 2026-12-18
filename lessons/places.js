// 새미 · Unit 10
window.HARU_LESSONS.push({
  scene: [["train", "역", "station"], ["book", "도서관", "library"], ["shop", "은행", "bank"]],
  id: "places",
  version: 1,
  number: "10",
  level: "Beginner",
  minutes: 23,
  title: "Places",
  accent: "& directions",
  korean: "위치와 이동",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A walk across campus",
      blocks: [
        {"type": "bridge", "text": "Knowing the station name gets you only halfway there. Say which side of it to meet on and how to get there."},
        {type: "text", text: "Someone is giving directions. Listen once for where they are now, then again for where they are going and how they will get there."},
        {
          type: "exchange", register: {casual: [2, "도서관에 어떻게 가?"], level: "해요체", note: "도서관에 어떻게 가요? is a polite way to ask for directions. The other person can answer briefly with 버스로 가요 and keep the same tone."},
          rows: [["A", "지금 어디에 있어요?", "Where are you now?"], ["B", "역 앞에 있어요.", "I’m in front of the station."], ["A", "도서관에 어떻게 가요?", "How do you get to the library?"], ["B", "버스로 가요.", "I go by bus."]]
        },
        {"type": "breakdown", "chunks": [["Location", 2], ["Predicate", 1]], "line": "역 앞에 있어요.", "parts": ["역 · station", "앞 + 에 · in front of", "있어요 · am located"]},
        {"type": "tip", "title": "In conversation", "text": "어디에 있어요? asks for a place, so the reply is 역 앞에 있어요. 어떻게 가요? asks how to get there. This time the reply gives the means of travel: 버스로 가요."}
      ]
    },
    {
      label: "Pattern",
      title: "Locate a landmark",
      blocks: [
        {"type": "patternPeek", "label": "Which location particle?", "formula": "역 앞에 있어요 / 역 앞에서 만나요", "note": "The landmark and position stay the same. The verb tells you whether this is a location or the site of an activity."},
        {
          type: "text",
          text: "Start with the landmark and follow it with 앞 (front), 뒤 (back), 옆 (side), 안 (inside), 위 (above) or 아래 (below). 에 marks both a destination with 가다 and a location with 있다. 에서 can locate an activity."
        },
        {"type": "examples", "rows": [["은행 옆에 있어요.", "It’s next to the bank."], ["학교에 가요.", "I go to school."], ["학교에 있어요.", "I’m at school."], ["학교에서 공부해요.", "I study at school."]]},
        {"type": "repair", "ask": "Say you travel by subway. Which form attaches after 철?", "answer": "지하철로 가요.", "why": "Use 로 after ㄹ. Compare 버스로 and 책으로."}
      ]
    },
    {
      label: "In context",
      title: "Trace a route",
      blocks: [
        {"type": "text", "text": "Use 에서 for a starting place and 까지 for the endpoint. To name a direction or means, use 으로 after most consonants. Use 로 after a vowel or ㄹ. Compare time intervals with 부터."},
        {
          type: "examples",
          rows: [["집에서 학교까지 걸어요.", "I walk from home to school."], ["역으로 가요.", "I head toward the station."], ["지하철로 가요.", "I take the subway."], ["집에 있어요.", "I’m at home."], ["집에서 공부해요.", "I study at home."]]
        },
        {"type": "note", "title": "Word origins", "text": "地下鐵 combines 地 “ground,” 下 “below” and 鐵 “iron.” The last element evokes the railway."},
        {"type": "soundFocus", "words": ["지하철로"]},
        {"type": "contrast", "chinese": "车站前面 and 역 앞 both put the landmark first. Add 에 or 에서 according to what happens there.", "japanese": "電車で gives you a useful cue for 지하철로. For walking, learn the whole expression 걸어서 가요."}
      ]
    },
    {
      label: "Try it",
      title: "Move around campus",
      blocks: [
        {"type": "text", "text": "Select the library. First say you are going there, then that you are there, then that you study there. Choose each situation and compare the Korean sentences. Which verb goes with 에서? Try the same three meanings at the café."},
        {"type": "practice", "kind": "places", "rows": []}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Compare clips 1 and 2. Which place phrase fits “I am at home” and which fits “I study at home”? Listen for 서, then open the transcripts. Repeat both phrases with their verbs: 있어요 and 공부해요."},
        {"type": "ear", "rows": [["집에", "at home"], ["집에서", "at home, doing something"], ["역으로", "toward the station"], ["옆에", "next to"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "역에서 도서관까지 버스로 가요.", "ask": "Which route are you taking?", "options": ["Walk from the station to the library.", "Take a bus from the station to the library.", "Take a bus from the library to the station."], "answer": 1, "why": "역에서 marks the start, 도서관까지 the endpoint, and 버스로 the transport."},
            {"clip": "도서관에서 공부해요.", "ask": "What is happening at the library?", "options": ["Meeting a friend.", "Buying a book.", "Studying."], "answer": 2, "why": "에서 marks the library as the site of the action 공부해요."}
          ]
        },
        {"type": "frame", "line": "___ 앞에서 만나요. ___로 가요.", "prompt": "Pick a landmark, a meeting spot and a way to get there. Give the directions without pointing."},
        {
          type: "task",
          followUp: "Choose another destination and a different activity. Give your new route and say what you do there.",
          prompt: "Tell a friend how to get from the station to the library by bus. Name the start, transport and destination in one sentence. In a second sentence, say what you do at the library. Check where you used 에서 in each sentence.",
          answer: "역에서 버스로 도서관에 가요. 도서관에서 책을 읽어요.",
          meaning: "I take a bus from the station to the library. I read there.",
          criteria: ["Can you point out the start, means, destination and activity site?"]
        },
        {"type": "bridge", "text": "You’ve found your way to the café. Next, place an order.", "next": true}
      ]
    }
  ],
  words: [
    ["역", "station", "Core words", "驛"],
    ["은행", "bank", "Core words", "銀行"],
    ["지하철", "subway", "Core words", "地下鐵"],
    ["버스", "bus", "Core words", "English loanword · bus"],
    ["앞", "front", "Core words", "Native Korean"],
    ["옆", "side", "Core words", "Native Korean"],
    ["뒤", "back", "Core words", "Native Korean"],
    ["건너편", "opposite side", "Core words", "건너 + 便 · the opposite side"],
    ["안", "inside", "In practice", "안에"],
    ["위", "above", "In practice", "위에"],
    ["아래", "below", "In practice", "아래에"],
    ["학교", "school", "In practice", "學校"],
    ["도서관", "library", "In practice", "圖書館 · books + building"],
    ["집", "home", "In practice", "집에서"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Mark the activity site in 도서관__ 책을 읽어요.", "options": ["에", "에서", "까지"], "answer": 1, "why": "Reading happens at the library."},
        {"ask": "Say “by subway.”", "options": ["지하철으로", "지하철로", "지하철에"], "answer": 1, "why": "Final ㄹ takes 로."},
        {"ask": "Complete 은행 옆__ 있어요.", "options": ["에서", "에", "을"], "answer": 1, "why": "Use 에 for a location with 있어요."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "What does 에서 mark in 집에서 출발해요?", "options": ["Where it ends", "Where the trip starts", "The means of travel"], "answer": 1, "why": "With 출발하다 the place is an origin."},
        {"ask": "Choose a trip from home to school.", "options": ["학교에서 집까지", "집에서 학교까지", "집하고 학교"], "answer": 1, "why": "에서 points to the start and 까지 to the endpoint."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Where are you now?", "I’m in front of the station.", "I go by bus."],
          answer: 2,
          why: "In this exchange, “버스로 가요.” means “I go by bus.”",
          line: "버스로 가요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Where are you now?” using 3 tiles. Start with 지금.",
          tiles: ["있어요", "역", "지금", "어디에"],
          order: [2, 3, 0],
          solution: "지금 어디에 있어요?",
          why: "지금 asks about now. 어디에 asks where someone is with 있어요."
        },
        {
          ask: "Build “I’m in front of the station.” using 3 tiles. Start with 역.",
          tiles: ["은행", "역", "앞에", "있어요"],
          order: [1, 2, 3],
          solution: "역 앞에 있어요.",
          why: "Place 앞 after 역 and add 에 for a location with 있어요."
        },
        {
          ask: "Build “How do you get to the library?” using 3 tiles. Start with 도서관에.",
          tiles: ["가요", "역", "도서관에", "어떻게"],
          order: [2, 3, 0],
          solution: "도서관에 어떻게 가요?",
          why: "도서관에 is the destination. 어떻게 asks how to get there."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “subway”?", "options": ["지하철", "역", "은행"], "answer": 0, "why": "지하철 means “subway.” 地下鐵."},
        {"ask": "Which line expresses “I study at home.”?", "options": ["은행 옆에 있어요.", "집에서 공부해요.", "학교에 가요."], "answer": 1, "why": "집에서 공부해요. means “I study at home.” Pay attention to 공부해요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["at home, doing something", "at home", "toward the station"],
          answer: 1,
          why: "집에 means “at home” here. Compare 집에서 (“at home, doing something”).",
          line: "집에"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "지하철 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord=지하철&nation=eng"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Existence and location", "https://korean.arts.ubc.ca/lesson-6-lesson-notes/6-1-existence-and-location-with-%EC%9E%88%EC%96%B4%EC%9A%94-and-%EC%97%86%EC%96%B4%EC%9A%94/"],
    ["Korean Language and Culture · UBC", "Transport and direction", "https://korean.arts.ubc.ca/lesson-8-lesson-notes/8-5-more-new-particles-instrumental-%EC%9C%BC%EB%A1%9C/"]
  ]
})

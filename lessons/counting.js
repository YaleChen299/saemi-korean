// 새미 · Unit 08
window.HARU_LESSONS.push({
  scene: [["cup", "커피", "coffee"], ["bun", "빵", "bread"], ["card", "가격", "price"]],
  id: "counting",
  version: 1,
  number: "08",
  level: "Beginner",
  minutes: 25,
  title: "Counting",
  accent: "& prices",
  korean: "수와 단위 명사",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "At the bakery till",
      blocks: [
        {"type": "bridge", "text": "Order a quantity, then read the price. Two cups and two thousand won use different words for two."},
        {type: "text", text: "Listen as a customer buys coffee. Find the price of one cup and the number ordered. Can you work out the bill before hearing the last line?"},
        {
          type: "exchange", register: {casual: [1, "이천 원이야."], level: "해요체", note: "At the counter, the customer uses 두 잔 주세요 to ask for two cups. The seller uses 사천 원이에요 to give the total. Both keep 요 even in a quick sale."},
          rows: [["Customer", "커피 한 잔에 얼마예요?", "How much is one cup of coffee?"], ["Barista", "이천 원이에요.", "It’s 2,000 won."], ["Customer", "두 잔 주세요.", "Two cups, please."], ["Barista", "모두 사천 원이에요.", "That’s 4,000 won altogether."]]
        },
        {"type": "breakdown", "chunks": [["Item", 1], ["Unit price", 2], ["Price question", 1]], "line": "커피 한 잔에 얼마예요?", "parts": ["커피 · coffee", "하나 → 한 · one before a counter", "잔 + 에 · per cup", "얼마 + 예요 · how much is it?"]},
        {"type": "tip", "title": "In conversation", "text": "The customer asks about 한 잔, then orders 두 잔. Keep 잔 for cups and change the number. How would you order three cups using 주세요?"}
      ]
    },
    {
      label: "Pattern",
      title: "Count real objects",
      blocks: [
        {"type": "patternPeek", "label": "Quantity or price?", "formula": "하나 → 한 잔 · 둘 → 두 잔 / 이천 원", "note": "Use a short native number with 잔. For a price, count by 천 and 만 and finish with 원."},
        {
          type: "text",
          text: "Say 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열. Before a counter the first four become 한, 두, 세, 네. Learn 스물, 서른, 마흔, 쉰, 예순, 일흔, 여든, 아흔 for 20 through 90. Exactly twenty becomes 스무 before a counter. Use 개 for items, 명 for people and 분 to show respect."
        },
        {"type": "examples", "rows": [["빵 한 개.", "One bun."], ["두 명.", "Two people."], ["세 분.", "Three people, respectfully."], ["커피 네 잔.", "Four cups of coffee."], ["책 스무 권.", "Twenty books."]]},
        {"type": "repair", "ask": "Order two coffees using the cup counter.", "answer": "커피 두 잔 주세요.", "why": "둘 becomes 두 before 잔. To name the price, switch to 이천 원."}
      ]
    },
    {
      label: "In context",
      title: "Read the bill",
      blocks: [
        {
          type: "text",
          text: "Use 일, 이, 삼, 사, 오, 육, 칠, 팔, 구 with 십 (10), 백 (100), 천 (1,000) and 만 (10,000) for prices. Start with the largest unit. Two cups at 2,000 won per cup cost 4,000 won. The count and the price follow different systems."
        },
        {"type": "examples", "rows": [["사천오백 원.", "4,500 won."], ["만 이천 원.", "12,000 won."], ["커피 두 잔 주세요.", "Two coffees, please."], ["모두 사천 원이에요.", "It’s 4,000 won altogether."]]},
        {"type": "note", "title": "Word origins", "text": "빵 entered Korean through Japanese パン, ultimately from Portuguese pão. The immediate source and the older source differ."},
        {"type": "soundFocus", "words": ["몇 시"]},
        {"type": "contrast", "chinese": "Compare 两杯咖啡 with 커피 두 잔. Say the item first in your Korean order.", "japanese": "コーヒー二杯 puts the item first too. Listen for 두 잔 when you place the Korean order."}
      ]
    },
    {
      label: "Try it",
      title: "Build a receipt",
      blocks: [
        {"type": "text", "text": "Order two coffees and one bun. Use 잔 for cups and 개 for buns. Read the receipt, say your order and total in Korean, then check. Change just one quantity and say the new total."},
        {"type": "practice", "kind": "counting", "rows": []}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Play each pair: 1 and 2, 3 and 4, then 5 and 6. In each pair, repeat the number alone and then with its counter. Open the transcript to check what 하나, 둘 and 셋 become before a counter."},
        {"type": "ear", "rows": [["하나", "one"], ["한 잔", "one cup"], ["둘", "two"], ["두 잔", "two cups"], ["셋", "three"], ["세 권", "three volumes"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "커피 두 잔하고 빵 한 개 주세요.", "ask": "Which order should you prepare?", "options": ["One coffee and two buns.", "Two coffees and one bun.", "Two coffees and two buns."], "answer": 1, "why": "Listen for 두 잔 after coffee and 한 개 after bread."},
            {"clip": "한 잔에 이천 원이에요.", "ask": "What does the price refer to?", "options": ["Two cups together cost 2,000 won.", "One cup costs 1,000 won.", "One cup costs 2,000 won."], "answer": 2, "why": "한 잔에 means per cup; 이천 원 is two thousand won."}
          ]
        },
        {"type": "frame", "line": "___ 두 잔하고 ___ 한 개 주세요.", "prompt": "Make a small receipt. Order the items aloud, then tell your partner the total in won."},
        {
          type: "task",
          followUp: "Change one quantity. Order again and say the new total without looking at the receipt.",
          prompt: "Take both roles at the bakery. As the customer, order coffee and bread and say how many of each. As the cashier, give the price per cup and per bun, then the total. Check your counters and the numbers you used for won.",
          answer: "커피 두 잔하고 빵 한 개 주세요. 커피는 한 잔에 이천 원이에요. 빵은 한 개에 천 원이에요. 모두 오천 원이에요.",
          meaning: "Two coffees and one bun, please. Coffee is 2,000 won per cup and bread is 1,000 won each. The total is 5,000 won.",
          criteria: ["Did you count items with native Korean forms and switch systems for the prices?"]
        },
        {"type": "bridge", "text": "Keep both number systems handy. Next, use them to read the same clock.", "next": true}
      ]
    }
  ],
  words: [
    ["개", "item counter", "Core words", "個 · item counter"],
    ["명", "person counter", "Core words", "名"],
    ["잔", "cup", "Core words", "盞"],
    ["권", "volume", "Core words", "卷"],
    ["원", "won", "Core words", "Korean currency · prices use Sino-Korean numbers"],
    ["얼마", "how much", "Core words", "Native Korean"],
    ["모두", "altogether", "Core words", "Native Korean"],
    ["빵", "bread", "Core words", "Through Japanese パン, originally Portuguese pão"],
    ["분", "person, respectful", "In practice", "두 분"],
    ["하나", "one", "In practice", "한 before a counter"],
    ["둘", "two", "In practice", "두 before a counter"],
    ["셋", "three", "In practice", "세 before a counter"],
    ["넷", "four", "In practice", "네 before a counter"],
    ["스물", "twenty", "In practice", "스무 before a counter"],
    ["천", "thousand", "In practice", "千"],
    ["만", "ten thousand", "In practice", "萬"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Order three books. Complete 책 __ 권.", "options": ["셋", "세", "삼"], "answer": 1, "why": "셋 becomes 세 before 권."},
        {"ask": "Count exactly twenty items.", "options": ["스물 개", "스무 개", "이십 명"], "answer": 1, "why": "스물 shortens to 스무 here."},
        {"audioBeforeAnswer": "none", "ask": "Read 12,000 won.", "options": ["천이백 원", "만 이천 원", "이만 천 원"], "answer": 1, "why": "One unit of 만 and two of 천 make 12,000."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Two cups at 2,000 won each. Give the total.", "options": ["사천 원", "두 잔", "이천 원"], "answer": 0, "why": "Two times two thousand gives four thousand."},
        {"ask": "Which phrase counts two people respectfully?", "options": ["두 분", "이 분", "둘 잔"], "answer": 0, "why": "Native 두 with 분 counts people. Minutes use 이."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["That’s 4,000 won altogether.", "How much is one cup of coffee?", "It’s 2,000 won."],
          answer: 0,
          why: "In this exchange, “모두 사천 원이에요.” means “That’s 4,000 won altogether.”",
          line: "모두 사천 원이에요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “How much is one cup of coffee?” using 4 tiles. Begin with 커피 한.",
          tiles: ["얼마예요", "개", "커피", "한", "잔에"],
          order: [2, 3, 4, 0],
          solution: "커피 한 잔에 얼마예요?",
          why: "한 is the counting form of 하나. 잔에 gives the price per cup and 얼마예요 asks how much."
        },
        {
          ask: "Build “Two coffees, please.” using 4 tiles. Begin with 커피 두.",
          tiles: ["개", "커피", "두", "잔", "주세요"],
          order: [1, 2, 3, 4],
          solution: "커피 두 잔 주세요.",
          why: "Use 두 before the drink counter 잔. The polite request 주세요 comes last."
        },
        {"ask": "Build “Two cups, please.” using 3 tiles. Start with 두.", "tiles": ["주세요", "개", "두", "잔"], "order": [2, 3, 0], "solution": "두 잔 주세요.", "why": "A drink is understood. Use 두 잔 for two cups and add 주세요 to order them."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “cup”?", "options": ["개", "잔", "명"], "answer": 1, "why": "잔 means “cup.” 盞."},
        {"ask": "Which line expresses “12,000 won.”?", "options": ["만 이천 원.", "빵 한 개.", "두 명."], "answer": 0, "why": "만 이천 원. means “12,000 won.” Pay attention to 원."},
        {"ask": "Which meaning best matches this form?", "options": ["one cup", "two", "one"], "answer": 2, "why": "하나 means “one” here. Compare 한 잔 (“one cup”).", "line": "하나"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "권 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=62537"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

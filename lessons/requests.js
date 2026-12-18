// 새미 · Unit 11
window.HARU_LESSONS.push({
  scene: [["roll", "김밥", "gimbap"], ["cup", "물", "water"], ["bag", "포장", "takeaway"]],
  id: "requests",
  version: 1,
  number: "11",
  level: "Beginner",
  minutes: 22,
  title: "Ordering",
  accent: "at a café",
  korean: "주문과 부탁",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "At the takeaway counter",
      blocks: [
        {"type": "bridge", "text": "At a café you may want a thing or you may need the server to do something. Listen for what comes before 주세요."},
        {type: "text", text: "At this counter, the customer asks for the menu, orders food, and asks for takeaway. Find the Korean request for each step. Which two ask the server to do something?"},
        {
          type: "exchange", register: {casual: [1, "응, 여기 있어."], level: "해요체", note: "저기요 gets the server’s attention. 메뉴 좀 보여 주세요 asks them to do something, and 좀 softens the request. Try the same ending when asking for takeaway."},
          rows: [["Customer", "저기요, 메뉴 좀 보여 주세요.", "Excuse me, could I see the menu?"], ["Barista", "네, 여기 있어요.", "Sure, here you are."], ["Customer", "김밥 두 줄 주세요. 포장해 주세요.", "Two rolls of gimbap, please. Please pack them to go."]]
        },
        {"type": "breakdown", "chunks": [["Item", 1], ["Quantity", 2], ["Request", 1]], "line": "김밥 두 줄 주세요.", "parts": ["김밥 · rice rolls", "두 · two", "줄 · roll counter", "주 + 세요 · please give me"]},
        {"type": "tip", "title": "In conversation", "text": "김밥 두 줄 주세요 tells the barista what to serve. 포장해 주세요 adds how you want it: to go. Try placing the order in those two short sentences."}
      ]
    },
    {
      label: "Pattern",
      title: "Ask for a thing or an action",
      blocks: [
        {"type": "patternPeek", "label": "Request an item or an action", "formula": "물 주세요 / 보여 주세요", "note": "물 names the item you want. In 보여 주세요, 보여 names the action you want the other person to carry out."},
        {"type": "text", "text": "Place an item or quantity before 주세요. For a favor, combine the action stem with 아 or 어, then add 주세요. 하다 becomes 해. 메뉴 주세요 asks for the menu itself. 보여 주세요 asks someone to show it."},
        {
          type: "examples",
          rows: [["물 주세요.", "Water, please."], ["물 한 잔 주세요.", "One glass of water, please."], ["열어 주세요.", "Please open it."], ["메뉴를 보여 주세요.", "Please show me the menu."], ["설명해 주세요.", "Please explain it."]]
        },
        {"type": "repair", "ask": "Ask the server to show you the menu.", "answer": "메뉴 좀 보여 주세요.", "why": "메뉴 주세요 asks for the menu. 보여 주세요 names the action you want."}
      ]
    },
    {
      label: "In context",
      title: "Who receives it?",
      blocks: [
        {"type": "text", "text": "A recipient can take 한테 or 에게. Compare a destination marked with 에. Start a request with 저기요 to catch someone’s attention. Use 좀 to soften the request and close with 감사합니다."},
        {"type": "examples", "rows": [["친구한테 사진을 보내요.", "I send a photo to a friend."], ["친구에게 보내요.", "I send it to a friend."], ["학교에 가요.", "I go to school."], ["포장해 주세요.", "Please pack it to go."]]},
        {"type": "note", "title": "Word origins", "text": "김 is a sheet of seaweed and 밥 is cooked rice. Together 김밥 names the dish. 줄 counts the long rolls."},
        {"type": "soundFocus", "words": ["김밥"], "note": "For 김밥, both [김밥] and [김빱] are standard. Listen for the second syllable."},
        {"type": "contrast", "chinese": "In 给我看一下菜单, 一下 softens the request. Try 좀 in 메뉴 좀 보여 주세요.", "japanese": "Compare 水をください and 見せてください with 물 주세요 and 보여 주세요. The second request needs a verb."}
      ]
    },
    {
      label: "Try it",
      title: "Two turns at the counter",
      blocks: [{"type": "text", "text": "Try ordering two rolls of gimbap to go. Choose the item, quantity and follow-up request. Say both Korean lines, then compare with the order shown. Switch the item to water and notice which counter changes."}, {"type": "practice", "kind": "requests", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Compare clips 1 and 2. Both ask for water. Which one adds 좀 to soften the request, and where does it go? Check the transcript, then use clip 3 to finish the exchange politely."},
        {"type": "ear", "rows": [["물 주세요", "water, please"], ["물 좀 주세요", "could I have water?"], ["감사합니다", "thank you"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "김밥 두 줄 포장해 주세요.", "ask": "What should the server do?", "options": ["Pack two rolls of gimbap to go.", "Serve two rolls to eat here.", "Pack one roll to go."], "answer": 0, "why": "두 줄 gives the quantity. 포장해 주세요 asks for takeaway."},
            {"clip": "메뉴 좀 보여 주세요.", "ask": "What would you hand the customer?", "options": ["The bill.", "The menu.", "A takeaway bag."], "answer": 1, "why": "메뉴 names the menu. 보여 주세요 asks the server to show it."}
          ]
        },
        {"type": "frame", "line": "___ 한 잔 주세요. ___해 주세요.", "prompt": "Order a drink, then ask the server to do one more thing for you."},
        {
          type: "task",
          followUp: "Change the drink and its quantity. Give the whole order again as if the server had just arrived.",
          prompt: "Now order a snack and a drink together without using the selectors. Say how many rolls and cups you want, ask to take them away, and thank the server. Check your use of 줄 and 잔 against the example.",
          answer: "김밥 두 줄하고 물 한 잔 주세요. 포장해 주세요. 감사합니다.",
          meaning: "Please give me two rolls of gimbap and a glass of water. To go, please. Thank you.",
          criteria: ["Did you choose different counters for the food and drink and end politely?"]
        },
        {"type": "bridge", "text": "You can order for yourself. Next, confirm the meeting details and order for everyone.", "next": true}
      ]
    }
  ],
  words: [
    ["메뉴", "menu", "Core words", "Loanword · list of dishes"],
    ["물", "water", "Core words", "Native Korean"],
    ["김밥", "seaweed rice roll", "Core words", "김 + 밥"],
    ["줄", "counter for rolls or lines", "Core words", "Native Korean · long items"],
    ["포장", "packing", "Core words", "包裝"],
    ["보여 주다", "show", "Core words", "보이다 + 주다"],
    ["좀", "a little", "Core words", "Short for 조금 · softens a request"],
    ["설명", "explanation", "Core words", "說明"],
    ["저기요", "excuse me", "In practice", "Attract attention"],
    ["잔", "cup", "In practice", "盞 · cup counter"],
    ["주세요", "please give", "In practice", "주다 + 세요"],
    ["친구", "friend", "In practice", "親舊 · close + longstanding"],
    ["보내다", "send", "In practice", "보내요"],
    ["감사합니다", "thank you", "In practice", "感謝 + 합니다"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Ask for one glass of water.", "options": ["물 하나 잔 주세요.", "물 한 줄 주세요.", "물 한 잔 주세요."], "answer": 2, "why": "한 before 잔 counts a drink."},
        {"ask": "Ask the server explicitly to show a menu.", "options": ["메뉴를 보여 주세요.", "메뉴 주세요.", "메뉴를 포장해 주세요."], "answer": 0, "why": "보여 주세요 requests the action of showing."},
        {"ask": "Mark a friend as recipient in 친구__ 사진을 보내요.", "options": ["에서", "한테", "까지"], "answer": 1, "why": "한테 marks a personal recipient."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "What does 좀 usually do in 메뉴 좀 보여 주세요?", "options": ["Orders less food", "Softens the request", "Asks for two copies"], "answer": 1, "why": "The speaker is being courteous."},
        {"ask": "You want takeaway. Which request fits?", "options": ["포장해 주세요.", "설명해 주세요.", "열어 주세요."], "answer": 0, "why": "포장 means packing or wrapping."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Two rolls of gimbap, please. Please pack them to go.", "Excuse me, could I see the menu?", "Sure, here you are."],
          answer: 0,
          why: "In this exchange, “김밥 두 줄 주세요. 포장해 주세요.” means “Two rolls of gimbap, please. Please pack them to go.”",
          line: "김밥 두 줄 주세요. 포장해 주세요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “One glass of water, please.” using 4 tiles. Begin with 물 한.",
          tiles: ["주세요", "메뉴", "물", "한", "잔"],
          order: [2, 3, 4, 0],
          solution: "물 한 잔 주세요.",
          why: "물 is the item. 한 잔 specifies one glass. 주세요 makes a polite request."
        },
        {
          ask: "Build “Please show me the menu.” using 3 tiles. Start with 메뉴를. Keep the particle.",
          tiles: ["메뉴", "메뉴를", "보여", "주세요"],
          order: [1, 2, 3],
          solution: "메뉴를 보여 주세요.",
          why: "Keep 를 on 메뉴. 보여 주세요 asks someone to show it to you."
        },
        {
          ask: "Build “I send a photo to a friend.” using 3 tiles. Start with 친구한테.",
          tiles: ["보내요", "메뉴", "친구한테", "사진을"],
          order: [2, 3, 0],
          solution: "친구한테 사진을 보내요.",
          why: "친구한테 identifies the recipient. 사진을 marks the photo as the thing you send."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “seaweed rice roll”?", "options": ["김밥", "메뉴", "물"], "answer": 0, "why": "김밥 means “seaweed rice roll.” 김 + 밥."},
        {"ask": "Which line expresses “Please pack it to go.”?", "options": ["물 주세요.", "포장해 주세요.", "물 한 잔 주세요."], "answer": 1, "why": "포장해 주세요. means “Please pack it to go.” Pay attention to 주세요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["please show me", "thank you", "water, please"],
          answer: 2,
          why: "물 주세요 means “water, please” here. Compare 물 좀 주세요 (“could I have water?”).",
          line: "물 주세요"
        }
      ]
    }
  ],
  sources: [
    ["National Institute of Korean Language", "Two accepted readings of 김밥", "https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=8830"],
    ["Korean Basic Dictionary", "김밥 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=58106"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

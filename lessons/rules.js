// 새미 · Unit 17
window.HARU_LESSONS.push({
  scene: [["camera", "사진", "photo"], ["ticket", "표", "ticket"], ["bag", "가방", "bag"]],
  id: "rules",
  version: 1,
  number: "17",
  level: "Beginner",
  minutes: 26,
  title: "Permission",
  accent: "& rules",
  korean: "조건, 허락, 의무",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A gallery signboard",
      blocks: [
        {"type": "bridge", "text": "A gallery allows some things, requires others and leaves a few up to you. A misplaced 안 changes the sign."},
        {type: "text", text: "At the gallery, what can you do with a camera? What can you decide for yourself about your bag? Listen to the answers before checking the text."},
        {
          type: "exchange", register: {casual: [0, "여기서 사진을 찍어도 돼?"], level: "해요체", note: "The visitor asks 찍어도 돼요? for permission. The reply 쓰면 안 돼요 states a firm rule while still speaking politely to the visitor."},
          rows: [
            ["Visitor", "여기서 사진을 찍어도 돼요?", "May I take photos here?"],
            ["Gallery attendant", "네, 플래시는 쓰면 안 돼요.", "Yes, but you can’t use flash."],
            ["Visitor", "가방을 맡겨야 해요?", "Do I have to check my bag?"],
            ["Gallery attendant", "아니요, 안 맡겨도 돼요.", "No, you don’t have to."]
          ]
        },
        {"type": "breakdown", "chunks": [["Object", 1], ["Requirement", 2]], "line": "가방을 맡겨야 해요?", "parts": ["가방 + 을 · bag, object", "맡기 + 어야 · must check", "해요 · completes the obligation"]},
        {"type": "tip", "title": "In conversation", "text": "The visitor asks 가방을 맡겨야 해요? Listen to 안 맡겨도 돼요. Can the visitor keep the bag? Compare that with the rule for flash: 플래시는 쓰면 안 돼요."}
      ]
    },
    {
      label: "Pattern",
      title: "Start with “if”",
      blocks: [
        {"type": "patternPeek", "label": "Read a rule aloud", "formula": "찍어도 돼요 / 찍으면 안 돼요 / 맡겨야 해요", "note": "Find the action before deciding whether the visitor may do it, must avoid it or has to do it."},
        {"type": "text", "text": "Add 면 after a vowel or ㄹ and 으면 after most consonants. 듣다 changes to 들으면. The condition comes first. To ask permission, use 아도 or 어도 plus 돼요 with a questioning tone."},
        {
          type: "examples",
          rows: [
            ["가면 만나요.", "If I go, I meet them."],
            ["먹으면 좋아요.", "It’s good if you eat it."],
            ["서울에 살면 편해요.", "It’s convenient if you live in Seoul."],
            ["들으면 알아요.", "You’ll know if you listen."],
            ["들어가도 돼요?", "May I go in?"]
          ]
        },
        {"type": "repair", "ask": "Tell a visitor that checking their bag is optional.", "answer": "가방을 안 맡겨도 돼요.", "why": "You are giving permission to skip the action. 맡기면 안 돼요 would forbid checking the bag."}
      ]
    },
    {
      label: "In context",
      title: "Where does 안 go?",
      blocks: [
        {
          type: "text",
          text: "Use 아야 or 어야 해요 to require something. A condition followed by 안 돼요 prohibits it. Placing 안 before the action in 안 해도 돼요 gives permission to skip it. 지 마세요 is a direct request to stop or refrain."
        },
        {
          type: "examples",
          rows: [
            ["사진을 찍어도 돼요.", "Photos are allowed."],
            ["가방을 맡겨야 해요.", "You must check your bag."],
            ["플래시를 쓰면 안 돼요.", "Flash is prohibited."],
            ["안 맡겨도 돼요.", "You don’t have to check it."],
            ["찍지 마세요.", "Please don’t take pictures."]
          ]
        },
        {"type": "note", "title": "Word origins", "text": "사진 (寫眞) combines 寫 “depict” with 眞 “truth.” The verb 찍다 turns the noun into the action of taking a picture."},
        {"type": "soundFocus", "words": ["찍어도"]},
        {"type": "contrast", "chinese": "Compare 可以不寄存 with 不可以寄存. In Korean, listen for whether 안 comes before 맡겨도 or after 맡기면.", "japanese": "しなくてもいい gives permission to skip something. してはいけない forbids it. Pair each meaning with its own Korean sign."}
      ]
    },
    {
      label: "Try it",
      title: "Design a sign",
      blocks: [{"type": "text", "text": "Choose bag check. Leave both answers at Yes and tell a visitor whether they need to leave their bag. Then set “May they skip it?” to No and say the new rule. For flash, allow skipping first, then forbid using it."}, {"type": "practice", "kind": "rules", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "허락 means permission. Listen to clips 2 and 3. Which speaker gives you permission to skip an action, and which forbids the action? Check whether 안 comes before the action or after 하면, then repeat both without looking."},
        {"type": "ear", "rows": [["해도 돼요", "you may"], ["안 해도 돼요", "you don’t have to"], ["하면 안 돼요", "you mustn’t"], ["맡기다", "check a bag"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "사진은 찍어도 돼요. 플래시는 쓰면 안 돼요.", "ask": "Which action follows both rules?", "options": ["Take a photo with flash.", "Use flash if you ask first.", "Take a photo with the flash off."], "answer": 2, "why": "찍어도 돼요 allows photos; 쓰면 안 돼요 forbids flash."},
            {"clip": "가방은 안 맡겨도 돼요. 표는 보여 줘야 해요.", "ask": "Which thing is required at the entrance?", "options": ["Leave your bag.", "Show your ticket.", "Both actions."], "answer": 1, "why": "안 맡겨도 돼요 makes bag check optional. 보여 줘야 해요 makes showing the ticket compulsory."}
          ]
        },
        {"type": "frame", "line": "___아/어도 돼요. ___면 안 돼요.", "prompt": "Write two gallery signs. Have a visitor ask about an optional action and answer aloud."},
        {
          type: "task",
          followUp: "Your gallery now requires bag check but allows photos. Explain both rules to a visitor who remembers the old policy.",
          prompt: "Be the guide at your own gallery. In Korean, tell a visitor one thing they may do, one they must not do and one they must do. They ask if they have to leave their bag: tell them it is optional.",
          answer: "사진을 찍어도 돼요. 플래시를 쓰면 안 돼요. 표를 보여 줘야 해요. 가방은 안 맡겨도 돼요.",
          meaning: "Photos are allowed. Flash is prohibited. Tickets must be shown. Checking your bag is optional.",
          criteria: ["Did you distinguish permission, prohibition, obligation and permission to skip?"]
        },
        {"type": "bridge", "text": "You can explain the venue’s rules. Next, tell everyone when the venue or time changes.", "next": true}
      ]
    }
  ],
  words: [
    ["사진", "photo", "Core words", "寫眞"],
    ["찍다", "take a photo", "Core words", "Native Korean"],
    ["플래시", "flash", "Core words", "English loanword · flash"],
    ["맡기다", "entrust", "Core words", "Native Korean"],
    ["들어가다", "enter", "Core words", "Native Korean"],
    ["허락", "permission", "Core words", "許諾"],
    ["의무", "obligation", "Core words", "義務"],
    ["규칙", "rule", "Core words", "規則"],
    ["되다", "be allowed here", "In practice", "되어요 contracts to 돼요"],
    ["가방", "bag", "In practice", "From Japanese かばん"],
    ["표", "ticket", "In practice", "票"],
    ["쓰다", "use", "In practice", "쓰면"],
    ["듣다", "listen", "In practice", "들으면"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "A task is optional. What can you say?", "options": ["안 해도 돼요.", "하면 안 돼요.", "해야 해요."], "answer": 0, "why": "Permission to skip means the task is optional."},
        {"ask": "Forbid flash.", "options": ["플래시를 안 써도 돼요.", "플래시를 써야 해요.", "플래시를 쓰면 안 돼요."], "answer": 2, "why": "After the condition, 안 돼요 rules out the action."},
        {"ask": "Make a condition with 듣다 meaning listen.", "options": ["듣으면", "들으면", "들어면"], "answer": 1, "why": "ㄷ changes to ㄹ before 으면."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Ask whether checking a bag is required.", "options": ["가방을 맡겨도 돼요?", "가방을 맡겼어요?", "가방을 맡겨야 해요?"], "answer": 2, "why": "야 해요 asks about an obligation here."},
        {"ask": "Give a direct negative instruction about photos.", "options": ["사진을 찍어도 돼요.", "사진을 찍지 마세요.", "사진을 찍어야 해요."], "answer": 1, "why": "지 마세요 directly asks someone to refrain."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["No, you don’t have to.", "May I take photos here?", "Yes, but you can’t use flash."],
          answer: 0,
          why: "In this exchange, “아니요, 안 맡겨도 돼요.” means “No, you don’t have to.”",
          line: "아니요, 안 맡겨도 돼요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “May I take photos here?” using 4 tiles. Begin with 여기서 사진을.",
          tiles: ["돼요", "사진", "여기서", "사진을", "찍어도"],
          order: [2, 3, 4, 0],
          solution: "여기서 사진을 찍어도 돼요?",
          why: "여기서 is the activity site. Keep 을 on 사진. 찍어도 돼요 asks for permission."
        },
        {
          ask: "Build “Flash is prohibited.” using 4 tiles. Begin with 플래시를 쓰면.",
          tiles: ["사진", "플래시를", "쓰면", "안", "돼요"],
          order: [1, 2, 3, 4],
          solution: "플래시를 쓰면 안 돼요.",
          why: "The condition 쓰면 followed by 안 돼요 prohibits using the flash."
        },
        {
          ask: "Build “Do I have to check my bag?” using 3 tiles. Start with 가방을.",
          tiles: ["해요", "사진", "가방을", "맡겨야"],
          order: [2, 3, 0],
          solution: "가방을 맡겨야 해요?",
          why: "가방을 is the bag being checked. 맡겨야 해요 asks whether checking it is required."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “flash”?", "options": ["플래시", "사진", "찍다"], "answer": 0, "why": "플래시 means “flash.” English loanword · flash."},
        {"ask": "Which line expresses “Please don’t take pictures.”?", "options": ["가면 만나요.", "찍지 마세요.", "먹으면 좋아요."], "answer": 1, "why": "찍지 마세요. means “Please don’t take pictures.” Pay attention to 마세요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["you don’t have to", "you mustn’t", "you may"],
          answer: 2,
          why: "해도 돼요 means “you may” here. Compare 안 해도 돼요 (“you don’t have to”).",
          line: "해도 돼요"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "허락 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=86945"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

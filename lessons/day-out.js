// 새미 · Unit 24
window.HARU_LESSONS.push({
  scene: [["camera", "사진", "photography"], ["ticket", "입장료", "admission"], ["cup", "음료", "drink"]],
  id: "day-out",
  version: 1,
  number: "24",
  level: "Beginner",
  minutes: 35,
  title: "A day",
  accent: "in Seoul",
  korean: "서울에서 보낸 하루",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Your two-person day pass",
      blocks: [
        {"type": "bridge", "text": "The tickets you planned to buy are gone. Use what you know to keep the outing possible for both people and stay within budget."},
        {type: "text", text: "The friends lose their first choice of exhibition. Find their alternative and listen for who offers to book it."},
        {
          type: "exchange", register: {casual: [3, "내가 표를 예매할게."], level: "해요체", note: "갈까요? lets the friend weigh in on the replacement exhibition. 제가 표를 예매할게요 then makes booking the speaker’s responsibility. Keep 요 in both turns of the conversation."},
          rows: [
            ["A", "가고 싶은 전시회는 표가 매진됐어요.", "The exhibition I want to see has sold out."],
            ["B", "그럼 도서관 옆에 있는 전시회에 갈까요?", "Then shall we go to the exhibition next to the library?"],
            ["A", "좋아요. 거기가 더 싸요.", "Sounds good. That one’s cheaper."],
            ["B", "제가 표를 예매할게요.", "I’ll book the tickets."]
          ]
        },
        {"type": "breakdown", "chunks": [["Volunteer", 1], ["Object", 1], ["Promise", 1]], "line": "제가 표를 예매할게요.", "parts": ["제가 · I, the volunteer", "표 + 를 · tickets, object", "예매하 + ㄹ게요 · I’ll book in advance"]},
        {"type": "tip", "title": "In conversation", "text": "표가 매진됐어요 explains why the first plan falls through. Listen for 그럼 (“in that case”) at the start of the reply. Which exhibition does the friend suggest instead?"}
      ]
    },
    {
      label: "Pattern",
      title: "Agree on a plan",
      blocks: [
        {"type": "patternPeek", "label": "Build a new outing", "formula": "가고 싶은 전시회 / 도서관 옆에 있는 전시회", "note": "Identify an alternative by what you want to do or where it is. Then compare the cost and volunteer to book it."},
        {
          type: "text",
          text: "Two people share 18,000 won and prefer photography. A photo exhibition starts at two. A painting exhibition starts at three beside the library. Both last an hour. The café closes at five. Ask about photography inside, choose between a bus and walking, then offer to book."
        },
        {"type": "examples", "rows": [["사진을 찍어도 돼요?", "May I take photos?"], ["역 앞에서 만날까요?", "Shall we meet outside the station?"], ["버스가 더 빨라요.", "The bus is faster."], ["제가 표를 예매할게요.", "I’ll book the tickets."]]},
        {"type": "repair", "ask": "The first show sold out. Suggest an alternative and let your partner decide.", "answer": "그럼 다른 전시회에 갈까요?", "why": "갈까요 invites a decision. After your partner agrees, offer to book with 예매할게요."}
      ]
    },
    {
      label: "In context",
      title: "Make a repair",
      blocks: [
        {
          type: "text",
          text: "The photo show sells out. Keep the meeting point, give the reason, and confirm the later start. A 20-minute walk or a 10-minute bus ride fits if you meet at 2:30. Travel is prepaid. Allow time for drinks after the show."
        },
        {
          type: "examples",
          rows: [["표가 매진됐어요.", "The tickets have sold out."], ["세 시에 갈까요?", "Shall we go at three?"], ["커피 두 잔 주세요.", "Two coffees, please."], ["사진은 안 찍어도 돼요.", "You don’t have to take pictures."]]
        },
        {"type": "note", "title": "Word origins", "text": "입장료 (入場料) combines 入場 “entry” and 料 “fee.” A ticket 표 is what you receive after paying the fee."},
        {"type": "soundFocus", "words": ["예매할게요"]},
        {"type": "contrast", "chinese": "Use the characters in 전시회 (展示會) and 예산 (豫算) to read the plan. When you speak, attach Korean particles to the venue and cost.", "japanese": "行きたい展示会 and 가고 싶은 전시회 both identify a show through a wish. Add the sold-out news as the main statement."}
      ]
    },
    {
      label: "Try it",
      title: "Plan, repair and pay",
      blocks: [
        {"type": "text", "text": "You have 18,000 won for two people. Pick how to get there, then open the ticket update. Choose a show that still has seats. Order one drink per person. Before looking at the receipt, work out two tickets plus two drinks and say how much money is left."},
        {"type": "practice", "kind": "day-out", "rows": []}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Listen to clips 3–5 as if you were buying tickets. Pick out the time, the price and the phrase that tells you the tickets are gone. Open the transcripts to check what each number refers to."},
        {"type": "ear", "rows": [["옆에", "next to"], ["입장료", "admission"], ["오후 세 시", "three p.m."], ["사천 원", "four thousand won"], ["매진됐어요", "sold out"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "사진 전시회 표는 매진됐어요. 세 시에 그림 전시회에 갈까요?", "ask": "Which new plan is being proposed?", "options": ["See the paintings at three.", "See the photography show at three.", "See the paintings at two."], "answer": 0, "why": "매진됐어요 rules out the photography show. The proposal names 그림 전시회 and 세 시."},
            {"clip": "두 시 반에 역 앞에서 만나요. 표는 제가 예매할게요.", "ask": "What does the listener need to do?", "options": ["Book the tickets and meet inside the gallery.", "Meet at the station at three.", "Meet outside the station at two thirty; the speaker will book."], "answer": 2, "why": "두 시 반에 역 앞에서 gives the meeting time and place. 제가 예매할게요 assigns the tickets to the speaker."}
          ]
        },
        {"type": "frame", "line": "그럼 ___에 갈까요? 제가 ___할게요. 모두 ___ 원이에요.", "prompt": "Use 갈까요 to suggest a show and 할게요 to offer to book. For the separate update to the professor, try 저희는 ___에 갑니다."},
        {
          type: "task",
          followUpTitle: "Optional recap",
          followUp: "Tell a friend what happened in your own words. Which exhibition did you see, and what would you like to do next time?",
          prompt: "Act out six lines. With a friend, explain why the photo show is off, suggest the three o’clock painting show, compare prices and offer to book. At the café, order two coffees. Then tell your friend the total for tickets and drinks (8,000 + 6,000 won). Finally, tell your professor the revised plan in one formal sentence.",
          speakers: ["A", "B", "A", "B", "A", "B", "A to the professor"],
          answer: "사진 전시회 표가 매진됐어요. 그럼 세 시에 그림 전시회에 갈까요? 좋아요, 그림 전시회가 더 싸요. 제가 표를 예매할게요. 커피 두 잔 주세요. 표하고 커피까지 모두 만 사천 원이에요. 교수님, 저희는 세 시에 그림 전시회에 갑니다.",
          meaning: "The photo show has sold out. Shall we see the paintings at three instead? Sounds good, the painting show is cheaper. I’ll book the tickets. Two coffees, please. The tickets and coffee come to 14,000 won. Professor, we’re going to the painting exhibition at three.",
          criteria: [
            "I gave the new start time and the total for two people.",
            "I said which show was cheaper and offered to book.",
            "I used a formal ending in my update to the professor.",
            "I ordered two coffees politely.",
            "I explained why we changed shows and suggested the painting exhibition."
          ]
        },
        {"type": "bridge", "text": "Return to a word family from your outing and use a different member in a new sentence. Save the words you want to recall tomorrow.", "next": true}
      ]
    }
  ],
  words: [
    ["서울", "Seoul", "Core words", "Place name · capital of South Korea"],
    ["표", "ticket", "Core words", "票"],
    ["입장료", "admission fee", "Core words", "入場料"],
    ["매진", "sold out", "Core words", "賣盡"],
    ["예산", "budget", "Core words", "豫算"],
    ["길", "way", "Core words", "Native Korean"],
    ["전시회", "exhibition", "Core words", "展示會"],
    ["예매하다", "book in advance", "Core words", "豫買 + 하다"],
    ["사진", "photograph", "In practice", "寫眞"],
    ["그림", "picture", "In practice", "From 그리다, to draw"],
    ["시작", "start", "In practice", "始作"],
    ["카페", "café", "In practice", "Loanword · coffee shop"],
    ["음료", "drink", "In practice", "飮料"],
    ["약속", "arrangement", "In practice", "約束"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {
          ask: "Two B tickets and two drinks cost 14,000 won. How much of 18,000 won remains?",
          options: ["육천 원", "팔천 원", "사천 원"],
          answer: 2,
          why: "Two tickets cost 8,000 and the drinks cost 6,000. This leaves 4,000."
        },
        {"ask": "Suggest the exhibition beside the library.", "options": ["도서관에 갔어요?", "카페에서 만날까요?", "도서관 옆에 있는 전시회에 갈까요?"], "answer": 2, "why": "있는 describes the exhibition and 에 marks the destination."},
        {"ask": "Ask whether photography is permitted.", "options": ["사진을 찍어야 해요?", "사진을 찍었어요?", "사진을 찍어도 돼요?"], "answer": 2, "why": "어도 돼요 asks about permission."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "B starts at three and lasts one hour. The café closes at five. How much time is left after the show?",
          options: ["두 시간", "한 시간", "세 시간"],
          answer: 1,
          why: "The show ends at four and leaves one hour."
        },
        {"ask": "Your friend needn’t take photos. What can you say?", "options": ["사진을 찍으면 안 돼요.", "사진은 안 찍어도 돼요.", "사진을 찍어야 해요."], "answer": 1, "why": "Allow skipping the action while keeping the choice open."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["The exhibition I want to see has sold out.", "I’ll book the tickets.", "Then shall we go to the exhibition next to the library?"],
          answer: 1,
          why: "In this exchange, “제가 표를 예매할게요.” means “I’ll book the tickets.”",
          line: "제가 표를 예매할게요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Then shall we go to the exhibition next to the library?” using 6 tiles. Begin with 그럼 도서관 옆에 있는.",
          tiles: ["갈까요", "서울", "그럼", "도서관", "옆에", "있는", "전시회에"],
          order: [2, 3, 4, 5, 6, 0],
          solution: "그럼 도서관 옆에 있는 전시회에 갈까요?",
          why: "도서관 옆에 있는 identifies the exhibition. 에 marks it as the destination and 갈까요 invites the other person."
        },
        {
          ask: "Build “The exhibition I want to see has sold out.” using 5 tiles. Begin with 가고 싶은 전시회는.",
          tiles: ["서울", "가고", "싶은", "전시회는", "표가", "매진됐어요"],
          order: [1, 2, 3, 4, 5],
          solution: "가고 싶은 전시회는 표가 매진됐어요.",
          why: "가고 싶은 describes 전시회. 는 sets up the topic. 표가 매진됐어요 reports what happened to the tickets."
        },
        {
          ask: "Build “Two coffees, please.” using 4 tiles. Begin with 커피 두.",
          tiles: ["주세요", "서울", "커피", "두", "잔"],
          order: [2, 3, 4, 0],
          solution: "커피 두 잔 주세요.",
          why: "두 is the counting form of 둘. Pair it with 잔 for drinks and finish with 주세요."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “admission fee”?", "options": ["입장료", "서울", "표"], "answer": 0, "why": "입장료 means “admission fee.” 入場料."},
        {
          ask: "Which line expresses “You don’t have to take pictures.”?",
          options: ["사진을 찍어도 돼요?", "사진은 안 찍어도 돼요.", "역 앞에서 만날까요?"],
          answer: 1,
          why: "사진은 안 찍어도 돼요. means “You don’t have to take pictures.” Pay attention to 돼요."
        },
        {
          ask: "Which meaning best matches this form?",
          options: ["next to", "admission", "three p.m."],
          answer: 0,
          why: "옆에 means “next to” here. Compare 입장료 (“admission”).",
          line: "옆에"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "입장료 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=73459"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

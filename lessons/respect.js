// 새미 · Unit 13
window.HARU_LESSONS.push({
  scene: [["tiger", "학생", "student"], ["book", "연구실", "office"], ["pen", "선생님", "teacher"]],
  id: "respect",
  version: 1,
  number: "13",
  level: "Beginner",
  minutes: 28,
  title: "Politeness",
  accent: "& respect",
  korean: "높임 표현과 말투",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "In a professor’s office",
      blocks: [
        {"type": "bridge", "text": "You’re speaking to a classmate about a professor. Then you make the same announcement to an audience. Which part of the verb changes each time?"},
        {type: "text", text: "Find out where the professor is and where Minji is. Listen for the two ways of saying someone is in a place."},
        {
          type: "exchange", register: {casual: [1, "연구실에 계셔."], level: "해요체", note: "Who is listening, and who is in the office? Both answers end in 요 for the listener. 계세요 also honours the professor as the person being discussed. The answer about Minji uses 있어요."},
          rows: [["A", "교수님은 지금 어디에 계세요?", "Where is the professor now?"], ["B", "연구실에 계세요.", "In the office."], ["A", "민지 씨도 연구실에 있어요?", "Is Minji in the office too?"], ["B", "아니요, 도서관에 있어요.", "No, she’s in the library."]]
        },
        {"type": "breakdown", "chunks": [["Location", 1], ["Honorific predicate", 1]], "line": "연구실에 계세요.", "parts": ["연구실 + 에 · in the office", "계시 + 어요 · is there, respectfully"]},
        {"type": "tip", "title": "In conversation", "text": "Who is in the office, and who is in the library? Answer first about the professor with 연구실에 계세요, then about Minji with 도서관에 있어요."}
      ]
    },
    {
      label: "Pattern",
      title: "Two choices",
      blocks: [
        {"type": "patternPeek", "label": "Audience and subject", "formula": "가요 · 갑니다 / 가세요 · 가십니다", "note": "First choose how to address your listener. Then decide whether the person going should be honored with 시."},
        {
          type: "text",
          text: "Who is listening? A formal announcement can use ㅂ니다 after a vowel or 습니다 after most consonants. Questions use ㅂ니까 or 습니까. A final ㄹ drops before ㅂ. Who is acting? For a respected subject, add 시 after a vowel or 으시 after most consonants. 께서 can replace 이 or 가."
        },
        {
          type: "examples",
          rows: [
            ["제가 갑니다.", "I’m going (formal)."],
            ["먹습니까?", "Are you eating? (formal style)"],
            ["서울에 삽니다.", "I live in Seoul."],
            ["선생님께서 읽으세요.", "The teacher is reading."],
            ["선생님께서 읽으십니다.", "The teacher is reading (formal)."]
          ]
        },
        {type:"tip", title:"In conversation", text:"Both lines say the teacher is reading. Say 선생님께서 읽으세요 to a classmate, then give the same news in a formal announcement: 선생님께서 읽으십니다. Listen to how your 말투 changes with the audience."},
        {"type": "repair", "ask": "You are in the library. Choose a polite verb for your own location.", "answer": "저는 도서관에 있어요.", "why": "When the professor is there, say 교수님은 도서관에 계세요. The person whose location you describe has changed."}
      ]
    },
    {
      label: "In context",
      title: "Respect in the verb",
      blocks: [
        {
          type: "text",
          text: "Use 계시다 for a respected person’s presence and 드시다 for their eating or drinking. Use 드리다 when you give to someone you honor. In context, 세요 can describe a respected person or politely ask someone to act."
        },
        {"type": "examples", "rows": [["교수님이 계세요.", "The professor is here."], ["선생님이 물을 드세요.", "The teacher drinks water."], ["물을 드세요.", "Please have some water."], ["교수님께 책을 드려요.", "I give the professor a book."]]},
        {"type": "note", "title": "Word origins", "text": "교수님 combines 敎授 “professor” with the respectful suffix 님. Notice the same suffix on 선생님."},
        {"type": "soundFocus", "words": ["갑니다"]},
        {"type": "contrast", "chinese": "您 signals respect for the listener. In 교수님이 오세요, 시 also tells you whom the speaker is talking about.", "japanese": "Compare いらっしゃる with 계시다 for a respected person’s location. For your own location, use 있다."}
      ]
    },
    {
      label: "Try it",
      title: "Two independent choices",
      blocks: [{"type": "text", "text": "Choose yourself as the subject and a classmate as the listener. Say “I go.” Keep the listener and change the subject to the professor. Then keep the professor and switch to a formal audience. Check which part of the verb changed each time."}, {"type": "practice", "kind": "respect", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Compare clips 1 and 2. Which form of “go” shows respect for the person going? Open both transcripts and find 시. Listen again for how the written ㅂ sounds before ㄴ."},
        {"type": "ear", "rows": [["갑니다", "I go · formal"], ["가십니다", "goes · respectful and formal"], ["먹습니다", "eat · formal"], ["삽니다", "live · formal"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "교수님은 연구실에 계세요. 저는 도서관에 있어요.", "ask": "Where should you look for the professor?", "options": ["The library.", "The professor’s office.", "The classroom."], "answer": 1, "why": "The first sentence locates the professor in 연구실. The person in the library is the speaker."},
            {"clip": "제가 선생님께 책을 드렸어요.", "ask": "Who received the book?", "options": ["The speaker.", "A classmate.", "The teacher."], "answer": 2, "why": "제가 identifies the giver; 선생님께 identifies the recipient. 드렸어요 shows respect for the recipient."}
          ]
        },
        {"type": "frame", "line": "저는 ___에 있어요. 교수님은 ___에 계세요.", "prompt": "Give both locations to a friend, then make a formal announcement about the professor."},
        {
          type: "task",
          followUp: "Imagine you and the professor are leaving. Tell a friend who is going, then announce both departures formally.",
          prompt: "Tell a classmate two pieces of news in Korean: you arrived, and your teacher arrived. Now announce the same two arrivals formally. Say all four lines before comparing. Which ending changed for the audience? Which part shows respect for the teacher?",
          answer: "제가 왔어요. 선생님이 오셨어요. 제가 왔습니다. 선생님께서 오셨습니다.",
          meaning: "I arrived. The teacher arrived. The last two lines give the same news formally.",
          criteria: ["Did you use subject honorification only for the teacher and formal endings for both announcements?"]
        },
        {"type": "bridge", "text": "You can identify who’s acting and who’s listening. Next, say whose wish you’re describing.", "next": true}
      ]
    }
  ],
  words: [
    ["교수님", "professor", "Core words", "敎授 + 님"],
    ["연구실", "research office", "Core words", "硏究室 · research + room"],
    ["선생님", "teacher", "Core words", "先生 + 님"],
    ["계시다", "honorific be present", "Core words", "Native Korean"],
    ["드시다", "honorific eat or drink", "Core words", "Native Korean"],
    ["드리다", "give humbly", "Core words", "Native Korean"],
    ["성함", "name", "Core words", "姓銜 · honorific"],
    ["말투", "way of speaking", "In practice", "말 + 투"],
    ["오다", "come", "In practice", "오세요"],
    ["가다", "go", "In practice", "가세요"],
    ["주다", "give", "In practice", "Compare 드리다"],
    ["께서", "subject marker", "In practice", "Shows respect for the subject"],
    ["께", "to", "In practice", "Shows respect for a recipient"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Say “I go” in formal polite style.", "options": ["제가 가십니다.", "제가 가요.", "제가 갑니다."], "answer": 2, "why": "ㅂ니다 addresses the listener formally. Avoid honoring yourself."},
        {"ask": "Say that the professor is in the office respectfully.", "options": ["교수님은 연구실에 없어요.", "교수님은 연구실에 드세요.", "교수님은 연구실에 계세요."], "answer": 2, "why": "계시다 honors the person whose presence you describe."},
        {"ask": "Give the formal statement form of 살다.", "options": ["삽니다", "살습니다", "삽니까"], "answer": 0, "why": "Final ㄹ drops before ㅂ. 니까 would make a question."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "A teacher is reading. Choose formal listener style with subject honorification.",
          options: ["선생님이 읽어요.", "선생님께서 읽으세요.", "선생님께서 읽으십니다."],
          answer: 2,
          why: "으시 honors the teacher and ㅂ니다 addresses the audience formally."
        },
        {"ask": "You give a book to a professor. Choose a humble predicate.", "options": ["드세요", "드려요", "계세요"], "answer": 1, "why": "드리다 expresses giving upward."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Where is the professor now?", "In the office.", "No, she’s in the library."],
          answer: 2,
          why: "In this exchange, “아니요, 도서관에 있어요.” means “No, she’s in the library.”",
          line: "아니요, 도서관에 있어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Where is the professor now?” using 4 tiles. Begin with 교수님은 지금.",
          tiles: ["계세요", "교수님", "교수님은", "지금", "어디에"],
          order: [2, 3, 4, 0],
          solution: "교수님은 지금 어디에 계세요?",
          why: "교수님은 is the topic. 계세요 is the respectful form of 있어요 for someone’s location."
        },
        {
          ask: "Build “Is Minji in the office too?” using 4 tiles. Begin with 민지 씨도.",
          tiles: ["교수님", "민지", "씨도", "연구실에", "있어요"],
          order: [1, 2, 3, 4],
          solution: "민지 씨도 연구실에 있어요?",
          why: "도 on 민지 씨 means “too.” 연구실에 is the location with 있어요."
        },
        {
          ask: "Build “The teacher drinks water.” using 3 tiles. Start with 선생님이.",
          tiles: ["드세요", "교수님", "선생님이", "물을"],
          order: [2, 3, 0],
          solution: "선생님이 물을 드세요.",
          why: "이 marks the teacher as subject and 을 marks the water as object. 드세요 honors the person drinking."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “teacher”?", "options": ["교수님", "선생님", "연구실"], "answer": 1, "why": "선생님 means “teacher.” 先生 + 님."},
        {"ask": "Which line expresses “I give the professor a book.”?", "options": ["제가 갑니다.", "교수님께 책을 드려요.", "먹습니까?"], "answer": 1, "why": "교수님께 책을 드려요. means “I give the professor a book.” Pay attention to 드려요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["goes · respectful and formal", "I go · formal", "eat · formal"],
          answer: 1,
          why: "갑니다 means “I go · formal” here. Compare 가십니다 (“goes · respectful and formal”).",
          line: "갑니다"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "연구실 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=13975"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

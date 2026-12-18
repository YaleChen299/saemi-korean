// 새미 · Unit 14
window.HARU_LESSONS.push({
  scene: [["hill", "클라이밍", "climbing"], ["day", "수업", "class"], ["clock", "연습", "practice"]],
  id: "ability",
  version: 1,
  number: "14",
  level: "Beginner",
  minutes: 24,
  title: "Wishes",
  accent: "& abilities",
  korean: "희망과 능력",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "At the climbing gym",
      blocks: [
        {"type": "bridge", "text": "You know how to swim but can’t go today. Distinguish your skill, your wish and the obstacle in your schedule."},
        {type: "text", text: "Listen for two separate answers: which sport does the speaker want to learn, and why can’t they go today?"},
        {
          type: "exchange", register: {casual: [2, "오늘 같이 갈 수 있어?"], level: "해요체", note: "In 같이 갈 수 있어요?, the speaker invites the other person along. The reply 못 가요 keeps the polite ending even while declining and giving a reason."},
          rows: [
            ["A", "무슨 운동을 배우고 싶어요?", "What sport would you like to learn?"],
            ["B", "클라이밍을 배우고 싶어요.", "I’d like to learn climbing."],
            ["A", "오늘 같이 갈 수 있어요?", "Can you come along today?"],
            ["B", "오늘은 수업이 있어서 못 가요.", "I have class today, so I can’t go."]
          ]
        },
        {"type": "breakdown", "chunks": [["Object", 1], ["Wish", 2]], "line": "클라이밍을 배우고 싶어요.", "parts": ["클라이밍 + 을 · climbing, object", "배우 + 고 · learn", "싶어요 · I want to"]},
        {"type": "tip", "title": "In conversation", "text": "오늘은 수업이 있어서 못 가요 gives a reason for declining. Which part means “I have class,” and which says “I can’t go”? Try answering the invitation with a reason of your own."}
      ]
    },
    {
      label: "Pattern",
      title: "Whose wish?",
      blocks: [
        {"type": "patternPeek", "label": "Wish or ability?", "formula": "배우고 싶어요 / 배울 수 있어요", "note": "The first form tells someone what you want to learn. The second says learning it is possible. Add a reason if your schedule prevents it today."},
        {"type": "text", "text": "Attach 고 싶어요 to the action stem to express your own desire. With a questioning tone you can ask a listener about theirs. Use 고 싶어 해요 to report the wish someone else shows."},
        {"type": "examples", "rows": [["수영을 배우고 싶어요.", "I want to learn to swim."], ["수영을 배우고 싶어요?", "Do you want to learn to swim?"], ["친구가 수영을 배우고 싶어 해요.", "My friend wants to learn to swim."]]},
        {"type": "repair", "ask": "Describe the wish your friend has shown you.", "answer": "친구가 수영을 배우고 싶어 해요.", "why": "For your own wish, say 배우고 싶어요. Here you are reporting your friend’s wish from the outside."}
      ]
    },
    {
      label: "In context",
      title: "Skill or opportunity?",
      blocks: [
        {
          type: "text",
          text: "Put ㄹ after a vowel, keep an existing ㄹ or add 을 after another consonant. Leave spaces around 수. 있어요 makes the action possible and 없어요 rules it out. 잘해요 says someone is good at it. A schedule conflict can block even a skilled person."
        },
        {"type": "examples", "rows": [["갈 수 있어요.", "I can go."], ["먹을 수 없어요.", "I can’t eat it."], ["만들 수 있어요.", "I can make it."], ["수영을 잘해요.", "I swim well."], ["오늘은 수영장에 못 가요.", "I can’t go to the pool today."]]},
        {"type": "note", "title": "Word origins", "text": "수영 (水泳) joins 水 “water” and 泳 “swim.” Korean also borrows sports terms, as in 클라이밍 from English."},
        {"type": "soundFocus", "words": ["할 수"]},
        {"type": "contrast", "chinese": "会游泳 and 今天能去 are different kinds of 能. Add context when using 수 있어요 for skill or opportunity.", "japanese": "Compare 泳ぎたい with 수영하고 싶어요. When reporting a wish someone shows, compare たがっている with 싶어 해요."}
      ]
    },
    {
      label: "Try it",
      title: "One hobby, three answers",
      blocks: [{"type": "text", "text": "Choose swimming. Say that you want to learn it, then that you already know how. Select the matching meaning each time. Finally choose the schedule option and switch between a free day and a class day. Does the skill itself change?"}, {"type": "practice", "kind": "ability", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Clips 2 and 3 are replies to an invitation. Which reply means you can come? Listen to the word after 수, then open the transcripts to check. Compare with the wish in clip 1."},
        {"type": "ear", "rows": [["싶어요", "want to"], ["갈 수 있어요", "can go"], ["갈 수 없어요", "cannot go"], ["수업이", "class + subject"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "수영은 할 수 있어요. 오늘은 수업이 있어서 못 가요.", "ask": "What keeps this person from swimming today?", "options": ["A class conflicts with the outing.", "They cannot swim yet.", "They would rather go climbing."], "answer": 0, "why": "할 수 있어요 says the speaker can swim. 수업이 있어서 gives the reason today is different."},
            {"clip": "클라이밍을 배우고 싶어요. 수영은 이미 할 수 있어요.", "ask": "Which class would help the speaker learn the skill they want?", "options": ["Swimming.", "Climbing.", "Both are new to the speaker."], "answer": 1, "why": "배우고 싶어요 follows climbing. 이미 means already: swimming is a skill they have."}
          ]
        },
        {"type": "frame", "line": "___고 싶어요. ___을/를 할 수 있어요. 오늘은 ___.", "prompt": "Name a hobby you want to learn, one you already do, and whether you can go today."},
        {
          type: "task",
          followUp: "This time you are free. Accept the invitation and suggest doing something you already know how to do.",
          prompt: "A friend invites you to try a sport today. Name a sport you want to learn, name one you can already do, and explain a specific reason you cannot join today. Make the three lines about yourself.",
          answer: "클라이밍을 배우고 싶어요. 수영을 할 수 있어요. 오늘은 수업이 있어서 못 가요.",
          meaning: "I want to learn climbing. I can swim. I can’t join today because I have class.",
          criteria: ["Did you separate a skill from a temporary obstacle?"]
        },
        {"type": "bridge", "text": "Turn your wish into an invitation. Decide together who will arrange it.", "next": true}
      ]
    }
  ],
  words: [
    ["운동", "sport or exercise", "Core words", "運動 · movement"],
    ["수영", "swimming", "Core words", "水泳"],
    ["클라이밍", "climbing", "Core words", "English loanword · climbing"],
    ["배우다", "learn", "Core words", "Native Korean"],
    ["할 수 있다", "can do", "Core words", "할 + 수 + 있다"],
    ["만들다", "make", "Core words", "Native Korean"],
    ["잘하다", "do well", "Core words", "잘 + 하다"],
    ["연습", "practice", "Core words", "練習"],
    ["싶다", "want", "In practice", "After 고"],
    ["수", "possibility", "In practice", "Bound noun in 할 수 있어요"],
    ["못", "cannot", "In practice", "Marks a barrier"],
    ["수업", "class", "In practice", "授業"],
    ["같이", "together", "In practice", "Pronounced 가치"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Change 배우다 to “I want to learn.”", "options": ["배울 수 있어요.", "배우고 싶어요.", "배우고 있어요."], "answer": 1, "why": "고 싶어요 expresses desire."},
        {"audioBeforeAnswer": "none", "ask": "Show the correct spacing for “can make.”", "options": ["만들을 수 있어요", "만들수있어요", "만들 수 있어요"], "answer": 2, "why": "Keep ㄹ and leave spaces around 수."},
        {"ask": "Report a friend’s observable desire.", "options": ["친구가 가고 싶어 해요.", "친구가 가고 있어요.", "친구가 갈 수 없어요."], "answer": 0, "why": "싶어 해요 reports someone else’s wish."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "You already swim well but class prevents you from joining. Which line explains today’s obstacle?",
          options: ["수영을 배우고 싶어요.", "수영을 잘해요.", "오늘은 수업이 있어서 못 가요."],
          answer: 2,
          why: "못 signals a constraint on this occasion."
        },
        {"ask": "Ask if a partner wants to learn.", "options": ["배우고 싶어요?", "배울 수 있어요?", "배웠어요?"], "answer": 0, "why": "A question with 고 싶어요 asks about desire."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["I have class today, so I can’t go.", "What sport would you like to learn?", "I’d like to learn climbing."],
          answer: 0,
          why: "In this exchange, “오늘은 수업이 있어서 못 가요.” means “I have class today, so I can’t go.”",
          line: "오늘은 수업이 있어서 못 가요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Can you come along today?” using 5 tiles. Begin with 오늘 같이 갈.",
          tiles: ["있어요", "운동", "오늘", "같이", "갈", "수"],
          order: [2, 3, 4, 5, 0],
          solution: "오늘 같이 갈 수 있어요?",
          why: "같이 means together. The ending ㄹ attaches to 가, and the noun 수 stays separate from both 갈 and 있어요."
        },
        {
          ask: "Build “I have class today, so I can’t go.” using 5 tiles. Begin with 오늘은 수업이 있어서.",
          tiles: ["운동", "오늘은", "수업이", "있어서", "못", "가요"],
          order: [1, 2, 3, 4, 5],
          solution: "오늘은 수업이 있어서 못 가요.",
          why: "있어서 gives the reason. 못 before 가요 shows that class prevents the trip."
        },
        {
          ask: "Build “My friend wants to learn to swim.” using 5 tiles. Begin with 친구가 수영을 배우고.",
          tiles: ["해요", "운동", "친구가", "수영을", "배우고", "싶어"],
          order: [2, 3, 4, 5, 0],
          solution: "친구가 수영을 배우고 싶어 해요.",
          why: "친구가 is the person whose wish you observe. Use 배우고 싶어 해요 to describe that wish."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “climbing”?", "options": ["클라이밍", "운동", "수영"], "answer": 0, "why": "클라이밍 means “climbing.” English loanword · climbing."},
        {"ask": "Which line expresses “I can’t go today.”?", "options": ["오늘은 못 가요.", "수영을 배우고 싶어요.", "수영을 배우고 싶어요?"], "answer": 0, "why": "오늘은 못 가요. means “I can’t go today.” Pay attention to 가요."},
        {"ask": "Which meaning best matches this form?", "options": ["can go", "cannot go", "want to"], "answer": 2, "why": "싶어요 means “want to” here. Compare 갈 수 있어요 (“can go”).", "line": "싶어요"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "연습 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=26887"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Expressing wishes", "https://korean.arts.ubc.ca/lesson-9-lesson-notes/9-6-expressing-wishes-with-%EA%B3%A0-%EC%8B%B6%EC%96%B4%EC%9A%94/"]
  ]
})

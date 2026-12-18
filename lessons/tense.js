// 새미 · Unit 03
window.HARU_LESSONS.push({
  scene: [["day", "어제", "yesterday"], ["clock", "지금", "now"], ["book", "읽다", "read"]],
  id: "tense",
  version: 1,
  number: "03",
  level: "Beginner",
  minutes: 25,
  title: "Yesterday, now",
  accent: "& tomorrow",
  korean: "시제와 동작의 진행",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Inside the study planner",
      blocks: [
        {"type": "bridge", "text": "Yesterday’s entry, the work on your desk and tomorrow’s plan can all use 읽다. Listen for what changes at the end."},
        {type: "text", text: "Find two actions in the conversation: what did B finish yesterday, and what is B doing now? Check the time words first, then look at the verb endings."},
        {"type": "exchange", register: {casual: [0, "어제 뭐 했어?"], level: "해요체", note: "지금은요? leaves the action understood. The speaker can ask a short follow-up and still sound polite by keeping 요."}, "rows": [["A", "어제 뭐 했어요?", "What did you do yesterday?"], ["B", "논문을 읽었어요.", "I read a paper."], ["A", "지금은요?", "And now?"], ["B", "지금은 요약을 쓰고 있어요.", "I’m writing a summary now."]]},
        {"type": "breakdown", "chunks": [["Time", 1], ["Object", 1], ["Action in progress", 2]], "line": "지금은 요약을 쓰고 있어요.", "parts": ["지금 + 은 · as for now", "요약 + 을 · summary, object", "쓰 + 고 · write, linking to 있어요", "있어요 · marks an ongoing action"]},
        {"type": "tip", "title": "In conversation", "text": "After 논문을 읽었어요, the classmate asks 지금은요? (“And now?”). Answer with what you’re doing right now. You can borrow 쓰고 있어요 from the reply."}
      ]
    },
    {
      label: "Pattern",
      title: "Look back",
      blocks: [
        {"type": "patternPeek", "label": "Three times for one action", "formula": "읽었어요 · 읽고 있어요 · 읽을 거예요", "note": "Use 어제, 지금 and 내일 as cues. Say the three forms in that order and point out where the speaker marks each time."},
        {"type": "text", "text": "Use the same vowel choice as in Unit 01, then add 았어요 or 었어요 for the past. 하다 gives 했어요. In 읽었어요, look for the ㅆ under 어. A vowel stem can contract with the ending."},
        {
          type: "examples",
          rows: [["어제 책을 읽었어요.", "I read a book yesterday."], ["학교에 갔어요.", "I went to school."], ["친구가 왔어요.", "A friend came."], ["영화를 봤어요.", "I saw a film."], ["어제 공부했어요.", "I studied yesterday."]]
        },
        {"type": "repair", "ask": "Write tomorrow’s reading plan. Where is the space before 거예요?", "answer": "내일 책을 읽을 거예요.", "why": "읽을 describes the intended action. Leave a space before 거예요."}
      ]
    },
    {
      label: "In context",
      title: "Habit, action or plan?",
      blocks: [
        {
          type: "text",
          text: "A plain present can describe a habit. Add 고 있어요 to put the listener in the middle of an action. For a plan, attach ㄹ after a vowel or 을 after most consonants, then leave a space before 거예요. A scheduled event can also use a present ending."
        },
        {
          type: "examples",
          rows: [["매일 읽어요.", "I read every day."], ["지금 읽고 있어요.", "I’m reading now."], ["내일 먹을 거예요.", "I’ll eat it tomorrow."], ["내일 만나요.", "See you tomorrow."], ["내일 만날 거예요.", "We’re going to meet tomorrow."]]
        },
        {"type": "note", "title": "Word origins", "text": "每日 combines 每 “every” with 日 “day.” The same 日 appears in 來日, literally the coming day."},
        {"type": "soundFocus", "words": ["읽었어요"]},
        {"type": "contrast", "chinese": "In 昨天看书了, 昨天 locates the event. In a Korean diary entry, use 어제 and mark the completed action with 읽었어요.", "japanese": "For 読んでいます, try 읽고 있어요. Compare 앉아 있어요 for someone who is already seated."}
      ]
    },
    {
      label: "Try it",
      title: "Turn the page",
      blocks: [
        {"type": "text", "text": "Imagine reading the same book. Choose Yesterday and say what you did. Reveal the sentence, then try Now and Tomorrow. Keep 책을 and listen for how the end of 읽다 changes. Finally, compare the two ways to talk about tomorrow."},
        {
          type: "practice",
          kind: "tense",
          rows: [
            ["Yesterday", "Completed", "어제 책을 읽었어요.", "I read a book yesterday. The ㅆ marks past time."],
            ["Every day", "Habit", "매일 책을 읽어요.", "I read a book every day."],
            ["Now", "In progress", "지금 책을 읽고 있어요.", "I’m reading a book now."],
            ["Tomorrow", "Plan", "내일 책을 읽을 거예요.", "I’ll read a book tomorrow."],
            ["On the calendar", "Scheduled", "내일 책을 읽어요.", "I’m reading a book tomorrow. The time word carries the future reading."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Compare clips 1 and 2, then 3 and 4. In each pair, which action already happened? Open the transcripts and find ㅆ in 봤어요 and 갔어요. Play the pair again and repeat the past form."},
        {"type": "ear", "rows": [["봐요", "watch"], ["봤어요", "watched"], ["가요", "go"], ["갔어요", "went"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "지금 책을 읽고 있어요.", "ask": "When is the reading happening?", "options": ["It is happening now.", "It finished yesterday.", "It is planned for tomorrow."], "answer": 0, "why": "지금 means now. 읽고 있어요 describes an action in progress."},
            {"clip": "내일 영화를 볼 거예요.", "ask": "What is the speaker planning?", "options": ["Watch a film today.", "Watch a film tomorrow.", "Read a book tomorrow."], "answer": 1, "why": "내일 means tomorrow; 영화를 볼 거예요 gives the plan to see a film."}
          ]
        },
        {"type": "frame", "line": "어제는 ___. 지금은 ___. 내일은 ___.", "prompt": "Use one real activity in three time frames. Let your endings tell the listener which is which."},
        {
          type: "task",
          followUp: "Pick a different action and describe it once as a habit and once as a plan.",
          prompt: "Choose one action, such as reading. Say what you did yesterday, what you are doing now and what you plan to do tomorrow. Begin with 어제, 지금 and 내일. Compare the three endings with the example.",
          answer: "어제 책을 읽었어요. 지금 책을 읽고 있어요. 내일도 읽을 거예요.",
          meaning: "I read yesterday, I’m reading now and I’ll read tomorrow too.",
          criteria: ["Did you keep the same action and change its time frame?"]
        },
        {"type": "bridge", "text": "You’ve changed endings to tell time. Next, see what happens to the stem before an ending.", "next": true}
      ]
    }
  ],
  words: [
    ["어제", "yesterday", "Core words", "Time word · yesterday"],
    ["오늘", "today", "Core words", "Native Korean"],
    ["내일", "tomorrow", "Core words", "來日 · coming day"],
    ["지금", "now", "Core words", "只今"],
    ["매일", "every day", "Core words", "每日"],
    ["요약", "summary", "Core words", "要約"],
    ["만나다", "meet", "Core words", "Native Korean"],
    ["쓰다", "write", "Core words", "Native Korean"],
    ["보다", "watch", "In practice", "봐요 → 봤어요"],
    ["가다", "go", "In practice", "가요 → 갔어요"],
    ["영화", "movie", "In practice", "映畫 · projected picture"],
    ["읽다", "read", "In practice", "읽고 있어요"],
    ["논문", "research paper", "In practice", "論文 · argument + writing"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Yesterday you watched a movie. Complete 어제 영화를 __", "options": ["봐요", "봤어요", "볼까요"], "answer": 1, "why": "보 + 았어요 contracts to 봤어요."},
        {"ask": "Mark reading explicitly as in progress.", "options": ["읽었어요", "읽을 거예요", "읽고 있어요"], "answer": 2, "why": "고 있어요 focuses on the ongoing action."},
        {"audioBeforeAnswer": "none", "ask": "Choose the correctly spaced plan.", "options": ["먹을거예요", "먹을 거예요", "먹 을거예요"], "answer": 1, "why": "을 stays on 먹. 거예요 starts a new written word."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "A meeting is on tomorrow’s calendar. Interpret 내일 만나요.",
          options: ["See you tomorrow.", "We met yesterday.", "I meet every day."],
          answer: 0,
          why: "내일 sets the time even with a present-style ending."
        },
        {"ask": "Which diary entry means “I studied yesterday”?", "options": ["어제 공부했어요.", "어제 공부해요.", "내일 공부할 거예요."], "answer": 0, "why": "하다 becomes 했어요 in the past."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["What did you do yesterday?", "I’m writing a summary now.", "I read a paper."],
          answer: 1,
          why: "In this exchange, “지금은 요약을 쓰고 있어요.” means “I’m writing a summary now.”",
          line: "지금은 요약을 쓰고 있어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “I’m writing a summary now.” using 4 tiles. Begin with 지금은 요약을.",
          tiles: ["있어요", "어제", "지금은", "요약을", "쓰고"],
          order: [2, 3, 4, 0],
          solution: "지금은 요약을 쓰고 있어요.",
          why: "지금은 shifts the focus to now. Put 고 after 쓰 and finish with 있어요 to show an action in progress."
        },
        {
          ask: "Build “What did you do yesterday?” using 3 tiles. Start with 어제.",
          tiles: ["오늘", "어제", "뭐", "했어요"],
          order: [1, 2, 3],
          solution: "어제 뭐 했어요?",
          why: "어제 sets the time. 했어요 puts 하다 in the past even in a question."
        },
        {
          ask: "Build “I read a book yesterday.” using 3 tiles. Start with 어제.",
          tiles: ["읽었어요", "오늘", "어제", "책을"],
          order: [2, 3, 0],
          solution: "어제 책을 읽었어요.",
          why: "어제 sets the time, 책을 gives the object and 었어요 makes 읽다 past."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “tomorrow”?", "options": ["어제", "내일", "오늘"], "answer": 1, "why": "내일 means “tomorrow.” 來日 · coming day."},
        {
          ask: "Which line expresses “We’re going to meet tomorrow.”?",
          options: ["어제 책을 읽었어요.", "내일 만날 거예요.", "학교에 갔어요."],
          answer: 1,
          why: "내일 만날 거예요. means “We’re going to meet tomorrow.” Pay attention to 거예요."
        },
        {"ask": "Which meaning best matches this form?", "options": ["watch", "watched", "go"], "answer": 0, "why": "봐요 means “watch” here. Compare 봤어요 (“watched”).", "line": "봐요"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "요약 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=69280"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Activities in progress", "https://korean.arts.ubc.ca/lesson-13-lesson-notes/13-6-is-doing-with-%EA%B3%A0-%EC%9E%88%EC%96%B4%EC%9A%94/"]
  ]
})

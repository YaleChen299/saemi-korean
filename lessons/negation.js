// 새미 · Unit 06
window.HARU_LESSONS.push({
  scene: [["train", "버스", "bus"], ["clock", "시간", "time"], ["day", "약속", "meeting"]],
  id: "negation",
  version: 1,
  number: "06",
  level: "Beginner",
  minutes: 25,
  title: "A change",
  accent: "of plans",
  korean: "부정 표현과 첫 복습",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Two events, one evening",
      blocks: [
        {"type": "bridge", "text": "Two people missed the same meeting. One stayed home by choice; the other had no time. Make the difference audible."},
        {type: "text", text: "Did B choose to miss the gathering, or was something in the way? Listen to the last two replies and identify the obstacle."},
        {"type": "exchange", register: {casual: [1, "아니, 못 갔어."], level: "해요체", note: "After 못 갔어요, the listener asks just 왜요? Keep 요 when asking this short follow-up in a polite conversation."}, "rows": [["A", "어제 모임에 갔어요?", "Did you go to the gathering yesterday?"], ["B", "아니요, 못 갔어요.", "No, I couldn’t go."], ["A", "왜요?", "Why?"], ["B", "시간이 없었어요.", "I didn’t have time."]]},
        {"type": "breakdown", "chunks": [["Subject", 1], ["Past predicate", 1]], "line": "시간이 없었어요.", "parts": ["시간 + 이 · time, subject", "없 + 었어요 · there was none"]},
        {"type": "tip", "title": "In conversation", "text": "Listen to 못 갔어요 and the reason that follows: 시간이 없었어요. What kept the speaker from going? Try giving the whole answer before your partner asks 왜요?"}
      ]
    },
    {
      label: "Pattern",
      title: "Choice or obstacle?",
      blocks: [
        {"type": "patternPeek", "label": "Choice, obstacle and past time", "formula": "안 가요 / 못 가요 / 가지 않았어요", "note": "못 can express inability. For a past report using long negation, put the past ending on 않다."},
        {
          type: "text",
          text: "Put 안 or 못 immediately before a simple verb. 안 denies that the action happens. 못 draws attention to a barrier. With an action like 공부하다, put the short negative between the noun and 해요. With a description like 피곤하다, keep it together and say 안 피곤해요."
        },
        {"type": "examples", "rows": [["오늘 안 가요.", "I’m not going today."], ["오늘 못 가요.", "I can’t go today."], ["공부 안 해요.", "I don’t study."], ["공부 못 해요.", "I can’t study."]]},
        {"type": "repair", "ask": "Your bus left before you arrived. Explain why you couldn’t go.", "answer": "버스를 놓쳐서 못 갔어요.", "why": "못 makes the obstacle explicit. 안 갔어요 simply says you didn’t go."}
      ]
    },
    {
      label: "In context",
      title: "Move the ending",
      blocks: [
        {"type": "text", "text": "In the long form add 지 to the stem. Put politeness and tense on 않다 or 못하다 at the end. For a mistaken identity use 아니다. For something missing use 없다."},
        {
          type: "examples",
          rows: [["가지 않아요.", "I don’t go."], ["가지 못해요.", "I can’t go."], ["가지 못했어요.", "I couldn’t go."], ["공부하지 않아요.", "I don’t study."], ["학생이 아니에요.", "I’m not a student."], ["시간이 없어요.", "I don’t have time."]]
        },
        {"type": "note", "title": "Word origins", "text": "모임 comes from 모이다 “to gather.” The ending ㅁ turns an action into a noun, much as it does in 받침."},
        {"type": "soundFocus", "words": ["못 갔어요"]},
        {"type": "contrast", "chinese": "Chinese 没去 reports an outcome; 没能去 adds the obstacle. Compare 안 갔어요 and 못 갔어요.", "japanese": "Compare 行かなかった and 行けなかった. In Korean, keep the past ending on 갔어요 and change 안 to 못."}
      ]
    },
    {
      label: "Try it",
      title: "What changed?",
      blocks: [
        {"type": "text", "text": "Try the first two situations. You choose to stay home today; yesterday the last bus had already left. Say “I’m not going” and “I couldn’t go” in Korean. Check each answer. Which situation calls for 못?"},
        {
          type: "practice",
          kind: "negation",
          rows: [
            ["Free evening", "You prefer to stay home.", "오늘 안 가요.", "I’m not going today. This can simply report a decision."],
            ["Last bus gone", "Transport prevented the trip.", "어제 못 갔어요.", "I couldn’t go yesterday. 못 makes the obstacle clear."],
            ["Class clash", "The class and gathering overlap.", "모임에 가지 못해요.", "I can’t attend the gathering. 못해요 carries the ending."],
            ["No time", "Explain yesterday’s absence.", "시간이 없었어요.", "I didn’t have time. Identify what was missing."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Play clips 1–3. Which two say that something prevented you from going? Which of those two refers to yesterday? Check the transcripts, then compare clips 1 and 4 as two ways to say you do not go."},
        {"type": "ear", "rows": [["안 가요", "not going"], ["못 가요", "can’t go"], ["못 갔어요", "couldn’t go"], ["가지 않아요", "do not go"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "어제 시간이 없어서 못 갔어요.", "ask": "Why did the speaker miss the outing?", "options": ["There was no bus.", "There was no time.", "They preferred to stay home."], "answer": 1, "why": "시간이 없어서 gives the reason. 못 갔어요 says they could not go."},
            {"clip": "오늘은 안 가요. 내일 갈 거예요.", "ask": "Which day should you expect the speaker?", "options": ["Today only.", "Both days.", "Tomorrow only."], "answer": 2, "why": "안 가요 rules out today. 내일 introduces the new plan."}
          ]
        },
        {"type": "frame", "line": "어제 ___ 안 했어요. ___ 때문에 못 갔어요.", "prompt": "Tell a classmate one choice and one obstacle. Answer their follow-up about yesterday."},
        {
          type: "task",
          followUp: "Change the reason and the day. Tell your friend why you cannot go and suggest another time.",
          prompt: "You missed a library visit yesterday. Leave a four-line message in Korean: introduce yourself as a student, say where you planned to go, explain why you could not go, and give a new day and time. Try 못 갔어요 for the missed visit.",
          answer: "저는 학생이에요. 어제 도서관에 갈 계획이었어요. 시간이 없어서 못 갔어요. 내일 세 시에 갈 거예요.",
          meaning: "I’m a student. I planned to go to the library yesterday. I couldn’t go because I didn’t have time. I’ll go tomorrow at three. Learn 갈 계획이었어요 as “I planned to go.”",
          criteria: ["I gave my role with a polite ending.", "I marked the destination and topic.", "I distinguished yesterday from tomorrow.", "I explained why I couldn’t go."]
        },
        {"type": "bridge", "text": "You’ve explained why a plan fell through. Next, ask the questions that uncover the missing details.", "next": true}
      ]
    }
  ],
  words: [
    ["안", "ordinary negation", "Core words", "Native Korean"],
    ["못", "inability", "Core words", "Native Korean"],
    ["모임", "gathering", "Core words", "From 모이다 · to gather"],
    ["시간", "time", "Core words", "時間"],
    ["약속", "appointment", "Core words", "約束"],
    ["바쁘다", "be busy", "Core words", "Native Korean"],
    ["가다", "go", "Core words", "Native Korean"],
    ["왜", "why", "Core words", "Native Korean"],
    ["어제", "yesterday", "In practice", "Use with a past event"],
    ["내일", "tomorrow", "In practice", "來日 · coming day"],
    ["아니다", "not be", "In practice", "Denies identification"],
    ["없다", "be absent", "In practice", "없어요"],
    ["계획", "plan", "In practice", "計劃 · plan"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Emphasize inability after the last bus left.", "options": ["안 갔어요.", "갔어요.", "못 갔어요."], "answer": 2, "why": "못 signals an obstacle."},
        {"ask": "Choose the short negative for “I don’t study.”", "options": ["공부 안 해요.", "안 공부 안 해요.", "공부 해요."], "answer": 0, "why": "Place 안 directly before 해요."},
        {"ask": "Write the long negative for “I couldn’t go.”", "options": ["가지 못했어요.", "가지 못해요.", "가지 않아요."], "answer": 0, "why": "못하다 carries the past tense here."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Correct 저는 학생이 없어요 to deny that you’re a student.", "options": ["저는 학생증이 없어요.", "저는 학생이 아니에요.", "저는 학생이에요."], "answer": 1, "why": "아니다 denies an identity."},
        {"ask": "You want to stay home. Which states your choice without implying a barrier?", "options": ["오늘 못 가요.", "오늘 가요.", "오늘 안 가요."], "answer": 2, "why": "안 simply negates the action."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Did you go to the gathering yesterday?", "I didn’t have time.", "No, I couldn’t go."],
          answer: 1,
          why: "In this exchange, “시간이 없었어요.” means “I didn’t have time.”",
          line: "시간이 없었어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Did you go to the gathering yesterday?” using 3 tiles. Start with 어제.",
          tiles: ["갔어요", "안", "어제", "모임에"],
          order: [2, 3, 0],
          solution: "어제 모임에 갔어요?",
          why: "어제 sets the time, 모임에 gives the destination and 갔어요 asks about a past trip."
        },
        {
          ask: "Build “I’m not going today.” using 3 tiles. Start with 오늘.",
          tiles: ["못", "오늘", "안", "가요"],
          order: [1, 2, 3],
          solution: "오늘 안 가요.",
          why: "안 before 가요 says that you aren’t going. The sentence leaves the reason open."
        },
        {"ask": "Build “I can’t go today.” using 3 tiles. Start with 오늘.", "tiles": ["가요", "안", "오늘", "못"], "order": [2, 3, 0], "solution": "오늘 못 가요.", "why": "못 before 가요 signals a barrier to going today."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “gathering”?", "options": ["안", "못", "모임"], "answer": 2, "why": "모임 means “gathering.” From 모이다 · to gather."},
        {"ask": "Which line expresses “I don’t have time.”?", "options": ["오늘 안 가요.", "오늘 못 가요.", "시간이 없어요."], "answer": 2, "why": "시간이 없어요. means “I don’t have time.” Pay attention to 없어요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["not going", "can’t go", "couldn’t go"],
          answer: 0,
          why: "안 가요 means “not going” here. Compare 못 가요 (“can’t go”).",
          line: "안 가요"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "모임 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=61519"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Answering negative questions", "https://korean.arts.ubc.ca/lesson-6-lesson-notes/6-7-answering-negative-questions/"]
  ]
})

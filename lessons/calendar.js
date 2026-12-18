// 새미 · Unit 09
window.HARU_LESSONS.push({
  scene: [["day", "요일", "weekday"], ["clock", "오후", "afternoon"], ["book", "수업", "class"]],
  id: "calendar",
  version: 1,
  number: "09",
  level: "Beginner",
  minutes: 25,
  title: "Dates, clocks",
  accent: "& appointments",
  korean: "날짜와 시간",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Friday’s timetable",
      blocks: [
        {"type": "bridge", "text": "Read one timetable twice: tell a friend when class starts, then tell them how long it lasts."},
        {type: "text", text: "You want to attend this class. Listen for when it starts and ends. How much time would you need to keep free that afternoon?"},
        {
          type: "exchange", register: {casual: [2, "몇 시에 끝나?"], level: "해요체", note: "In 몇 시에 끝나요?, the question is for the listener, but the thing that ends is the class. 요 marks politeness toward the person being asked."},
          rows: [["A", "수업이 몇 시에 시작해요?", "What time does class start?"], ["B", "오후 두 시 반에 시작해요.", "It starts at 2:30 p.m."], ["A", "몇 시에 끝나요?", "When does it finish?"], ["B", "네 시에 끝나요.", "It finishes at four."]]
        },
        {"type": "breakdown", "chunks": [["Time", 4], ["Predicate", 1]], "line": "오후 두 시 반에 시작해요.", "parts": ["오후 · in the afternoon", "두 · two", "시 · o’clock", "반 + 에 · at half past", "시작 + 해요 · starts"]},
        {"type": "tip", "title": "In conversation", "text": "The two answers end in 시작해요 and 끝나요. Which time would you write beside each verb on a timetable? Listen for 반 in 오후 두 시 반에."}
      ]
    },
    {
      label: "Pattern",
      title: "Set the clock",
      blocks: [
        {"type": "patternPeek", "label": "Clock time or duration?", "formula": "두 시 십 분 / 두 시부터 네 시까지", "note": "Read the hour first, then the minutes. For a span, say its starting and ending times with 부터 and 까지."},
        {"type": "text", "text": "Read year, month, then day. June and October are 유월 and 시월. Use native numbers for the hour, Sino-Korean for minutes. 반 adds half an hour. 오전 is before noon and 오후 is after noon."},
        {"type": "examples", "rows": [["유월 오일.", "June 5."], ["시월 이일.", "October 2."], ["오후 세 시 이십 분.", "3:20 p.m."], ["두 분이 오세요.", "Two guests are coming."], ["이 분 걸려요.", "It takes two minutes."]]},
        {"type": "repair", "ask": "Your class is tomorrow. Put 내일 into a natural invitation.", "answer": "내일 만나요.", "why": "Use 내일 directly. A clock time takes 에, as in 두 시에 만나요."}
      ]
    },
    {
      label: "In context",
      title: "A point or a span?",
      blocks: [
        {"type": "text", "text": "세 시 is three o’clock. 세 시간 is three hours. Attach 에 to a specific time or weekday. 오늘 and 내일 normally stand alone. Use 부터 for the beginning and 까지 for the end."},
        {"type": "examples", "rows": [["월요일에 만나요.", "Let’s meet on Monday."], ["내일 만나요.", "See you tomorrow."], ["두 시부터 네 시까지예요.", "It’s from two to four."], ["두 시간이에요.", "It’s two hours."]]},
        {"type": "note", "title": "Word origins", "text": "오전 (午前) and 오후 (午後) share 午 “noon.” 前 means before and 後 means after."},
        {"type": "soundFocus", "words": ["끝나요"]},
        {"type": "contrast", "chinese": "两点三十分 maps to 두 시 삼십 분. Switch number systems between the hour and minutes.", "japanese": "から and まで can mark the ends of a class period. For these Korean times, use 부터 and 까지."}
      ]
    },
    {
      label: "Try it",
      title: "Set a class time",
      blocks: [{"type": "text", "text": "Set the class to start at 2:30 p.m. and finish at 4:00 p.m. on Friday. Say the two times using 부터 and 까지. How long is the class? Give the duration using 시간, then reveal the answer. Try a different finish time."}, {"type": "practice", "kind": "calendar", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Listen to clips 1–4 and identify June and October. Check their spellings against the transcripts. Then play clip 5, 몇 시: listen to how the ㅅ in 시 sounds after 몇."},
        {"type": "ear", "rows": [["오월", "May"], ["유월", "June"], ["구월", "September"], ["시월", "October"], ["몇 시", "what time"], ["끝나요", "finishes"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "오후 두 시 반부터 네 시까지예요.", "ask": "How long should you keep free?", "options": ["One hour.", "Two hours.", "An hour and a half."], "answer": 2, "why": "두 시 반 is 2:30 and 네 시 is 4:00. The interval is ninety minutes."},
            {"clip": "금요일 오전 세 시가 아니라 오후 세 시예요.", "ask": "Which time should go in the calendar?", "options": ["Friday at 3 p.m.", "Friday at 3 a.m.", "Monday at 3 p.m."], "answer": 0, "why": "Listen to the correction: the day is Friday and the final time is 오후 세 시."}
          ]
        },
        {"type": "frame", "line": "___요일 ___ 시부터 ___ 시까지 수업이 있어요.", "prompt": "Give a real time span. Have a friend ask you for the starting time alone."},
        {
          type: "task",
          followUp: "Move the meeting half an hour later but keep the finish time. Say the new start time and duration.",
          prompt: "Invite someone to meet on a weekday. Choose a day and two clock times. Say when to meet, when you will finish, and how much time they should set aside. Use 시 for clock times and 시간 for a duration in hours.",
          answer: "금요일 오후 두 시 반에 만나요. 네 시까지예요. 한 시간 반이에요.",
          meaning: "Let’s meet at 2:30 p.m. on Friday. We’ll finish at four. It’s an hour and a half.",
          criteria: ["Did you specify a weekday, part of day, two clock times and the interval?"]
        },
        {"type": "bridge", "text": "You have a meeting time. Next, choose a place and explain the route.", "next": true}
      ]
    }
  ],
  words: [
    ["수업", "class", "Core words", "授業"],
    ["오전", "a.m.", "Core words", "午前"],
    ["오후", "p.m.", "Core words", "午後"],
    ["반", "half", "Core words", "半"],
    ["분", "minute", "Core words", "分"],
    ["요일", "day of the week", "Core words", "曜日"],
    ["시작하다", "start", "Core words", "始作 + 하다"],
    ["끝나다", "finish", "Core words", "Native Korean"],
    ["시", "hour of day", "In practice", "時 · time"],
    ["시간", "duration, hour", "In practice", "時間 · time interval"],
    ["월요일", "Monday", "In practice", "月曜日 · moon day"],
    ["유월", "June", "In practice", "六月 · special month reading"],
    ["시월", "October", "In practice", "十月 · special month reading"],
    ["부터", "from", "In practice", "Starting time"],
    ["까지", "until", "In practice", "Endpoint"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Say 3:20 p.m.", "options": ["오전 세 시 이십 분", "오후 세 시 이십 분", "오후 삼 시 스무 분"], "answer": 1, "why": "Use 오후, native hours and Sino-Korean minutes."},
        {"ask": "Which names June and October?", "options": ["육월, 십월", "유월, 시월", "오월, 구월"], "answer": 1, "why": "June and October have special month names."},
        {"ask": "Which means three hours of study?", "options": ["세 시", "세 시간", "삼 분"], "answer": 1, "why": "시간 measures duration."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Class runs from 2:30 to 4 p.m. How long is it?", "options": ["네 시", "한 시간 반", "두 시간"], "answer": 1, "why": "Ninety minutes is an hour and a half."},
        {"ask": "You need two minutes. Use the time counter.", "options": ["이 분", "두 분", "두 시"], "answer": 0, "why": "Use Sino-Korean 이 to count minutes."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["What time does class start?", "It finishes at four.", "It starts at 2:30 p.m."],
          answer: 1,
          why: "In this exchange, “네 시에 끝나요.” means “It finishes at four.”",
          line: "네 시에 끝나요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “It starts at 2:30 p.m.” using 5 tiles. Begin with 오후 두 시.",
          tiles: ["시작해요", "수업", "오후", "두", "시", "반에"],
          order: [2, 3, 4, 5, 0],
          solution: "오후 두 시 반에 시작해요.",
          why: "오후 sets the time of day. 두 시 반 means half past two and 에 marks the start time."
        },
        {
          ask: "Build “3:20 p.m.” using 5 tiles. Begin with 오후 세 시.",
          tiles: ["수업", "오후", "세", "시", "이십", "분"],
          order: [1, 2, 3, 4, 5],
          solution: "오후 세 시 이십 분.",
          why: "Use native 세 for the hour and Sino-Korean 이십 for the minutes. Keep 시 and 분 after their numbers."
        },
        {
          ask: "Build “What time does class start?” using 4 tiles. Begin with 수업이 몇.",
          tiles: ["시작해요", "수업", "수업이", "몇", "시에"],
          order: [2, 3, 4, 0],
          solution: "수업이 몇 시에 시작해요?",
          why: "수업이 names what starts. 몇 시에 asks at what time it happens."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “p.m.”?", "options": ["오후", "수업", "오전"], "answer": 0, "why": "오후 means “p.m..” 午後."},
        {"ask": "Which line expresses “It’s two hours.”?", "options": ["유월 오일.", "시월 이일.", "두 시간이에요."], "answer": 2, "why": "두 시간이에요. means “It’s two hours.” Pay attention to 시간이에요."},
        {"ask": "Which meaning best matches this form?", "options": ["May", "June", "September"], "answer": 0, "why": "오월 means “May” here. Compare 유월 (“June”).", "line": "오월"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "수업 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=64597"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["National Institute of Korean Language", "Reading month names", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=314905"]
  ]
})

// 새미 · Unit 18
window.HARU_LESSONS.push({
  scene: [["card", "워크숍", "workshop"], ["day", "금요일", "Friday"], ["clock", "세 시", "three o’clock"]],
  id: "reschedule",
  version: 1,
  number: "18",
  level: "Beginner",
  minutes: 30,
  title: "Change",
  accent: "the schedule",
  korean: "일정 변경과 안내",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A campus workshop",
      blocks: [
        {"type": "bridge", "text": "First negotiate a change with a classmate. Once you agree, send the professor a clear notice with the new time."},
        {type: "text", text: "Find the reason Friday is impossible. Then listen for three details: the replacement day, who will contact the professor and whether the room changes."},
        {
          type: "exchange", register: {casual: [3, "고마워. 장소는 같아."], level: "해요체 · 하십시오체", note: "A is speaking to a classmate in 연락드릴게요. The ending is a polite promise to the classmate. 교수님께 and 드리다 show respect for the professor who will receive the message. B uses the formal 감사합니다 to say thanks."},
          rows: [
            ["A", "금요일에는 수업이 있어서 못 가요.", "I can’t go on Friday because I have class."],
            ["B", "그럼 토요일로 바꿀까요?", "Then shall we move it to Saturday?"],
            ["A", "네, 제가 교수님께 연락드릴게요.", "Yes, I’ll contact the professor."],
            ["B", "감사합니다. 장소는 같아요.", "Thank you. The venue is the same."]
          ]
        },
        {"type": "breakdown", "chunks": [["Response", 1], ["Volunteer", 1], ["Recipient", 1], ["Promise", 1]], "line": "네, 제가 교수님께 연락드릴게요.", "parts": ["네 · yes", "제가 · I, the volunteer", "교수님 + 께 · to the professor", "연락드리 + ㄹ게요 · I’ll get in touch respectfully"]},
        {"type": "tip", "title": "In conversation", "text": "토요일로 바꿀까요? proposes a new day. 장소는 같아요 tells you what stays the same. Tell your partner which detail to change in the calendar."}
      ]
    },
    {
      label: "Pattern",
      title: "Negotiate with a peer",
      blocks: [
        {"type": "patternPeek", "label": "Negotiate, then announce", "formula": "금요일에서 토요일로 / 토요일에 시작합니다", "note": "로 points to the new day. Once the decision is settled, use an announcement ending and give the exact time."},
        {
          type: "text",
          text: "Professor Kim’s workshop is Friday at three in the reading room. Bring a student card. State the conflict, suggest Saturday instead and check the other person’s availability. 로 can mark the new option."
        },
        {
          type: "examples",
          rows: [["금요일에는 수업이 있어요.", "I have class on Friday."], ["토요일로 바꿀까요?", "Shall we change it to Saturday?"], ["토요일에 시간이 있어요?", "Are you free on Saturday?"], ["학생증을 가져가야 해요?", "Do I have to bring an ID?"]]
        },
        {"type": "repair", "ask": "The new time is settled. Send the professor a notice about the start time.", "answer": "모임은 토요일 오후 세 시에 시작합니다.", "why": "A question such as 바꿀까요? would reopen the decision. 시작합니다 reports what was agreed."}
      ]
    },
    {
      label: "In context",
      title: "Relay the news",
      blocks: [
        {
          type: "text",
          text: "Volunteer with ㄹ게요. Respect the professor as the recipient with 께 and 드리다. When you address the professor, report the confirmed time and place using formal endings. Keep the facts fixed."
        },
        {"type": "examples", "rows": [["친구한테 연락해요.", "I contact a friend."], ["교수님께 연락드려요.", "I contact the professor."], ["제가 연락드릴게요.", "I’ll get in touch."], ["장소는 같습니다.", "The location is the same."]]},
        {"type": "note", "title": "Word origins", "text": "연락 (連絡) means contact. Add 드리다 for a humble way of contacting someone. The two ㄹ sounds in [열락] are a pronunciation change."},
        {"type": "soundFocus", "words": ["연락"]},
        {"type": "contrast", "chinese": "Compare 改到星期六 with 토요일로 바꿔요. 로 follows the new day.", "japanese": "ご連絡します and 연락드리겠습니다 both suit a respectful offer to contact someone. Name the recipient with 께."}
      ]
    },
    {
      label: "Try it",
      title: "Send the right update",
      blocks: [
        {"type": "text", "text": "Choose the room already booked and a new day. With a classmate, explain the Friday conflict and propose that day. Now tell the professor the revised day, time and room in formal Korean. Reveal the notice after you try."},
        {"type": "practice", "kind": "reschedule", "rows": []}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Clips 1 and 2 share 연락. Which is a complete promise to contact someone respectfully? In clips 3 and 4, which ending suits a formal notice saying the venue is unchanged?"},
        {"type": "ear", "rows": [["연락", "contact"], ["연락드릴게요", "I’ll get in touch"], ["같아요", "is the same"], ["같습니다", "is the same · formal"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "모임은 일요일 오후 세 시로 바뀌었어요. 장소는 같아요.", "ask": "What should you change in the calendar?", "options": ["Move the meeting to Sunday at three; keep the room.", "Keep the day and change the room.", "Move the meeting to Saturday at three."], "answer": 0, "why": "일요일 오후 세 시 is the revised appointment. 장소는 같아요 confirms the venue stays the same."},
            {"clip": "제가 교수님께 연락드릴게요. 친구한테는 알려 주세요.", "ask": "Who will contact the professor?", "options": ["The listener.", "The friend.", "The speaker."], "answer": 2, "why": "제가 … 연락드릴게요 is a promise by the speaker. The request in the next sentence concerns the friend."}
          ]
        },
        {"type": "frame", "line": "___로 바꿀까요? 모임은 ___에 시작합니다.", "prompt": "Ask a classmate first. Then announce the agreed plan, including one detail that stays the same."},
        {
          type: "task",
          followUp: "This time the day stays the same but the room changes. Tell a classmate, then give the professor the update.",
          prompt: "Role-play a Friday clash. Tell a classmate why you cannot come, propose another day, and agree who will contact the professor. Then address the professor directly in two formal sentences: give the new day and time, and confirm the venue.",
          answer: "금요일에는 수업이 있어서 못 가요. 토요일로 바꿀까요? 네, 제가 교수님께 연락드릴게요. 교수님, 모임은 토요일 오후 세 시에 시작합니다. 장소는 같습니다.",
          meaning: "I have class on Friday. Shall we switch to Saturday? Yes, I’ll contact the professor. Professor, the meeting starts on Saturday at 3 p.m. The venue is unchanged.",
          criteria: ["I gave a reason.", "I confirmed the revised time.", "I kept the venue fixed.", "I honored the recipient and switched styles."]
        },
        {"type": "bridge", "text": "You can identify which details changed. Next, identify a particular object by describing it.", "next": true}
      ]
    }
  ],
  words: [
    ["일정", "schedule", "Core words", "日程"],
    ["장소", "venue", "Core words", "場所"],
    ["변경", "change", "Core words", "變更"],
    ["연락", "contact", "Core words", "連絡"],
    ["바꾸다", "change", "Core words", "Native Korean"],
    ["같다", "be the same", "Core words", "Descriptive predicate · 같아요"],
    ["금요일", "Friday", "Core words", "金曜日"],
    ["워크숍", "workshop", "Core words", "English loanword · workshop"],
    ["교수님", "professor", "In practice", "敎授 + 님"],
    ["토요일", "Saturday", "In practice", "土曜日"],
    ["모임", "meeting", "In practice", "From 모이다"],
    ["수업", "class", "In practice", "授業"],
    ["시작하다", "begin", "In practice", "始作 + 하다"],
    ["학생증", "student ID", "In practice", "學生證"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Propose moving a workshop to Saturday.", "options": ["토요일에 만났어요?", "토요일도 바빠요?", "토요일로 바꿀까요?"], "answer": 2, "why": "로 names the new option and ㄹ까요 asks for agreement."},
        {"ask": "Report formally that the venue is unchanged.", "options": ["장소는 같아요.", "장소는 같습니다.", "장소는 달라요."], "answer": 1, "why": "같습니다 conveys sameness with formal style."},
        {"ask": "Which marks the professor as recipient?", "options": ["교수님께서", "교수님께", "교수님을"], "answer": 1, "why": "께 marks the honored recipient. 께서 marks an honored subject."}
      ]
    },
    {
      name: "Context",
      items: [
        {
          ask: "You volunteer to contact the professor. Choose a commitment.",
          options: ["제가 교수님께 연락드릴게요.", "제가 교수님께 연락드렸어요.", "교수님이 연락하세요."],
          answer: 0,
          why: "드리다 honors the recipient and ㄹ게요 makes a promise."
        },
        {"ask": "Friday is impossible because of class. Which preserves that cause?", "options": ["수업이 있지만 갈 거예요.", "시간이 있어서 가요.", "수업이 있어서 못 가요."], "answer": 2, "why": "있어서 supplies a reason for 못 가요."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["I can’t go on Friday because I have class.", "Thank you. The venue is the same.", "Then shall we move it to Saturday?"],
          answer: 1,
          why: "In this exchange, “감사합니다. 장소는 같아요.” means “Thank you. The venue is the same.”",
          line: "감사합니다. 장소는 같아요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “I can’t go on Friday because I have class.” using 5 tiles. Begin with 금요일에는 수업이 있어서.",
          tiles: ["가요", "일정", "금요일에는", "수업이", "있어서", "못"],
          order: [2, 3, 4, 5, 0],
          solution: "금요일에는 수업이 있어서 못 가요.",
          why: "금요일에는 singles out Friday. 수업이 있어서 explains the conflict and 못 가요 gives the result."
        },
        {
          ask: "Build “Then shall we move it to Saturday?” using 3 tiles. Start with 그럼.",
          tiles: ["일정", "그럼", "토요일로", "바꿀까요"],
          order: [1, 2, 3],
          solution: "그럼 토요일로 바꿀까요?",
          why: "토요일 ends in ㄹ, so 로 marks the new day. 바꿀까요 invites agreement."
        },
        {
          ask: "Build “I have class on Friday.” using 3 tiles. Start with 금요일에는.",
          tiles: ["있어요", "일정", "금요일에는", "수업이"],
          order: [2, 3, 0],
          solution: "금요일에는 수업이 있어요.",
          why: "금요일에는 sets the day. 이 marks 수업 as the thing on the schedule."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “change”?", "options": ["일정", "장소", "변경"], "answer": 2, "why": "변경 means “change.” 變更."},
        {"ask": "Which line expresses “The location is the same.”?", "options": ["장소는 같습니다.", "금요일에는 수업이 있어요.", "토요일로 바꿀까요?"], "answer": 0, "why": "장소는 같습니다. means “The location is the same.” Pay attention to 같습니다."},
        {
          ask: "Which meaning best matches this form?",
          options: ["contact", "I’ll get in touch", "is the same"],
          answer: 0,
          why: "연락 means “contact” here. Compare 연락드릴게요 (“I’ll get in touch”).",
          line: "연락"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "연락 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=14013"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["National Institute of Korean Language", "Writing 연락드리다", "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=310843"]
  ]
})

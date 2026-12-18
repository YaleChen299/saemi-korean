// 새미 · Unit 15
window.HARU_LESSONS.push({
  scene: [["ticket", "표", "ticket"], ["day", "토요일", "Saturday"], ["card", "예매", "booking"]],
  id: "plans",
  version: 1,
  number: "15",
  level: "Beginner",
  minutes: 24,
  title: "Invitations",
  accent: "& promises",
  korean: "계획과 제안",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Outside the cinema",
      blocks: [
        {"type": "bridge", "text": "Buying a ticket can be a suggestion, a plan or a promise. Listen for who gets to decide."},
        {type: "text", text: "Who suggests the film, who suggests a time, and who takes responsibility for the tickets? Listen for the ending on the last line."},
        {
          type: "exchange", register: {casual: [0, "토요일에 같이 영화 볼까?"], level: "해요체", note: "볼까요? invites the other person to decide together. 제가 예매할게요 offers to take care of booking. Both are polite, but only the second commits the speaker to an action."},
          rows: [
            ["A", "토요일에 같이 영화 볼까요?", "Shall we see a movie together on Saturday?"],
            ["B", "좋아요. 몇 시에 볼까요?", "Sure. What time shall we go?"],
            ["A", "세 시는 어때요?", "How about three?"],
            ["B", "좋아요. 제가 예매할게요.", "Sounds good. I’ll book the tickets."]
          ]
        },
        {"type": "breakdown", "chunks": [["Volunteer", 1], ["Promise", 1]], "line": "제가 예매할게요.", "parts": ["저 + 가 → 제가 · I, the volunteer", "예매하 + ㄹ게요 · I’ll book the tickets"]},
        {"type": "tip", "title": "In conversation", "text": "When you hear 몇 시에 볼까요?, suggest your own time using the reply 세 시는 어때요? as a model. Then switch roles and respond to your partner’s suggestion."}
      ]
    },
    {
      label: "Pattern",
      title: "A plan or a question?",
      blocks: [
        {"type": "patternPeek", "label": "Who makes the decision?", "formula": "볼까요? / 볼 거예요 / 볼게요", "note": "Invite your partner to decide, report a plan, or make a personal commitment. A change of ending changes the listener’s job."},
        {"type": "text", "text": "Use ㄹ or 을 거예요 for a plan or prediction. A question ending in ㄹ까요 or 을까요 can invite a joint decision. With the weather it asks for a judgment. Let the context tell you which."},
        {"type": "examples", "rows": [["내일 갈 거예요.", "I plan to go tomorrow."], ["내일 비가 올 거예요.", "It’ll rain tomorrow."], ["같이 갈까요?", "Shall we go together?"], ["비가 올까요?", "Do you think it will rain?"]]},
        {"type": "repair", "ask": "Volunteer to book the tickets yourself.", "answer": "제가 표를 예매할게요.", "why": "제가 and 할게요 put the commitment on you. To describe a friend’s plan, use 예매할 거예요."}
      ]
    },
    {
      label: "In context",
      title: "Whose decision?",
      blocks: [
        {
          type: "text",
          text: "Ask a familiar peer about their preference with ㄹ래요 or 을래요. To volunteer in response to a need, use ㄹ게요 or 을게요. Promise something you can control. Use 예매 for advance ticket purchases and 예약 for a reservation."
        },
        {"type": "examples", "rows": [["뭐 먹을래요?", "What would you like to eat?"], ["저는 김밥을 먹을래요.", "I’d like gimbap."], ["제가 예약할게요.", "I’ll make the reservation."], ["제가 예매할게요.", "I’ll buy the tickets in advance."]]},
        {"type": "note", "title": "Word origins", "text": "예매 (豫買) combines “in advance” and “buy.” Compare 예약 (豫約), arranging something in advance."},
        {"type": "soundFocus", "words": ["갈게요"]},
        {"type": "contrast", "chinese": "一起去好吗 invites a decision; 我来订票吧 offers to take responsibility. Compare 갈까요? and 예매할게요.", "japanese": "行きましょうか invites a response, like 같이 갈까요? Follow your suggestion with a separate promise using 할게요."}
      ]
    },
    {
      label: "Try it",
      title: "Who takes the ticket?",
      blocks: [
        {"type": "text", "text": "Start with the ticket for Saturday and say your plan with 가다. Now choose the cues for suggesting and volunteering. Before revealing each answer, decide: am I asking what we should do, or offering to do it myself?"},
        {
          type: "practice",
          kind: "plans",
          rows: [
            ["Plan", "You have a ticket for Saturday.", "토요일에 갈 거예요.", "I plan to go on Saturday. You state a plan."],
            ["Suggest", "You want a joint decision.", "같이 갈까요?", "Shall we go together?"],
            ["Preference", "Ask a close friend what they want.", "같이 갈래요?", "Would you like to go together?"],
            ["Volunteer", "Someone has to go to the box office.", "제가 갈게요.", "I’ll go. You take the job."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "In clips 1 and 2, which speaker invites a decision and which makes a commitment? Open the transcripts and compare 갈까요 with 갈게요. Repeat the contrast using 예매하다."},
        {"type": "ear", "rows": [["갈까요", "shall we go?"], ["갈게요", "I’ll go"], ["예매할게요", "I’ll buy tickets"], ["갈 거예요", "plan to go"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "토요일에 같이 영화 볼까요? 표는 제가 예매할게요.", "ask": "What has the speaker offered to do?", "options": ["Choose the film alone.", "Ask the listener to buy the tickets.", "Book the tickets."], "answer": 2, "why": "볼까요 invites a decision about the outing. 제가 예매할게요 is the speaker’s own commitment."},
            {"clip": "세 시는 어려워요. 네 시에 만날까요?", "ask": "What reply would accept the suggested time?", "options": ["“See you at four.”", "“See you at three.”", "“Let’s decide on a place.”"], "answer": 0, "why": "Three is difficult for the speaker. The suggestion ends with 네 시에 만날까요?"}
          ]
        },
        {"type": "frame", "line": "___에 갈까요? 제가 ___할게요.", "prompt": "Invite a friend out and take responsibility for one part of the plan."},
        {
          type: "task",
          followUp: "Your friend has already bought the tickets. Suggest a meeting place and offer to do something else.",
          prompt: "Play both friends. Invite the other person to an outing, have them propose a time, agree, then volunteer for one job such as booking the tickets. Give each turn in Korean before opening the model.",
          answer: "같이 영화 볼까요? 네, 네 시는 어때요? 좋아요. 제가 예매할게요.",
          meaning: "Shall we see a film together? Sure, how about four? Sounds good. I’ll get the tickets.",
          criteria: ["Did the listener have a chance to choose before someone made a commitment?"]
        },
        {"type": "bridge", "text": "You’ve made a promise. Next, connect it to the reason behind it.", "next": true}
      ]
    }
  ],
  words: [
    ["계획", "plan", "Core words", "計劃"],
    ["영화", "film", "Core words", "映畫"],
    ["토요일", "Saturday", "Core words", "土曜日"],
    ["예약", "reservation", "Core words", "豫約"],
    ["예매", "advance ticket purchase", "Core words", "豫買"],
    ["같이", "together", "Core words", "같 + 이 · pronounced 가치"],
    ["어때요", "how about it", "Core words", "Polite form of 어떻다"],
    ["표", "ticket", "In practice", "票"],
    ["보다", "watch", "In practice", "영화 볼까요?"],
    ["제가", "I as subject", "In practice", "저 + 가"],
    ["비", "rain", "In practice", "비가 와요"],
    ["먹다", "eat", "In practice", "먹을래요"],
    ["갈게요", "I’ll go", "In practice", "가 + ㄹ게요"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Suggest eating together.", "options": ["같이 먹을까요?", "같이 먹었어요?", "같이 먹어요."], "answer": 0, "why": "을까요 invites a joint decision in question form."},
        {"ask": "Volunteer to buy the tickets in advance.", "options": ["제가 예매할게요.", "제가 예매했어요.", "같이 볼까요?"], "answer": 0, "why": "ㄹ게요 commits the speaker to a task."},
        {"audioBeforeAnswer": "none", "ask": "Choose the standard written promise.", "options": ["갈께요", "갈게요", "갈까요"], "answer": 1, "why": "Write 게 even though you hear [께]."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Which is a prediction about rain?", "options": ["비가 올 거예요.", "비가 왔어요.", "비가 와요?"], "answer": 0, "why": "The future expression can predict weather."},
        {"ask": "Ask a friend what they would prefer to eat.", "options": ["뭐 먹을래요?", "뭐 먹었어요?", "뭐 먹고 있어요?"], "answer": 0, "why": "을래요 asks about their preference."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Shall we see a movie together on Saturday?", "Sounds good. I’ll book the tickets.", "Sure. What time shall we go?"],
          answer: 1,
          why: "In this exchange, “좋아요. 제가 예매할게요.” means “Sounds good. I’ll book the tickets.”",
          line: "좋아요. 제가 예매할게요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Shall we see a movie together on Saturday?” using 4 tiles. Begin with 토요일에 같이.",
          tiles: ["볼까요", "계획", "토요일에", "같이", "영화"],
          order: [2, 3, 4, 0],
          solution: "토요일에 같이 영화 볼까요?",
          why: "토요일에 gives the day and 같이 includes the listener. 볼까요 invites them to see the movie."
        },
        {
          ask: "Build “It’ll rain tomorrow.” using 4 tiles. Begin with 내일 비가.",
          tiles: ["계획", "내일", "비가", "올", "거예요"],
          order: [1, 2, 3, 4],
          solution: "내일 비가 올 거예요.",
          why: "비가 is the subject. 올 거예요 predicts rain, with a space before 거예요."
        },
        {"ask": "Build “How about three?” using 3 tiles. Start with 세.", "tiles": ["어때요", "계획", "세", "시는"], "order": [2, 3, 0], "solution": "세 시는 어때요?", "why": "세 시는 presents three as the proposed time. 어때요 asks what the other person thinks."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “Saturday”?", "options": ["계획", "토요일", "영화"], "answer": 1, "why": "토요일 means “Saturday.” 土曜日."},
        {
          ask: "Which line expresses “I’ll buy the tickets in advance.”?",
          options: ["내일 갈 거예요.", "제가 예매할게요.", "내일 비가 올 거예요."],
          answer: 1,
          why: "제가 예매할게요. means “I’ll buy the tickets in advance.” Pay attention to 예매할게요."
        },
        {
          ask: "Which meaning best matches this form?",
          options: ["shall we go?", "I’ll go", "I’ll buy tickets"],
          answer: 0,
          why: "갈까요 means “shall we go?” here. Compare 갈게요 (“I’ll go”).",
          line: "갈까요"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "계획 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=23324"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Volunteering and commitments", "https://korean.arts.ubc.ca/lesson-14-lesson-notes/14-6-immediate-futures-in-%EC%9C%BC%E3%84%B9%EA%BB%98%EC%9A%94/"],
    ["Korean Language and Culture · UBC", "Suggestions", "https://korean.arts.ubc.ca/lesson-12-lesson-notes/12-4-suggestions-and-tentative-questions-with-%EC%9C%BC%E3%84%B9%EA%B9%8C%EC%9A%94/"]
  ]
})

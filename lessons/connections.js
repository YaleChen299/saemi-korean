// 새미 · Unit 16
window.HARU_LESSONS.push({
  scene: [["umbrella", "우산", "umbrella"], ["shop", "카페", "café"], ["book", "공부", "study"]],
  id: "connections",
  version: 1,
  number: "16",
  level: "Beginner",
  minutes: 27,
  title: "Events",
  accent: "& reasons",
  korean: "연결 표현과 이유",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A rainy study day",
      blocks: [
        {"type": "bridge", "text": "Two events can happen in order, or one can explain the other. Choose the link before joining the sentences."},
        {type: "text", text: "Why did the speaker miss yesterday’s outing? What makes today different? Listen for the reason before each main verb."},
        {
          type: "exchange", register: {casual: [0, "어제 왜 못 왔어?"], level: "해요체", note: "어제 왜 못 왔어요? asks why the listener couldn’t come. In the reply 일이 많아서 못 갔어요, the reason leads into a polite ending on the final verb."},
          rows: [
            ["A", "어제 왜 못 왔어요?", "Why couldn’t you come yesterday?"],
            ["B", "일이 많아서 못 갔어요.", "I couldn’t go because I had a lot of work."],
            ["A", "오늘은 어때요?", "How about today?"],
            ["B", "오늘은 시간이 있으니까 같이 가요.", "I have time today, so let’s go together."]
          ]
        },
        {"type": "breakdown", "chunks": [["Reason", 2], ["Result", 2]], "line": "일이 많아서 못 갔어요.", "parts": ["일 + 이 · work, subject", "많 + 아서 · because there was a lot", "못 · could not", "가 + 았어요 · went"]},
        {"type": "tip", "title": "In conversation", "text": "The classmate who was there asks 왜 못 왔어요? (“Why couldn’t you come?”). The other replies 못 갔어요 (“I couldn’t go”). Retell both sides and switch between 오다 and 가다 as you change roles."}
      ]
    },
    {
      label: "Pattern",
      title: "Add or contrast",
      blocks: [
        {"type": "patternPeek", "label": "Choose a connection", "formula": "-고 · -지만 · -아/어서 · -(으)니까", "note": "Read the two clauses separately first. Are you adding, contrasting, explaining an outcome or giving a reason for a suggestion?"},
        {
          type: "text",
          text: "Attach 고 to a stem to link events. In this example only the final predicate marks past time. With 지만 you lead the listener to expect a contrast. Try switching the link and notice how the same facts feel different."
        },
        {"type": "examples", "rows": [["커피를 마시고 책을 읽었어요.", "I drank coffee and read a book."], ["비싸지만 맛있어요.", "It’s expensive but delicious."], ["싸지만 멀어요.", "It’s cheap but far away."]]},
        {"type": "repair", "ask": "Give a reason and then suggest going together.", "answer": "시간이 있으니까 같이 가요.", "why": "Here 같이 가요 is an invitation. Use 있으니까 to lead into it."}
      ]
    },
    {
      label: "In context",
      title: "A sequence or a reason?",
      blocks: [
        {
          type: "text",
          text: "Reuse the vowel choices from Unit 01 before 서. 가서 can set up the location for the next action. 피곤해서 gives a cause. To give a reason for a suggestion or instruction, try 니까 after a vowel or 으니까 after most consonants."
        },
        {"type": "examples", "rows": [["카페에 가서 공부해요.", "I go to the café and study there."], ["피곤해서 쉬어요.", "I rest because I’m tired."], ["비가 오니까 우산을 가져가세요.", "It’s raining, so take an umbrella."]]},
        {"type": "note", "title": "Word origins", "text": "피곤하다 combines 疲困 “fatigue” with 하다. Replace 하다 with 해서 to give tiredness as a reason."},
        {"type": "soundFocus", "words": ["많아서"]},
        {"type": "contrast", "chinese": "因为……所以…… marks a reason in Chinese. In Korean the connector sits at the end of the reason clause.", "japanese": "Compare 忙しくて行けなかった with 바빠서 못 갔어요. Hear the past ending on the final Korean verb."}
      ]
    },
    {
      label: "Try it",
      title: "Link the panels",
      blocks: [
        {"type": "text", "text": "Choose the sequence cue, then the reason cue. Use the same rain and café visit twice: first list the events, then say the rain explains the visit. Reveal both lines. For the suggestion cue, give a reason before inviting your friend to study."},
        {
          type: "practice",
          kind: "connections",
          rows: [
            ["Sequence", "Rain, then a stop indoors", "비가 오고 카페에 가요.", "It rains and I go to a café. 고 lists events without stating a cause."],
            ["Reason", "Rain sends you inside", "비가 와서 카페에 가요.", "I go to a café because it’s raining."],
            ["Contrast", "Despite the rain", "비가 오지만 걸어요.", "It’s raining but I walk."],
            ["Suggestion", "Your friend arrives", "비가 오니까 같이 공부해요.", "Since it’s raining, let’s study together."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "In clips 1–4, identify the verb behind each form: 가다, 오다, 먹다 or 하다. Open the transcripts, then finish one of the forms with a main action to make a sentence."},
        {"type": "ear", "rows": [["가서", "go and …"], ["와서", "come and …"], ["먹어서", "because of eating"], ["해서", "by doing"], ["많아서", "because there is a lot"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "비가 와서 카페에 갔어요. 비싸지만 조용했어요.", "ask": "Why did the speaker go to the café?", "options": ["The prices were low.", "It was raining.", "A friend worked there."], "answer": 1, "why": "비가 와서 gives the reason. 비싸지만 introduces the later contrast between price and quiet."},
            {"clip": "오늘은 시간이 있으니까 같이 공부해요.", "ask": "What is the speaker proposing?", "options": ["Study together today.", "Explain why yesterday was busy.", "Study alone tomorrow."], "answer": 0, "why": "시간이 있으니까 gives a reason for the invitation. 같이 공부해요 is what the speaker wants to do together."}
          ]
        },
        {"type": "frame", "line": "어제 ___아서/어서 못 갔어요. 오늘은 ___니까 같이 가요.", "prompt": "Explain yesterday’s absence and give a reason for a new invitation today."},
        {
          type: "task",
          followUp: "You now have little time. Change the final suggestion and its reason so they fit the new situation.",
          prompt: "Tell a friend about an outing in three lines. Explain why you went somewhere, contrast two things about the place, then give a reason for a suggestion. Choose your own place and details.",
          answer: "비가 와서 카페에 갔어요. 비싸지만 조용해요. 시간이 있으니까 같이 공부해요.",
          meaning: "I went to the café because it rained. It’s expensive but quiet. Since we have time, let’s study together.",
          criteria: ["Which ending supplies a reason for a past action and which supports a proposal?"]
        },
        {"type": "bridge", "text": "You can join a reason to an action. Next, say what is allowed if a condition holds.", "next": true}
      ]
    }
  ],
  words: [
    ["일", "work", "Core words", "Native Korean"],
    ["많다", "be numerous", "Core words", "Native Korean"],
    ["피곤하다", "be tired", "Core words", "疲困 + 하다"],
    ["쉬다", "rest", "Core words", "Native Korean"],
    ["우산", "umbrella", "Core words", "雨傘"],
    ["가져가다", "take along", "Core words", "Native Korean"],
    ["비싸다", "be expensive", "Core words", "Native Korean"],
    ["멀다", "be far", "Core words", "Native Korean"],
    ["가다", "go", "In practice", "가서"],
    ["오다", "come", "In practice", "와서"],
    ["먹다", "eat", "In practice", "먹어서"],
    ["시간", "time", "In practice", "時間"],
    ["비", "rain", "In practice", "비가 와요"],
    ["맛있다", "be delicious", "In practice", "맛 + 있다"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Express contrast between price and taste.", "options": ["비싸지만 맛있어요.", "비싸서 맛있어요.", "비싸고 맛있어요."], "answer": 0, "why": "지만 signals that the second fact contrasts with the first."},
        {"ask": "Give tiredness as the reason for resting.", "options": ["피곤하지만 쉬어요.", "피곤하고 쉬어요.", "피곤해서 쉬어요."], "answer": 2, "why": "하다 becomes 해서 when followed by this causal ending."},
        {"ask": "Complete 비가 __ 우산을 가져가세요 with the reason ending from this unit.", "options": ["오지만", "오고", "오니까"], "answer": 2, "why": "니까 supports advice or instructions here."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Which line means “I go to a café and study there”?", "options": ["카페에 가서 공부해요.", "카페에서 공부하고 집에 가요.", "카페에 가지만 공부 안 해요."], "answer": 0, "why": "가서 sets up the location for studying."},
        {
          ask: "Two actions happened yesterday. Put the past ending on the final predicate only.",
          options: ["마셨고 읽어요.", "마시고 읽어요.", "마시고 읽었어요."],
          answer: 2,
          why: "고 joins the stems and 었어요 marks the shared past here."
        },
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Why couldn’t you come yesterday?", "I couldn’t go because I had a lot of work.", "I have time today, so let’s go together."],
          answer: 2,
          why: "In this exchange, “오늘은 시간이 있으니까 같이 가요.” means “I have time today, so let’s go together.”",
          line: "오늘은 시간이 있으니까 같이 가요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “I have time today, so let’s go together.” using 5 tiles. Begin with 오늘은 시간이 있으니까.",
          tiles: ["가요", "일", "오늘은", "시간이", "있으니까", "같이"],
          order: [2, 3, 4, 5, 0],
          solution: "오늘은 시간이 있으니까 같이 가요.",
          why: "있으니까 gives a reason for suggesting an action. 같이 가요 is the invitation."
        },
        {
          ask: "Build “Why couldn’t you come yesterday?” using 4 tiles. Begin with 어제 왜.",
          tiles: ["일", "어제", "왜", "못", "왔어요"],
          order: [1, 2, 3, 4],
          solution: "어제 왜 못 왔어요?",
          why: "왜 asks for the reason. Put 못 before the past form 왔어요 to ask what prevented the visit."
        },
        {
          ask: "Build “I couldn’t go because I had a lot of work.” using 4 tiles. Begin with 일이 많아서.",
          tiles: ["갔어요", "일", "일이", "많아서", "못"],
          order: [2, 3, 4, 0],
          solution: "일이 많아서 못 갔어요.",
          why: "일이 많아서 gives the cause. 못 갔어요 names the missed trip."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “be tired”?", "options": ["일", "많다", "피곤하다"], "answer": 2, "why": "피곤하다 means “be tired.” 疲困 + 하다."},
        {
          ask: "Which line expresses “It’s raining, so take an umbrella.”?",
          options: ["커피를 마시고 책을 읽었어요.", "비가 오니까 우산을 가져가세요.", "비싸지만 맛있어요."],
          answer: 1,
          why: "비가 오니까 우산을 가져가세요. means “It’s raining, so take an umbrella.” Pay attention to 가져가세요."
        },
        {
          ask: "Which meaning best matches this form?",
          options: ["come and …", "go and …", "because of eating"],
          answer: 1,
          why: "가서 means “go and …” here. Compare 와서 (“come and …”).",
          line: "가서"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "피곤하다 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=60291"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

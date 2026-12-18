// 새미 · Unit 22
window.HARU_LESSONS.push({
  scene: [["hill", "등산", "hiking"], ["sky", "날씨", "weather"], ["camera", "사진", "photo"]],
  id: "experience",
  version: 1,
  number: "22",
  level: "Beginner",
  minutes: 24,
  title: "A first",
  accent: "experience",
  korean: "시도와 경험",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  dialogueSenses: {"가": "가다"},
  sections: [
    {
      label: "Conversation",
      title: "An autumn photo album",
      blocks: [
        {"type": "bridge", "text": "A hiking photo can start two different conversations: what happened on that trip, and whether you’ve ever tried hiking."},
        {type: "text", text: "Has the speaker hiked in Korea? Listen for the answer and the advice that follows. When will the speaker check the weather?"},
        {
          type: "exchange", register: {casual: [0, "한국에서 등산해 본 적이 있어?"], level: "해요체", note: "가 보세요 offers the listener a polite suggestion to try hiking. 확인할게요 is the other speaker’s own promise to check the weather. Say each line from the right person’s point of view."},
          rows: [
            ["A", "한국에서 등산해 본 적이 있어요?", "Have you ever gone hiking in Korea?"],
            ["B", "아니요, 아직 없어요.", "No, not yet."],
            ["A", "그럼 가을에 한번 가 보세요.", "Then try going in the fall."],
            ["B", "좋아요. 가기 전에 날씨를 확인할게요.", "Good idea. I’ll check the weather before going."]
          ]
        },
        {"type": "breakdown", "chunks": [["Location", 1], ["Past experience", 4]], "line": "한국에서 등산해 본 적이 있어요?", "parts": ["한국 + 에서 · in Korea", "등산하 + 여 → 등산해 · hike", "보 + ㄴ · having tried", "적 + 이 · occasion, subject", "있어요 · have you ever"]},
        {"type": "tip", "title": "In conversation", "text": "In 가을에 한번 가 보세요, the speaker suggests trying a hike in autumn. Say it as a friendly recommendation. If you were counting exactly one trip, you would write 한 번."}
      ]
    },
    {
      label: "Pattern",
      title: "Look or try?",
      blocks: [
        {"type": "patternPeek", "label": "Try, remember or sequence", "formula": "해 보세요 / 해 본 적이 있어요 / 하기 전에", "note": "Use 보세요 to invite a try and 본 적이 있어요 to talk about experience. Before an action, use its stem with 기 전에."},
        {"type": "text", "text": "보다 on its own means see or watch. After an action in 아 or 어 form it can mean “try.” Use 보세요 to suggest an experiment. The past form 봤어요 reports a trial."},
        {"type": "examples", "rows": [["영화를 봐요.", "I watch a film."], ["먹어 보세요.", "Try eating it."], ["먹어 봤어요.", "I’ve tried eating it."], ["입어 보세요.", "Try it on."], ["한번 해 보세요.", "Give it a try."]]},
        {"type": "repair", "ask": "Ask about someone’s hiking experience without naming a particular trip.", "answer": "등산해 본 적이 있어요?", "why": "본 적이 있어요 asks whether the experience has occurred at least once."}
      ]
    },
    {
      label: "In context",
      title: "A visit or an experience?",
      blocks: [
        {
          type: "text",
          text: "Use the completed modifier ㄴ or 은 before 적이 있어요 to ask about a past experience. A plain past can report a particular event. Use 기 전에 for something you do before the event, and ㄴ or 은 후에 for something you do afterward."
        },
        {
          type: "examples",
          rows: [["어제 갔어요.", "I went yesterday."], ["가 본 적이 있어요?", "Have you ever been?"], ["가기 전에 날씨를 확인해요.", "I check the weather before going."], ["등산한 후에 쉬어요.", "I rest after hiking."], ["한 번 갔어요.", "I went once."]]
        },
        {"type": "note", "title": "Word origins", "text": "등산 (登山) is literally “ascend” plus “mountain.” Add 하다 to name the activity as a verb."},
        {"type": "soundFocus", "words": ["먹어 봤어요"]},
        {"type": "contrast", "chinese": "试试看 invites an attempt. 以前试过 asks about experience. Compare 해 보세요 and 해 본 적이 있어요? in those two situations.", "japanese": "Compare やってみる with 해 보다 and したことがある with 한 적이 있다. One invites a try; the other describes an experience."}
      ]
    },
    {
      label: "Try it",
      title: "Fill the photo album",
      blocks: [{"type": "text", "text": "Select the wish list, then the photo album. Ask a question for each: do you want to hike, or have you ever hiked? Next decide whether checking the weather or resting after the hike comes first. Check and say the two actions in order."}, {"type": "practice", "kind": "experience", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Compare clips 1 and 2. Which could be a reply meaning “I tried eating it”? Open the transcript and find the part that adds the idea of trying. Use it with another action."},
        {"type": "ear", "rows": [["먹어", "eat"], ["먹어 봤어요", "tried eating"], ["적이", "occasion + subject"], ["확인할게요", "I’ll check"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "한국에서 등산해 본 적은 없어요. 가을에 한번 가 보고 싶어요.", "ask": "What is true of the speaker?", "options": ["They hiked in Korea last autumn.", "They want to try hiking in Korea for the first time.", "They never want to hike."], "answer": 1, "why": "적은 없어요 says there is no past experience. 가 보고 싶어요 expresses a wish to try."},
            {"clip": "등산하기 전에 날씨를 확인하고 등산한 후에 쉬어요.", "ask": "When does the speaker check the weather?", "options": ["Before the hike.", "While resting afterwards.", "After reaching the top."], "answer": 0, "why": "전에 puts the weather check before hiking. 후에 introduces the rest afterwards."}
          ]
        },
        {"type": "frame", "line": "___해 본 적이 있어요. 다음에는 ___고 싶어요.", "prompt": "Describe one experience, then name something new you want to try."},
        {
          type: "task",
          followUp: "Give the opposite answer this time. Change your follow-up so it makes sense for this friend.",
          prompt: "Ask a friend whether they have ever done an activity you choose. Play their part too: if they say no, suggest a first try; if they say yes, ask about the last time. Include something to do before or after the activity.",
          answer: "한국에서 등산해 본 적이 있어요? 아직 없어요. 그럼 가을에 한번 가 보세요. 가기 전에 날씨를 확인하세요.",
          meaning: "Have you hiked in Korea? Not yet. Then try going in autumn. Check the weather before you go.",
          criteria: ["Did your follow-up fit the answer and specify when to check the weather?"]
        },
        {"type": "bridge", "text": "You’ve heard these endings in conversation. Next, predict what happens where their sounds meet.", "next": true}
      ]
    }
  ],
  words: [
    ["등산", "hiking", "Core words", "登山"],
    ["가을", "autumn", "Core words", "Native Korean"],
    ["날씨", "weather", "Core words", "Native Korean"],
    ["확인하다", "check", "Core words", "確認 + 하다"],
    ["경험", "experience", "Core words", "經驗"],
    ["처음", "first time", "Core words", "At the start or for the first time"],
    ["전", "before", "Core words", "前"],
    ["후", "after", "Core words", "後"],
    ["적", "occasion", "In practice", "Bound noun in 본 적"],
    ["한번", "give it a try", "In practice", "Softens a suggestion"],
    ["한 번", "once", "In practice", "한 + counter 번"],
    ["먹다", "eat", "In practice", "먹어 보다"],
    ["입다", "put on", "In practice", "입어 보다"],
    ["보다", "see", "In practice", "Also an auxiliary meaning try"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Invite someone to try on a coat. Use 입다.", "options": ["입어 봤어요.", "입고 있어요.", "입어 보세요."], "answer": 2, "why": "어 보세요 invites a trial."},
        {"ask": "Say “before going.”", "options": ["간 후에", "가기 전에", "가는 적"], "answer": 1, "why": "기 turns the action into the reference event for 전에."},
        {"ask": "Refer to the time after hiking.", "options": ["등산한 후에", "등산하기 전에", "등산할 수 있어요"], "answer": 0, "why": "한 presents hiking as completed before the next action."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Ask about lifetime experience.", "options": ["어제 갔어요?", "가 본 적이 있어요?", "내일 갈까요?"], "answer": 1, "why": "본 적 asks if there has ever been such an occasion."},
        {"ask": "Which phrase counts exactly one visit?", "options": ["한번 가 보세요.", "자주 가요.", "한 번 갔어요."], "answer": 2, "why": "Separate 한 and 번 for the literal count."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Have you ever gone hiking in Korea?", "No, not yet.", "Good idea. I’ll check the weather before going."],
          answer: 2,
          why: "In this exchange, “좋아요. 가기 전에 날씨를 확인할게요.” means “Good idea. I’ll check the weather before going.”",
          line: "좋아요. 가기 전에 날씨를 확인할게요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Have you ever gone hiking in Korea?” using 5 tiles. Begin with 한국에서 등산해 본.",
          tiles: ["있어요", "등산", "한국에서", "등산해", "본", "적이"],
          order: [2, 3, 4, 5, 0],
          solution: "한국에서 등산해 본 적이 있어요?",
          why: "한국에서 locates the activity. 등산해 본 modifies 적, an occasion. 적이 있어요 asks whether one exists."
        },
        {
          ask: "Build “Then try going in the fall.” using 5 tiles. Begin with 그럼 가을에 한번.",
          tiles: ["등산", "그럼", "가을에", "한번", "가", "보세요"],
          order: [1, 2, 3, 4, 5],
          solution: "그럼 가을에 한번 가 보세요.",
          why: "가을에 gives the season. 한번 가 보세요 suggests trying a visit."
        },
        {
          ask: "Build “Have you ever been?” using 4 tiles. Begin with 가 본.",
          tiles: ["있어요", "등산", "가", "본", "적이"],
          order: [2, 3, 4, 0],
          solution: "가 본 적이 있어요?",
          why: "가 본 describes the experience of going. 적이 있어요 asks if this has ever happened."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “weather”?", "options": ["등산", "날씨", "가을"], "answer": 1, "why": "날씨 means “weather.” Native Korean."},
        {"ask": "Which line expresses “I went once.”?", "options": ["한 번 갔어요.", "영화를 봐요.", "먹어 보세요."], "answer": 0, "why": "한 번 갔어요. means “I went once.” Pay attention to 갔어요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["tried eating", "eat", "occasion + subject"],
          answer: 1,
          why: "먹어 means “eat” here. Compare 먹어 봤어요 (“tried eating”).",
          line: "먹어"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "경험 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=26087"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

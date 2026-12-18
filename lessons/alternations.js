// 새미 · Unit 04
window.HARU_LESSONS.push({
  scene: [["tree", "공원", "park"], ["note", "음악", "music"], ["sky", "춥다", "cold"]],
  id: "alternations",
  version: 1,
  number: "04",
  level: "Beginner",
  minutes: 30,
  title: "When stems",
  accent: "change",
  korean: "불규칙 활용과 어간의 변화",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "A cold walk in the park",
      blocks: [
        {"type": "bridge", "text": "You know 어요. Why does it give 들어요 with 듣다 but 받아요 with 받다? Compare two verbs with the same final letter."},
        {type: "text", text: "B talks about listening to music and feeling cold. Listen for 들어요 and 추워요. Later you will work back from these everyday forms to 듣다 and 춥다."},
        {
          type: "exchange", register: {casual: [0, "매일 공원에서 걸어?"], level: "해요체", note: "Compare 걸어요? and 들어요. The stems change, but both speakers keep the polite 요 ending while talking about their routines."},
          rows: [["A", "매일 공원에서 걸어요?", "Do you walk in the park every day?"], ["B", "네, 음악도 들어요.", "Yes, I listen to music too."], ["A", "오늘은 추워요?", "Is it cold today?"], ["B", "네, 조금 추워요.", "Yes, a little."]]
        },
        {"type": "breakdown", "chunks": [["Response", 1], ["Added item", 1], ["Predicate", 1]], "line": "네, 음악도 들어요.", "parts": ["네 · yes", "음악 + 도 · music too", "듣 + 어요 → 들어요 · listen"]},
        {"type": "tip", "title": "In conversation", "text": "In 음악도 들어요, 들어요 means “I listen.” To look it up, use 듣다. Try the same with 걸어요 in the first question: its dictionary form is 걷다."}
      ]
    },
    {
      label: "Pattern",
      title: "Check the next sound",
      blocks: [
        {"type": "patternPeek", "label": "Does this stem change?", "formula": "듣다 + -어요 → 들어요 / 받다 + -아요 → 받아요", "note": "The final ㄷ alone cannot predict the polite form. Learn each verb with an example; then put a different ending on the same stem."},
        {
          type: "text",
          text: "Before a vowel ending, ㄷ in 듣다 and 걷다 (walk) becomes ㄹ. With 고 it stays written ㄷ. Compare regular 받다 and 닫다. For some ㅂ stems, ㅂ becomes 우 or 오. For some ㅅ stems it drops. Learn one reliable pair per verb."
        },
        {
          type: "examples",
          rows: [
            ["듣고 있어요.", "I’m listening."],
            ["음악을 들어요.", "I listen to music."],
            ["받아요.", "I receive it."],
            ["닫아요.", "I close it."],
            ["추워요.", "It’s cold."],
            ["도와요.", "I help."],
            ["입어요.", "I put it on."],
            ["지어요.", "I build it."],
            ["웃어요.", "I smile."]
          ]
        },
        {"type": "repair", "ask": "Use 듣다 to say what you listen to.", "answer": "음악을 들어요.", "why": "Learn 듣다 with 들어요. For comparison, 받다 keeps its ㄷ in 받아요."}
      ]
    },
    {
      label: "In context",
      title: "Look one block back",
      blocks: [
        {
          type: "text",
          text: "모르다 and 부르다 gain ㄹ on the preceding block before 아요 or 어요. 따르다 simply loses ㅡ here. Some descriptive ㅎ stems also change their vowel. In 좋다 the ㅎ stays in writing. Separately, stems ending in ㄹ regularly lose it before ㄴ, ㅂ or 시."
        },
        {
          type: "examples",
          rows: [
            ["몰라요.", "I don’t know."],
            ["불러요.", "I sing or call."],
            ["따라요.", "I follow."],
            ["그래요.", "That’s right."],
            ["파래요.", "It’s blue."],
            ["좋아요.", "It’s good."],
            ["살아요.", "I live there."],
            ["사세요.", "You live there (respectful)."],
            ["삽니다.", "I live there (formal)."]
          ]
        },
        {"type": "note", "title": "Word origins", "text": "音樂 means music. 音 is sound. Compare the 音 in 발음 (發音), pronunciation."},
        {"type": "soundFocus", "words": ["듣다", "들어요"]},
        {"type": "contrast", "chinese": "听音乐 uses the same written verb as 听. Learn the Korean dictionary and speaking forms together: 듣다, 들어요.", "japanese": "If 音便 helps you remember that forms change, still learn which Korean verbs alternate. 입다 gives 입어요."}
      ]
    },
    {
      label: "Try it",
      title: "Sort the pairs",
      blocks: [
        {"type": "text", "text": "Choose Hear and say the polite form of 듣다 before revealing it. Then try Receive. Both stems end in ㄷ, but only one keeps ㄷ before a vowel. Repeat with Cold and Wear, then Build and Smile."},
        {
          type: "practice",
          kind: "alternations",
          rows: [
            ["Hear", "듣다 + 어요", "들어요.", "Change · ㄷ becomes ㄹ."],
            ["Receive", "받다 + 아요", "받아요.", "Keep · ㄷ stays."],
            ["Cold", "춥다 + 어요", "추워요.", "Change · ㅂ becomes 우."],
            ["Wear", "입다 + 어요", "입어요.", "Keep · ㅂ stays."],
            ["Build", "짓다 + 어요", "지어요.", "Change · ㅅ drops."],
            ["Smile", "웃다 + 어요", "웃어요.", "Keep · ㅅ stays."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Play clips 1–3 and open their transcripts. Which form of 듣다 is written with ㄹ? Now listen to clip 4: 좋아요 keeps ㅎ in writing. Do you hear it when you say the word?"},
        {"type": "ear", "rows": [["듣다", "listen · dictionary"], ["듣고", "listen and …"], ["들어요", "I listen"], ["좋아요", "it’s good"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "음악을 들어요.", "ask": "What is the speaker doing?", "options": ["Receiving a present.", "Singing a song.", "Listening to music."], "answer": 2, "why": "들어요 is the polite form of 듣다. 음악을 tells you what the person listens to."},
            {"clip": "오늘은 추워요.", "ask": "What do you learn about today?", "options": ["It is cold.", "It is busy.", "It is hot."], "answer": 0, "why": "추워요 comes from 춥다. The changed stem still means “cold.”"}
          ]
        },
        {"type": "frame", "line": "매일 ___에서 걸어요. ___도 들어요.", "prompt": "Describe a walk and what you listen to. Add a third line using a regular verb."},
        {
          type: "task",
          followUp: "Put one changed form in a sentence about yourself, then use a regular verb from the same pair in a second sentence.",
          prompt: "Explain the pairs aloud as if helping a classmate. Start with 듣다 and 받다: give both polite forms and say which stem changes before the vowel. Do the same for 춥다 and 입다, then 짓다 and 웃다. Check one pair at a time.",
          answer: "듣다 → 들어요, 받다 → 받아요. 춥다 → 추워요, 입다 → 입어요. 짓다 → 지어요, 웃다 → 웃어요.",
          meaning: "Compare listen with receive, be cold with wear, and build with smile.",
          criteria: ["Can you point to the vowel ending and name the stem that stays regular in each pair?"]
        },
        {"type": "bridge", "text": "Take those verbs with you to a lost-property desk. Can you identify what belongs to you?", "next": true}
      ]
    }
  ],
  words: [
    ["걷다", "walk", "Core words", "Native Korean"],
    ["듣다", "listen", "Core words", "Native Korean"],
    ["받다", "receive", "Core words", "Native Korean"],
    ["입다", "wear", "Core words", "Native Korean"],
    ["춥다", "be cold", "Core words", "Native Korean"],
    ["짓다", "build", "Core words", "Native Korean"],
    ["모르다", "not know", "Core words", "Native Korean"],
    ["음악", "music", "Core words", "音樂 · sound + music"],
    ["닫다", "close", "In practice", "닫아요"],
    ["돕다", "help", "In practice", "도와요"],
    ["웃다", "smile", "In practice", "웃어요"],
    ["부르다", "call, sing", "In practice", "불러요"],
    ["따르다", "follow", "In practice", "따라요"],
    ["그렇다", "be so", "In practice", "그래요"],
    ["파랗다", "be blue", "In practice", "파래요"],
    ["살다", "live", "In practice", "살아요"],
    ["좋다", "be good", "In practice", "좋아요"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Say “I receive it” with 받다.", "options": ["발아요", "받아요", "받아어요"], "answer": 1, "why": "받다 retains its ㄷ before a vowel ending."},
        {"ask": "Which form of 모르다 means “I don’t know”?", "options": ["몰라요", "모라요", "모르요"], "answer": 0, "why": "The 르 alternation adds ㄹ to 모 and changes 르 to 라."},
        {"ask": "Which verb keeps ㅂ before 어요?", "options": ["춥다", "입다", "돕다"], "answer": 1, "why": "입어요 retains ㅂ. Compare 추워요 and 도와요."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "You walk in the park. Use 걷다.", "options": ["걸어요", "걷어요", "걸아요"], "answer": 0, "why": "ㄷ alternates here before 어요."},
        {"audioBeforeAnswer": "none", "ask": "Which polite form keeps a written ㅎ that disappears in speech?", "options": ["그래요", "파래요", "좋아요"], "answer": 2, "why": "좋다 keeps its spelling. Pronounce 좋아요 as [조아요]."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Do you walk in the park every day?", "Yes, I listen to music too.", "Yes, a little."],
          answer: 2,
          why: "In this exchange, “네, 조금 추워요.” means “Yes, a little.”",
          line: "네, 조금 추워요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Do you walk in the park every day?” using 3 tiles. Start with 매일.",
          tiles: ["걸어요", "걷다", "매일", "공원에서"],
          order: [2, 3, 0],
          solution: "매일 공원에서 걸어요?",
          why: "매일 gives the frequency. 공원에서 marks where you walk. The ㄷ of 걷 changes to ㄹ before 어요."
        },
        {"ask": "Build “Is it cold today?” using 2 tiles.", "tiles": ["걷다", "오늘은", "추워요"], "order": [1, 2], "solution": "오늘은 추워요?", "why": "오늘은 sets today as the topic. 춥 loses ㅂ and combines 우 with 어요 to make 추워요."},
        {"ask": "Build “I’m listening.” using 2 tiles.", "tiles": ["있어요", "걷다", "듣고"], "order": [2, 0], "solution": "듣고 있어요.", "why": "고 begins with a consonant, so 듣 keeps its ㄷ. Add 있어요 for an action in progress."}
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “receive”?", "options": ["걷다", "받다", "듣다"], "answer": 1, "why": "받다 means “receive.” Native Korean."},
        {"ask": "Which line expresses “I listen to music.”?", "options": ["음악을 들어요.", "듣고 있어요.", "받아요."], "answer": 0, "why": "음악을 들어요. means “I listen to music.” Pay attention to 들어요."},
        {
          ask: "Which meaning best matches this form?",
          options: ["listen and …", "listen · dictionary", "I listen"],
          answer: 1,
          why: "듣다 means “listen · dictionary” here. Compare 듣고 (“listen and …”).",
          line: "듣다"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "음악 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord=음악&nation=eng"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["How to Study Korean", "Korean irregulars reference", "https://www.howtostudykorean.com/unit1/unit-1-lessons-1-8/unit-1-lesson-7/korean-irregulars-quick-reference/"]
  ]
})

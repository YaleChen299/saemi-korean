// 새미 · Unit 21
window.HARU_LESSONS.push({
  scene: [["tree", "나무", "tree"], ["shop", "카페", "café"], ["cup", "커피", "coffee"]],
  id: "choices",
  version: 1,
  number: "21",
  level: "Beginner",
  minutes: 23,
  title: "Compare",
  accent: "your choices",
  korean: "비교와 선택",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "Three cafés on one street",
      blocks: [
        {"type": "bridge", "text": "A friend asks which of two cafés is quieter. Make the comparison clear even if you mention the louder café first."},
        {type: "text", text: "Listen for two different recommendations. Which café is quieter, and which costs less? The same café need not win both comparisons."},
        {
          type: "exchange", register: {casual: [2, "가격은 어때?"], level: "해요체", note: "The follow-up 가격은 어때요? switches from noise to price. Keep 요 when you ask for the second comparison, just as the speaker does in the first question."},
          rows: [
            ["A", "어느 카페가 더 조용해요?", "Which café is quieter?"],
            ["B", "나무 카페가 별 카페보다 더 조용해요.", "Namu Café is quieter than Byeol Café."],
            ["A", "가격은 어때요?", "What about the prices?"],
            ["B", "별 카페가 더 싸요.", "Byeol Café is cheaper."]
          ]
        },
        {"type": "breakdown", "chunks": [["Subject", 2], ["Degree", 1], ["Predicate", 1]], "line": "별 카페가 더 싸요.", "parts": ["별 · Byeol, star", "카페 + 가 · café, subject", "더 · more", "싸 + 요 · cheap"]},
        {"type": "tip", "title": "In conversation", "text": "어느 카페가 더 조용해요? asks you to pick the quieter café. In the answer, 별 카페보다 gives the point of comparison. Which café would you recommend for a quiet afternoon?"}
      ]
    },
    {
      label: "Pattern",
      title: "Which café sets the standard?",
      blocks: [
        {"type": "patternPeek", "label": "A reference point or a whole group?", "formula": "A가 B보다 더 ___ / 제일 ___", "note": "보다 names the reference for a comparison. To pick one café out of three, use 제일 and say which quality matters."},
        {
          type: "text",
          text: "Attach 보다 to the reference point. Keep it on the same café when you move the words around. Swap the two cafés and their roles to reverse the claim. Use 더 for more, 덜 for less, and 가장 or 제일 for the top of a named set."
        },
        {
          type: "examples",
          rows: [["나무 카페가 별 카페보다 더 조용해요.", "Namu is quieter than Byeol."], ["별 카페보다 나무 카페가 더 조용해요.", "Compared with Byeol, Namu is quieter."], ["세 곳 중에 별 카페가 제일 싸요.", "Byeol is the cheapest of the three."]]
        },
        {"type": "repair", "ask": "Namu is quieter. Put 보다 on the comparison café.", "answer": "나무 카페가 별 카페보다 더 조용해요.", "why": "별 카페 is the reference point. Moving 보다 to 나무 카페 would change the comparison."}
      ]
    },
    {
      label: "In context",
      title: "Include or restrict",
      blocks: [
        {
          type: "text",
          text: "도 adds another option. 만 narrows the choice. In the restrictive 밖에 pattern, use a negative predicate. Offer alternatives with 나 after a vowel or 이나 after a consonant. Either choice is fine here."
        },
        {
          type: "examples",
          rows: [["커피도 마셔요.", "I drink coffee too."], ["커피만 마셔요.", "I only drink coffee."], ["현금밖에 없어요.", "I have only cash."], ["커피나 차를 주세요.", "Coffee or tea, please."], ["빵이나 과일을 먹어요.", "I eat bread or fruit."]]
        },
        {"type": "note", "title": "Word origins", "text": "현금 (現金) joins 現 “present” and 金 “money” in the sense of funds available on the spot. Compare 가격 (價格), the price of something."},
        {"type": "soundFocus", "words": ["가격은"]},
        {"type": "contrast", "chinese": "In A 比 B 安静, 比 comes before B. Korean puts 보다 after B: A가 B보다 조용해요.", "japanese": "Japanese より follows the comparison standard too. Locate より or 보다 before deciding which café wins."}
      ]
    },
    {
      label: "Try it",
      title: "Which claim holds?",
      blocks: [
        {"type": "text", "text": "Pick two cafés and compare their prices. Read the Korean claim and decide from the table whether it is true. Check, then swap the two cafés and read it again. For quietness, the lower noise number wins."},
        {"type": "practice", "kind": "choices", "rows": []}
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Which of clips 1 and 2 can you put before 카페 to say “a nearby café”? Say the phrase and check. Listen again to the other clip and use it to end a sentence instead."},
        {"type": "ear", "rows": [["가까워요", "is close"], ["가까운", "nearby"], ["가격은", "as for the price"], ["밖에", "only, with a negative"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "나무 카페가 별 카페보다 조용하지만 별 카페가 더 싸요.", "ask": "Which café should you pick if saving money matters most?", "options": ["Byeol.", "Namu.", "They cost the same."], "answer": 0, "why": "Namu wins on quietness. After 지만, 별 카페가 더 싸요 says Byeol costs less."},
            {"clip": "봄 카페는 걸어서 이 분이에요. 나무 카페는 팔 분 걸려요.", "ask": "Which café has the shorter walk?", "options": ["Namu, by two minutes.", "Namu, by six minutes.", "Bom, by six minutes."], "answer": 2, "why": "Bom takes two minutes and Namu takes eight. Listen for 분, the unit of time."}
          ]
        },
        {"type": "frame", "line": "___가 ___보다 더 ___.", "prompt": "Compare two places you know. Then change the criterion from price to distance or noise."},
        {
          type: "task",
          followUp: "A friend has only a few minutes to walk. Recommend a café based on distance and compare it with a second café.",
          prompt: "Use the café table to make two recommendations in Korean. Pick one place for a friend who wants quiet and one for someone on a budget. Name the alternative in each comparison and put 보다 after it.",
          answer: "나무 카페가 별 카페보다 더 조용해요. 별 카페가 나무 카페보다 더 싸요.",
          meaning: "Namu is quieter than Byeol. Byeol is cheaper than Namu.",
          criteria: ["Does 보다 follow the reference café in each comparison?"]
        },
        {"type": "bridge", "text": "You’ve compared places you could go. Next, ask whether your partner has tried one already.", "next": true}
      ]
    }
  ],
  words: [
    ["가격", "price", "Core words", "價格"],
    ["현금", "cash", "Core words", "現金"],
    ["조용하다", "be quiet", "Core words", "Descriptive predicate · 조용해요"],
    ["가깝다", "be close", "Core words", "Native Korean"],
    ["싸다", "be cheap", "Core words", "Native Korean"],
    ["더", "more", "Core words", "Native Korean"],
    ["덜", "less", "Core words", "Native Korean"],
    ["가장", "most", "Core words", "Use within a named set"],
    ["과일", "fruit", "Core words", "Used for fruit as food"],
    ["제일", "most", "In practice", "第一 · first"],
    ["어느", "which", "In practice", "Select from known options"],
    ["어떤", "what kind", "In practice", "Ask about qualities"],
    ["커피", "coffee", "In practice", "English loanword"],
    ["차", "tea", "In practice", "茶"],
    ["빵", "bread", "In practice", "Through Japanese パン from Portuguese pão"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "In 나무 카페가 별 카페보다 더 조용해요, which is the reference point?", "options": ["별 카페", "나무 카페", "Both equally"], "answer": 0, "why": "보다 marks the café used as the standard."},
        {"ask": "Complete 현금밖에 __ for “I have only cash.”", "options": ["없어요", "있어요", "예요"], "answer": 0, "why": "Restrictive 밖에 calls for a negative predicate."},
        {"ask": "Offer bread or fruit.", "options": ["빵나 과일", "빵이나 과일", "빵만 과일"], "answer": 1, "why": "빵 ends in a consonant, so choose 이나."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "You drink tea and want to add coffee to the list.", "options": ["커피만 마셔요.", "커피도 마셔요.", "커피밖에 없어요."], "answer": 1, "why": "도 adds to an existing set."},
        {"ask": "Name the cheapest of three cafés. Which phrase expresses the highest degree?", "options": ["제일 싸요", "덜 싸요", "더 싸요"], "answer": 0, "why": "제일 points to an extreme in the given set."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["Which café is quieter?", "Byeol Café is cheaper.", "Namu Café is quieter than Byeol Café."],
          answer: 1,
          why: "In this exchange, “별 카페가 더 싸요.” means “Byeol Café is cheaper.”",
          line: "별 카페가 더 싸요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “Byeol is the cheapest of the three.” using 7 tiles. Begin with 세 곳 중에 별 카페가.",
          tiles: ["싸요", "가격", "세", "곳", "중에", "별", "카페가", "제일"],
          order: [2, 3, 4, 5, 6, 7, 0],
          solution: "세 곳 중에 별 카페가 제일 싸요.",
          why: "세 곳 중에 defines the group of three. 제일 before 싸요 picks the least expensive café."
        },
        {
          ask: "Build “Namu Café is quieter than Byeol Café.” using 6 tiles. Begin with 나무 카페가 별 카페보다.",
          tiles: ["가격", "나무", "카페가", "별", "카페보다", "더", "조용해요"],
          order: [1, 2, 3, 4, 5, 6],
          solution: "나무 카페가 별 카페보다 더 조용해요.",
          why: "나무 카페가 is the subject. 별 카페보다 gives the reference point, and 더 조용해요 says how they differ."
        },
        {
          ask: "Build “Compared with Byeol, Namu is quieter.” using 6 tiles. Begin with 별 카페보다 나무 카페가.",
          tiles: ["조용해요", "가격", "별", "카페보다", "나무", "카페가", "더"],
          order: [2, 3, 4, 5, 6, 0],
          solution: "별 카페보다 나무 카페가 더 조용해요.",
          why: "Even at the start, 보다 marks Byeol as the reference point. 가 still marks Namu as the subject."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “be quiet”?", "options": ["가격", "조용하다", "현금"], "answer": 1, "why": "조용하다 means “be quiet.” Descriptive predicate · 조용해요."},
        {
          ask: "Which line expresses “I eat bread or fruit.”?",
          options: ["나무 카페가 별 카페보다 더 조용해요.", "별 카페보다 나무 카페가 더 조용해요.", "빵이나 과일을 먹어요."],
          answer: 2,
          why: "빵이나 과일을 먹어요. means “I eat bread or fruit.” Pay attention to 먹어요."
        },
        {
          ask: "Which meaning best matches this form?",
          options: ["is close", "nearby", "as for the price"],
          answer: 0,
          why: "가까워요 means “is close” here. Compare 가까운 (“nearby”).",
          line: "가까워요"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "가깝다 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=65200"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

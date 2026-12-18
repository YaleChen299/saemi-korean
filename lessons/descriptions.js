// 새미 · Unit 19
window.HARU_LESSONS.push({
  scene: [["bag", "가방", "bag"], ["eyes", "찾다", "look for"], ["book", "읽는 책", "current book"]],
  id: "descriptions",
  version: 1,
  number: "19",
  level: "Beginner",
  minutes: 25,
  title: "Describe",
  accent: "what you see",
  korean: "명사를 꾸미는 표현",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "On the lost-property shelf",
      blocks: [
        {"type": "bridge", "text": "Several bags look alike. Describe yours precisely enough that someone else can pick it out."},
        {type: "text", text: "Listen to the lost-property conversation. Which two features let you pick out the bag before anyone points to it?"},
        {
          type: "exchange", register: {casual: [0, "어떤 가방을 찾아?"], level: "해요체", note: "작은 검은색 가방이요 is a short answer to 어떤 가방을 찾아요? The listener already knows you mean the missing bag, and 이요 keeps the noun phrase polite."},
          rows: [["Lost-property clerk", "어떤 가방을 찾아요?", "What kind of bag are you looking for?"], ["Bag owner", "작은 검은색 가방이요.", "A small black bag."], ["Lost-property clerk", "저기 있는 가방이에요?", "Is it the bag over there?"], ["Bag owner", "네, 맞아요.", "Yes, that’s right."]]
        },
        {"type": "breakdown", "chunks": [["Description", 1], ["Object", 1], ["Predicate", 1]], "line": "어떤 가방을 찾아요?", "parts": ["어떤 · what kind of", "가방 + 을 · bag, object", "찾 + 아요 · are you looking for"]},
        {"type": "tip", "title": "In conversation", "text": "In 작은 검은색 가방이요, the owner gives two clues before 가방: size, then color. Describe your own bag the same way and see if your partner can pick it out."}
      ]
    },
    {
      label: "Pattern",
      title: "Turn a quality into a description",
      blocks: [
        {"type": "patternPeek", "label": "A description before a noun", "formula": "작다 → 작은 가방 / 있다 → 있는 가방", "note": "작은 identifies the bag by size. 저기 있는 identifies it by location. Both put the information the listener needs before 가방."},
        {
          type: "text",
          text: "Replace the sentence ending with 은 after a consonant or ㄴ after a vowel. Put the description before the noun. A final ㄹ drops before ㄴ in 길다 → 긴. Words ending in 있다 or 없다 use 는 here."
        },
        {
          type: "examples",
          rows: [
            ["가방이 작아요.", "The bag is small."],
            ["작은 가방.", "A small bag."],
            ["큰 카페.", "A big café."],
            ["좋은 책.", "A good book."],
            ["예쁜 가방.", "A pretty bag."],
            ["긴 길.", "A long road."],
            ["맛있는 빵.", "Delicious bread."],
            ["재미없는 영화.", "A boring film."]
          ]
        },
        {"type": "repair", "ask": "Ask for the small bag. How does 작다 fit before 가방?", "answer": "작은 가방 주세요.", "why": "작아요 can finish a sentence. 작은 goes directly before the thing it describes."}
      ]
    },
    {
      label: "In context",
      title: "Who is doing what?",
      blocks: [
        {
          type: "text",
          text: "With an ongoing or habitual action, use 는 before the noun. Drop ㄹ in 만들다 → 만드는. Move the shared noun outside its clause. The markers left behind tell you whether it was the doer or the object."
        },
        {"type": "examples", "rows": [["사람이 책을 읽어요.", "A person reads a book."], ["책을 읽는 사람.", "The person reading a book."], ["제가 읽는 책.", "The book I’m reading."], ["빵을 만드는 사람.", "A person making bread."]]},
        {"type": "note", "title": "Word origins", "text": "검은색 combines 검은, the descriptive form of 검다 “to be black,” with 色 “color.” This is a mixed native and Sino-Korean word."},
        {"type": "soundFocus", "words": ["작은"]},
        {"type": "contrast", "chinese": "Compare 小包 and 在那里的包. Korean puts both descriptions first: 작은 가방 and 저기 있는 가방.", "japanese": "小さいかばん and 작은 가방 have the same order. Learn the Korean pair 작아요 and 작은 so you can both identify and describe it."}
      ]
    },
    {
      label: "Try it",
      title: "Find the right bag",
      blocks: [{"type": "text", "text": "Choose a size and a color. Find the matching bag on the shelf. Starting from 가방이 작아요 or 가방이 커요, move the size description before 가방, add the color and say which bag it is. Reveal the description to check."}, {"type": "practice", "kind": "descriptions", "rows": []}]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Listen to clips 1 and 2. Which form can go straight before 가방? Try it aloud. Then compare clips 3 and 4: which form could you put before 책 to describe a book you read?"},
        {"type": "ear", "rows": [["작아요", "is small"], ["작은", "small, before a noun"], ["읽는", "reading"], ["읽어요", "read"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "작은 가방 말고 큰 흰색 가방을 주세요.", "ask": "Which bag should you hand over?", "options": ["The small white bag.", "The large white bag.", "The large black bag."], "answer": 1, "why": "말고 rules out the small bag. Listen to the two clues before 가방: 큰 and 흰색."},
            {"clip": "책을 읽는 사람이 제 친구예요.", "ask": "Which person is the speaker’s friend?", "options": ["The person reading a book.", "The person buying a book.", "The person writing a book."], "answer": 0, "why": "책을 읽는 describes 사람. The clue that identifies the friend is the action of reading."}
          ]
        },
        {"type": "frame", "line": "___색 ___을/를 찾고 있어요.", "prompt": "Describe your own bag with size and colour. Let a partner choose between two objects."},
        {
          type: "task",
          followUp: "Pick a different object and a different action. Give two clues that would distinguish it from another object of the same color.",
          prompt: "Imagine several similar things on a shelf. Identify yours in Korean without pointing. Give a visible feature in one sentence and use an action before the noun in another, such as “the bag I’m looking for.”",
          answer: "작은 검은색 가방이에요. 제가 찾는 가방이에요.",
          meaning: "It’s the small black bag. It’s the bag I’m looking for.",
          criteria: ["Did you use a quality and an action to identify one item?"]
        },
        {"type": "bridge", "text": "You can describe a bag by its appearance. Next, identify a book by something you did with it.", "next": true}
      ]
    }
  ],
  words: [
    ["작다", "be small", "Core words", "Native Korean"],
    ["크다", "be big", "Core words", "Native Korean"],
    ["길다", "be long", "Core words", "Native Korean"],
    ["예쁘다", "be pretty", "Core words", "Native Korean"],
    ["검은색", "black", "Core words", "검은 + 色"],
    ["가방", "bag", "Core words", "From Japanese かばん"],
    ["찾다", "look for", "Core words", "Native Korean"],
    ["어떤", "what kind of", "Core words", "Modifier before a noun"],
    ["만들다", "make", "In practice", "만드는"],
    ["읽다", "read", "In practice", "읽는"],
    ["책", "book", "In practice", "冊"],
    ["사람", "person", "In practice", "읽는 사람"],
    ["맛있다", "be tasty", "In practice", "맛 + 있다"],
    ["재미없다", "be uninteresting", "In practice", "재미 + 없다"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Turn 카페가 커요 into a noun phrase.", "options": ["크는 카페", "커요 카페", "큰 카페"], "answer": 2, "why": "Attach ㄴ to 크."},
        {"ask": "Give the ongoing modifier of 만들다.", "options": ["만드는", "만든", "만들는"], "answer": 0, "why": "ㄹ drops before 는."},
        {"ask": "Choose the phrase “delicious bread.”", "options": ["맛있은 빵", "맛있어요 빵", "맛있는 빵"], "answer": 2, "why": "Descriptive predicates ending in 있다 use 는."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Which identifies the book I read regularly?", "options": ["책을 읽는 사람", "제가 읽은 책", "제가 읽는 책"], "answer": 2, "why": "제가 supplies the reader. The final noun is the book, with a habitual modifier."},
        {"ask": "Which identifies a person by what they do?", "options": ["책을 읽는 사람", "좋은 사람", "작은 가방"], "answer": 0, "why": "읽는 describes an action. The person performs it."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["What kind of bag are you looking for?", "A small black bag.", "Yes, that’s right."],
          answer: 2,
          why: "In this exchange, “네, 맞아요.” means “Yes, that’s right.”",
          line: "네, 맞아요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {
          ask: "Build “What kind of bag are you looking for?” using 3 tiles. Start with 어떤.",
          tiles: ["찾아요", "작다", "어떤", "가방을"],
          order: [2, 3, 0],
          solution: "어떤 가방을 찾아요?",
          why: "어떤 modifies 가방. The object marker 을 tells you what someone is looking for."
        },
        {
          ask: "Build “A small black bag.” using 3 tiles. Start with 작은.",
          tiles: ["작다", "작은", "검은색", "가방이요"],
          order: [1, 2, 3],
          solution: "작은 검은색 가방이요.",
          why: "Put size and color before the noun. 작은 comes from 작다. 가방이요 is a polite short answer."
        },
        {
          ask: "Build “Is it the bag over there?” using 3 tiles. Start with 저기.",
          tiles: ["가방이에요", "작다", "저기", "있는"],
          order: [2, 3, 0],
          solution: "저기 있는 가방이에요?",
          why: "저기 있는 modifies the following noun 가방. The ending 이에요 completes the question."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “be long”?", "options": ["작다", "길다", "크다"], "answer": 1, "why": "길다 means “be long.” Native Korean."},
        {"ask": "Which line expresses “A person making bread.”?", "options": ["가방이 작아요.", "빵을 만드는 사람.", "작은 가방."], "answer": 1, "why": "빵을 만드는 사람. means “A person making bread.” Pay attention to 사람."},
        {
          ask: "Which meaning best matches this form?",
          options: ["small, before a noun", "is small", "reading"],
          answer: 1,
          why: "작아요 means “is small” here. Compare 작은 (“small, before a noun”).",
          line: "작아요"
        }
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "검은색 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=31663"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"]
  ]
})

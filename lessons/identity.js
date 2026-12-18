// 새미 · Unit 05
window.HARU_LESSONS.push({
  scene: [["bag", "가방", "bag"], ["card", "학생증", "student ID"], ["book", "제 책", "my book"]],
  id: "identity",
  version: 1,
  number: "05",
  level: "Beginner",
  minutes: 22,
  title: "Identity",
  accent: "& possession",
  korean: "소개와 소유",
  art: "assets/spring.webp",
  sky: "#d7f5e8",
  artAlt: "A tiger reads with a sparrow on a spring hillside in Seoul.",
  audio: {},
  speech: {},
  sections: [
    {
      label: "Conversation",
      title: "At the lost-property desk",
      blocks: [
        {"type": "bridge", "text": "A bag has been found. First identify its owner, then check what is inside."},
        {type: "text", text: "At the lost-property desk, someone asks two questions: whose is it, and is there a student ID in the bag? Find the reply to each before opening the translation."},
        {"type": "exchange", register: {casual: [1, "내 거야."], level: "해요체", note: "누구 거예요? asks whose it is. 제 거예요 answers “It’s mine” using the modest 제 for “my” and the same polite ending."}, "rows": [["Lost-property clerk", "이거 누구 거예요?", "Whose is this?"], ["Bag owner", "제 거예요.", "It’s mine."], ["Lost-property clerk", "가방에 학생증이 있어요?", "Is there a student ID in the bag?"], ["Bag owner", "아니요, 없어요.", "No, there isn’t."]]},
        {"type": "breakdown", "chunks": [["Location", 1], ["Subject", 1], ["Predicate", 1]], "line": "가방에 학생증이 있어요?", "parts": ["가방 + 에 · in the bag", "학생증 + 이 · the ID, subject", "있어요 · is it there?"]},
        {"type": "tip", "title": "In conversation", "text": "이거 누구 거예요? asks who owns the item. Answer 제 거예요. Now answer the clerk’s second question: if there’s no ID in the bag, what would you say?"}
      ]
    },
    {
      label: "Pattern",
      title: "Name or deny",
      blocks: [
        {"type": "patternPeek", "label": "Identifying a person", "formula": "학생이에요 · 의사예요 / 학생이 아니에요", "note": "For a positive identification, attach the ending to the noun. In the full negative pattern, write 아니에요 separately."},
        {"type": "text", "text": "Attach 이에요 directly after a final consonant and 예요 after a vowel. To deny an identity, mark the noun with 이 or 가 and write 아니에요 as a separate word."},
        {"type": "examples", "rows": [["학생이에요.", "I’m a student."], ["의사예요.", "I’m a doctor."], ["학생이 아니에요.", "I’m not a student."], ["의사가 아니에요.", "I’m not a doctor."]]},
        {"type": "repair", "ask": "Deny being a student. What follows 학생?", "answer": "저는 학생이 아니에요.", "why": "In this full form 학생 takes 이 before 아니에요. Use 없어요 when something is missing."}
      ]
    },
    {
      label: "In context",
      title: "Find the owner",
      blocks: [
        {
          type: "text",
          text: "Use 있어요 for presence and 없어요 for absence. A place marked with 에 locates the item. A person as topic can make the same structure express possession. The possessive 저의 shortens to 제. Learn 누구 거예요? as a whole."
        },
        {"type": "examples", "rows": [["가방에 책이 있어요.", "There’s a book in the bag."], ["저는 책이 있어요.", "I have a book."], ["제 책이에요.", "It’s my book."], ["누구 거예요?", "Whose is it?"]]},
        {"type": "note", "title": "Word origins", "text": "학생증 adds 證 “certificate” to 學生 “student.” That last syllable changes the person into the document that identifies them."},
        {"type": "soundFocus", "words": ["학생증"]},
        {"type": "contrast", "chinese": "是 and 有 ask different questions. 학생이에요 identifies someone. 학생증이 있어요 says they have a student ID.", "japanese": "これ、誰のですか and 이거 누구 거예요? both ask who owns something. Reply with 제 거예요."}
      ]
    },
    {
      label: "Try it",
      title: "One student card",
      blocks: [
        {"type": "text", "text": "Imagine someone hands you a student ID. Pick Identity and answer the Korean question aloud. Then choose Owner: how would you say it is yours? For the last two cues, decide what is or is not in the bag. Reveal each answer after you try."},
        {
          type: "practice",
          kind: "identity",
          rows: [
            ["Identity", "이게 뭐예요?", "학생증이에요.", "It’s a student ID. Identify the object."],
            ["Owner", "누구 거예요?", "제 거예요.", "It’s mine. 제 marks the owner."],
            ["Presence", "가방에 있어요?", "네, 가방에 있어요.", "Yes, it’s in the bag. 에 marks the location."],
            ["Absence", "책도 있어요?", "아니요, 없어요.", "No, there’s no book. 아니요 is the reply, 없어요 the explanation."]
          ]
        }
      ]
    },
    {
      label: "Listen & speak",
      title: "Listen for the difference",
      blocks: [
        {"type": "text", "text": "Compare clips 1 and 2. Which is a reply to “Are you a student?” meaning just “no,” and which means “it isn’t”? Check the transcripts. In clips 3 and 4, listen for the extra 이 after 학생증."},
        {"type": "ear", "rows": [["아니에요", "it isn’t"], ["아니요", "no"], ["학생증", "student card"], ["학생증이", "card + subject"]]},
        {
          type: "listeningQuiz",
          questions: [
            {"clip": "가방에 학생증이 없어요.", "ask": "What did the person find out?", "options": ["There is no bag.", "The student ID is in the bag.", "The student ID is missing from the bag."], "answer": 2, "why": "가방에 gives the location. 없어요 says the student ID is absent."},
            {"clip": "제 책이에요.", "ask": "What does this reply tell you?", "options": ["Who owns the book.", "Where the book is.", "How much the book costs."], "answer": 0, "why": "제 means “my.” The speaker is identifying the book as theirs."}
          ]
        },
        {"type": "frame", "line": "이거는 제 ___이에요 / 예요. 가방에 ___이/가 있어요.", "prompt": "Identify an object you own, then say what is inside your bag."},
        {
          type: "task",
          followUp: "Swap the bag or the object inside it. Ask a new question and answer it with 없어요.",
          prompt: "Pretend you are at the lost-property desk. Say your name and that you are a student. Point to a bag and say it is yours, then ask if there is a book inside. Try all four lines before looking at the example.",
          answer: "저는 유나예요. 학생이에요. 제 가방이에요. 가방에 책이 있어요?",
          meaning: "I’m Yuna. I’m a student. It’s my bag. Is there a book in it?",
          criteria: ["Did you attach the identity ending and mark the thing whose presence you asked about?"]
        },
        {"type": "bridge", "text": "You can deny an identity. Next, explain a choice or an obstacle.", "next": true}
      ]
    }
  ],
  words: [
    ["학생", "student", "Core words", "學生"],
    ["의사", "doctor", "Core words", "醫師"],
    ["학생증", "student ID", "Core words", "學生證"],
    ["가방", "bag", "Core words", "From Japanese かばん"],
    ["제", "my", "Core words", "Short for 저의"],
    ["누구", "who", "Core words", "Native Korean"],
    ["있다", "exist", "Core words", "Native Korean"],
    ["없다", "be absent", "Core words", "Native Korean"],
    ["저의", "my", "In practice", "저 + possessive 의"],
    ["아니요", "no", "In practice", "Standalone reply"],
    ["아니에요", "is not", "In practice", "아니다 in polite speech"],
    ["책", "book", "In practice", "冊 · volume"],
    ["거", "thing", "In practice", "Conversational form of 것"]
  ],
  quiz: [
    {
      name: "Form",
      items: [
        {"ask": "Complete 저는 의사__", "options": ["예요", "이에요", "아니요"], "answer": 0, "why": "의사 ends in a vowel."},
        {"ask": "Deny being a student. Complete 학생__ 아니에요.", "options": ["이", "가", "을"], "answer": 0, "why": "After 생, use 이 before 아니에요."},
        {"ask": "Which phrase is the shortened form of 저의 책?", "options": ["저 책", "제 책", "제게 책"], "answer": 1, "why": "제 combines 저 and 의. 저 책 means that book over there."}
      ]
    },
    {
      name: "Context",
      items: [
        {"ask": "Tell the clerk you have no student ID.", "options": ["저는 학생이 아니에요.", "저는 학생증이 없어요.", "저는 학생증이에요."], "answer": 1, "why": "없어요 denies possession. 아니에요 would deny identity."},
        {"ask": "Answer only “no” to a yes-or-no question.", "options": ["아니요.", "아니에요.", "있어요."], "answer": 0, "why": "아니요 can stand alone as the negative reply."},
        {
          ask: "In the opening conversation, what does this turn mean?",
          options: ["No, there isn’t.", "Whose is this?", "It’s mine."],
          answer: 0,
          why: "In this exchange, “아니요, 없어요.” means “No, there isn’t.”",
          line: "아니요, 없어요."
        }
      ]
    },
    {
      name: "Build a line",
      items: [
        {"ask": "Build “Whose is this?” using 3 tiles. Start with 이거.", "tiles": ["거예요", "학생", "이거", "누구"], "order": [2, 3, 0], "solution": "이거 누구 거예요?", "why": "이거 points to the item. 누구 asks about the owner and 거예요 stands for the thing that belongs to them."},
        {
          ask: "Build “Is there a student ID in the bag?” using 3 tiles. Start with 가방에.",
          tiles: ["학생", "가방에", "학생증이", "있어요"],
          order: [1, 2, 3],
          solution: "가방에 학생증이 있어요?",
          why: "가방에 names the location. 학생증 ends in ㅇ, so use 이 before 있어요."
        },
        {
          ask: "Build “There’s a book in the bag.” using 3 tiles. Start with 가방에.",
          tiles: ["있어요", "학생", "가방에", "책이"],
          order: [2, 3, 0],
          solution: "가방에 책이 있어요.",
          why: "The place takes 에. 책 takes 이 because it ends in ㄱ. 있어요 says it is there."
        }
      ]
    },
    {
      name: "Review & transfer",
      items: [
        {"ask": "Which expression means “student ID”?", "options": ["학생", "의사", "학생증"], "answer": 2, "why": "학생증 means “student ID.” 學生證."},
        {"ask": "Which line expresses “Whose is it?”?", "options": ["학생이에요.", "누구 거예요?", "의사예요."], "answer": 1, "why": "누구 거예요? means “Whose is it?” Pay attention to 거예요."},
        {"ask": "Which meaning best matches this form?", "options": ["no", "student card", "it isn’t"], "answer": 2, "why": "아니에요 means “it isn’t” here. Compare 아니요 (“no”).", "line": "아니에요"}
      ]
    }
  ],
  sources: [
    ["Korean Basic Dictionary", "학생 · pronunciation, origin and usage", "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=31670"],
    ["National Institute of Korean Language", "표준 발음법 · Standard pronunciation rules, Part 2", "https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002"],
    ["Korean Language and Culture · UBC", "Expressing possession", "https://korean.arts.ubc.ca/lesson-6-lesson-notes/6-2-possession-with-%EC%9E%88%EC%96%B4%EC%9A%94-and-%EC%97%86%EC%96%B4%EC%9A%94/"]
  ]
})

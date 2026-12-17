# 새미 · Saemi

*어원 한 모금 — a sip of etymology*

새미 is a personal project where I’m exploring what it’s like to develop with Codex while learning Korean in the ways I enjoy. I like having a rule I can try, a word whose history I can trace, and a reason to go back to something I thought I already knew. Building the course myself means I can give those questions as much room as they need.

## How I like to learn

Where does the *ng* in the middle of **생각나** come from? In NewJeans’ “OMG,” listen for **“너만 생각나”** (“I only think of you”) just before “twenty-four.” Now look at the middle syllable. It’s written **각**, but when you sing along it sounds like **강**. [NewJeans’ official sing-along guide](https://www.newjeans.jp/fanchant/c33b4ebe2254)

The clue is the next syllable, 나. Before its ㄴ, the final ㄱ of 각 takes on the nasal sound ㅇ, giving **생각나 [생강나]**. The rule is called **비음화 (鼻音化)**, or nasal assimilation. What I like about learning it is that I get to make a prediction. If ㄱ meets ㄴ again in 막내 (“the youngest”), will I hear [망내]? I can try it aloud, check my guess, and take that ear back to the chorus. [Hear 생각나 in the Korean Basic Dictionary](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=62323)

Etymology gives me another way into a word. In 학교 (學校, school) and 학생 (學生, student), I can recognize 학 (學, learning). If I follow the second character of 학생 instead, 생 (生) takes me to 생일 (生日, birthday). I like being able to wander that way. Sometimes a character supplies the connection, sometimes it’s a native Korean root, and sometimes a word has travelled from another language. The examples bring me back to the practical question of what I could actually say with it.

That’s why the lessons put explanations alongside playable examples, word families and quizzes with feedback. I can start with a conversation, follow a sound change or a Hanja character as far as my curiosity takes me, then return and try the sentence again.

## The name and the mark

샘 is a native Korean word for a spring. Add 이, the subject particle, and the written form is 샘이. Read it aloud and the ㅁ carries over into the next syllable, giving [새미]. **새미** takes its spelling from that sound. The name itself gives me a small pronunciation puzzle I can solve with a rule from the course.

In the logo, the square ㅁ in 미 holds a little pool, with a droplet peeking above the surface. The subtitle *어원 한 모금* brings the image back to words. 어원 (語源) means “word origin,” and 한 모금 is a sip. A sip is about the scale of discovery I have in mind here. Recognizing 학 in one more word is a perfectly good reason to open the course for the day.

![The 새미 wordmark with a droplet in the ㅁ and the subtitle 어원 한 모금](assets/saemi-light.webp)

## Open the course

Open `index.html` in a browser. Start with the Hangul introduction, or choose **Course** to browse the numbered units. **Vocabulary → Hanja & roots** opens the word families. The top bar switches explanations between English and Simplified Chinese. Progress stays in the browser, and **Transfer progress** lets you take a snapshot to another device.

## Where things live

| Path | Contents |
| --- | --- |
| `index.html`, `style.css` | Site entry point, script load order and responsive styles |
| `lessons/` | One course unit per file, with its activities, vocabulary and quiz |
| `app/` | Shared lesson renderer, navigation, controls, language selection and progress transfer |
| `pronunciation/` | Sound rules, reviewed word and phrase readings, and audio playback |
| `vocabulary/` | Word senses, families, example sentences and the vocabulary browser |
| `locales/` | Simplified Chinese explanations, feedback and dictionary text |
| `assets/`, `vendor/` | Illustrations, branding, fonts and the bundled QR code library |
| `.github/` | Course checks and the GitHub Pages deployment workflow |

To check an edit, run `node .github/scripts/check.mjs` from the repository root. The same checks run before publication on GitHub Pages.

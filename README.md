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

## Recent updates · December 2026

- **501 Korean audio clips.** The complete pack adds 221 example sentences and two sentence breakdowns. Clips are matched by transcript, so an edited sentence automatically uses Korean text-to-speech until it has a matching recording.
- **Expandable sentence breakdowns.** Each coloured phrase opens into its words and grammar notes. A separate speaker button plays just that phrase.
- **어원 따라 · Trace the roots.** Blue droplet cards introduce Hanja and native word families alongside a relevant example. Unit 01 teaches the noun + 하다 pattern once. Later questions explore what the roots contribute to each word.
- **Dialogue and review tools.** Speech-level notes pair dialogue lines with close-friend wording. Speaking practice lets you take a scene-specific role. The floating lookup switch opens word entries as you read, and saved words carry over into flashcards and progress transfers.

## Open the course

Open `index.html` in a browser. Start with the Hangul introduction, or choose **Course** to browse the numbered units. **Vocabulary → Hanja & roots** opens the word families. The top bar switches explanations between English and Simplified Chinese. Progress stays in the browser, and **Transfer progress** lets you take a snapshot to another device.

### Speaking, writing and recall

In a conversation, **Speaking practice** lets you take either role or shadow both speakers. Choose the first and last lines, set the pause, and turn on repeat to practice a passage. When it’s your turn, say your reply before selecting **Hear the model**. On devices that support microphone recording, **Record and compare** keeps one temporary recording in the practice dialog. Closing the dialog releases it.

**Audio** uses the bundled Korean recordings where available and falls back to Korean text-to-speech. Turn off **Recorded clips first** to hear your chosen device voice throughout. The complete pack contains 501 MP3s indexed by their Korean transcripts, including dialogue, listening exercises, example sentences and sentence breakdowns.

**Vocabulary → Flashcards → Daily review** offers up to ten cards, starting with words due for review and then adding newly bookmarked words. Choose Korean → meaning, meaning → Korean, or listen and write the Korean before checking its meaning. **Practice again** returns the card to the current queue. **Got it** schedules the next review after 1, 3, 7, 14, then 30 days. You can practice early without postponing a scheduled review. The progress link, QR code and downloadable backups carry the review dates and saved word keys. The floating button on the right switches Korean word taps between pronunciation (speaker icon) and dictionary lookup (book icon). In lookup mode, tap an underlined word to open and bookmark its entry.

The first Hangul section includes **Build a syllable**. Pick an initial consonant, vowel and optional final consonant, then play the block. Open **Practice stroke order** to trace the 14 basic consonants and 10 basic vowels one stroke at a time.

## How the site is organized

새미 is a **data-driven static site**. Each lesson describes what to teach, and a shared renderer turns that description into a page. The JavaScript is grouped by feature so that a pronunciation fix can reach every lesson and a new lesson can use familiar controls from its first draft. You can open the site directly from disk without a build step.

### File map

| Path | Contents |
| --- | --- |
| `index.html`, `style.css` | Site entry point, script load order and responsive styles |
| `lessons/` | One course unit per file, with its activities, vocabulary and quiz |
| `app/` | Shared lesson renderer, navigation, controls, language selection and progress transfer |
| `pronunciation/` | Sound rules, reviewed word and phrase readings, and audio playback |
| `vocabulary/` | Word senses, families, example sentences and the vocabulary browser |
| `locales/` | Simplified Chinese explanations, feedback and dictionary text |
| `audio/` | Bundled Korean recordings and the phrase-to-file index |
| `assets/`, `vendor/` | Illustrations, branding, fonts and the bundled QR code library |
| `.github/` | Course checks and the GitHub Pages deployment workflow |

### Follow a lesson through the code

1. **Register the content.** `index.html` creates the course list and loads the lesson scripts in numerical order. Each script adds one lesson to the list. For example, Unit 01 opens with a conversation about drinking coffee and reading a book. Its dialogue, section order, quiz answers and explanations all live in [lessons/present.js](lessons/present.js).
2. **Build the page.** At startup the browser loads all lessons and the Simplified Chinese catalogs, and the vocabulary code builds an index across the course. The app then opens the learner’s saved lesson or starts with Hangul on a first visit. The renderer reads each block’s type, so an `exchange` becomes a dialogue with playable Korean lines wherever it appears. [Shared renderer](app/app.js) · [Course activities](app/course.js) · [Vocabulary index](vocabulary/vocabulary.js)
3. **Respond to the learner.** When the learner checks a quiz answer, the shared quiz handler compares the choice with the lesson data, displays feedback in the selected language and saves the attempt in this browser. To improve one question, edit its lesson and the corresponding Chinese feedback. To change how every quiz responds to an answer, edit `quizAction` in the shared renderer. [Unit 01 Chinese text](locales/zh-Hans/present.js) · [Quiz handler](app/app.js)

To check an edit, run `node .github/scripts/check.mjs` from the repository root. The same checks run before publication on GitHub Pages.

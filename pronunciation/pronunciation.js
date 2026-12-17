// Shared reading index. Only match complete words and reviewed phrase boundaries.
// Keys identify rules in sound-rules.js. Brackets omit vowel length and pitch.
// Each line pairs spellings and readings with one or more rule keys.
const readings=new Map()
function indexReadings(keys,rows){
  for(const pair of rows.trim().split(/\s+/)){
    const [written,spoken]=pair.split("=")
    if(readings.has(written))throw Error("Duplicate reading: "+written)
    readings.set(written,[spoken,keys.split(" ")])
  }
}
indexReadings("final", "꽃=꼳 옷=옫 잎=입 앞=압 옆=엽 몇=멷 못=몯 맛=맏 것=걷 이것=이걷 그것=그걷 저것=저걷 무엇=무얻 밖=박 셋=섿 넷=넫 다섯=다섣 여섯=여섣 첫=첟 곳=곧 같=갇 찾=찯")
indexReadings("cluster","읽=익 없=업 많=만 여덟=여덜")
indexReadings("link",`
이름은=이르믄 이름이=이르미 이름을=이르믈 민준이에요=민주니에요 물이에요=무리에요 물을=무를 물은=무른 물이=무리
책은=채근 책이=채기 책을=채글 책이에요=채기에요 책이요=채기요 꽃이=꼬치 꽃을=꼬츨 옷이=오시 밥을=바블 밥이=바비 밥은=바븐
논문은=논무는 논문이=논무니 논문을=논무늘 도서관에=도서과네 도서관에서=도서과네서 수학이=수하기 시간이=시가니 시간이에요=시가니에요
아침에=아치메 먹어=머거 먹어요=머거요 먹어서=머거서 먹었어요=머거써요 먹으면=머그면 먹을=머글 먹을까요=머글까요 먹을래요=머글래요
글을=그를 갔어요=가써요 왔어요=와써요 봤어요=봐써요 했어요=해써요 공부했어요=공부해써요 마셨어요=마셔써요 만났어요=만나써요
샀어요=사써요 배웠어요=배워써요 오셨어요=오셔써요 돌려줬어요=돌려줘써요 예매했어요=예매해써요 매진됐어요=매진돼써요 았어요=아써요 었어요=어써요
요약을=요야글 지금은=지그믄 지금은요=지그므뇨 오늘은=오느른 공원에서=공워네서 걸어요=거러요 들으면=드르면 들어요=드러요
받아요=바다요 닫아요=다다요 입어요=이버요 입어=이버 웃어요=우서요 살아요=사라요 알아요=아라요 멀어요=머러요
교수님이=교수니미 교수님은=교수니믄 교수님을=교수니믈 선생님이=선생니미 연구실에=연구시레 연필이에요=연피리에요
수업이=수어비 수업은=수어븐 수업을=수어블 사진을=사지늘 사진은=사지는 일이=이리 우산을=우사늘 잔에=자네 잔을=자늘
모임에=모이메 모임은=모이믄 모임이=모이미 집에=지베 집에서=지베서 역에서=여게서 역으로=여그로 앞에=아페 앞에서=아페서 앞에서요=아페서요 옆에=여페 안에=아네 열어=여러
다음에=다으메 다음에는=다으메는 금요일=그묘일 금요일에=그묘이레 금요일에는=그묘이레는 월요일=워료일 월요일에=워료이레 토요일에=토요이레 가을에=가으레
반에=바네 반이에요=바니에요 분이=부니 원이에요=워니에요 천이백=처니백 눈이=누니 쓰셨어요=쓰셔써요 썼어요=써써요 열람실에서=열람시레서 강의실에서=강의시레서 역에=여게 지하철에=지하처레 일은=이른 십일=시빌
찍어도=찌거도 찍어야=찌거야 찍으면=찌그면 찍었어요=찌거써요 싶어=시퍼 싶어요=시퍼요 싶은=시픈 맞아요=마자요 찾아요=차자요
같아요=가타요 작아요=자가요 작은=자근 검은=거믄 검은색=거믄색 가격은=가겨근 과일을=과이를 밖에=바께 커피밖에=커피바께 현금밖에=현금바께
적이=저기 전에=저네 서울에=서우레 서울에서=서우레 한국에서=한구게서
있어요=이써요 있어서=이써서 있으니까=이쓰니까 있었어요=이써써요
김밥을=김바블
약을=야글 높임=노핌
`)
indexReadings("split","읽을래요=일글래요 읽어=일거 읽어요=일거요 읽었어요=일거써요 읽으세요=일그세요 읽은=일근 읽을=일글 앉아요=안자요 없어요=업써요 없어서=업써서 없었어요=업써써요")
indexReadings("tense",`
듣다=듣따 듣고=듣꼬 받다=받따 닫다=닫따 걷다=걷따 먹다=먹따 먹고=먹꼬 입다=입따 입고=입꼬 춥다=춥따 반갑다=반갑따
책도=책또 책상=책쌍 학교=학꾜 학교에=학꾜에 학교에서=학꾜에서 학교까지=학꾜까지 학생=학쌩 학생증=학쌩쯩
학생증이=학쌩쯩이 학생증을=학쌩쯩을 학생증이에요=학쌩쯩이에요 학생이=학쌩이 학생이에요=학쌩이에요 학생은=학쌩은 학생을=학쌩을
약속=약쏙 작다=작따 가깝다=가깝따 찍다=찍따 찍지=찍찌
복습=복씁
`)
indexReadings("cluster tense","읽다=익따 읽고=일꼬 없다=업따")
indexReadings("final tense","싶다=십따 맡기다=맏끼다 맡겨=맏껴 맡기면=맏끼면 맡기=맏끼 맡겨야=맏껴야 맡겨도=맏껴도 맡겼어요=맏껴써요 짓다=짇따 웃다=욷따 찾다=찯따 같다=갇따 있다=읻따 있지만=읻찌 마셨고=마셛꼬")
indexReadings("lex tense","음악도=으막또 발음법=바름뻡")
indexReadings("nasal","국물=궁물 한국말=한궁말 습니다=슴니다 습니까=슴니까 갑니다=감니다 갑니까=감니까 가십니다=가심니다 삽니다=삼니다 삽니까=삼니까 합니다=함니다 합니다체=함니다체 감사합니다=감사함니다")
indexReadings("cluster nasal","읽는=잉는")
indexReadings("nasal link","국물이=궁무리 한국말을=한궁마를")
indexReadings("tense nasal","먹습니다=먹씀니다 먹습니까=먹씀니까")
indexReadings("final tense nasal","같습니다=갇씀니다 왔습니다=왇씀니다 오셨습니다=오셛씀니다")
indexReadings("split nasal","읽으십니다=일그심니다")
indexReadings("liquid","연락=열락")
indexReadings("liquid tense","연락드리다=열락뜨리다 연락드리=열락뜨리 연락드려요=열락뜨려요 연락드렸어요=열락뜨려써요")
indexReadings("liquid tense future","연락드릴게요=열락뜨릴께요")
indexReadings("liquid air","연락해요=열라캐요 연락하세요=열라카세요")
indexReadings("palatal","같이=가치")
indexReadings("air palatal","닫히다=다치다")
indexReadings("air palatal glide","닫혀=다처")
indexReadings("air palatal glide link","닫혔어요=다처써요")
indexReadings("glide","가져가다=가저가다 가져가세요=가저가세요 가져가야=가저가야")
indexReadings("air","좋다=조타 많다=만타 않다=안타 그렇다=그러타 파랗다=파라타 어떻다=어떠타 어떻게=어떠케 못하다=모타다 못해요=모태요 못했어요=모태써요 시작하다=시자카다 시작해요=시자캐요 집하고=지파고")
indexReadings("loss","좋아=조아 좋아요=조아요 좋아하다=조아하다 좋아해요=조아해요 좋았어요=조아써요 좋은=조은")
indexReadings("insert final nasal","꽃잎=꼰닙")
indexReadings("insert final nasal link","꽃잎이=꼰니피 꽃잎을=꼰니플")
indexReadings("root final tense","맛있다=마싣따")
indexReadings("root link","맛있어요=마시써요")
indexReadings("root final nasal","맛있는=마신는")
indexReadings("future","갈게요=갈께요 을게요=을께요 예매할게요=예매할께요 할게요=할께요")
indexReadings("vowel","저의=저에")
indexReadings("final nasal","끝나다=끈나다 끝나요=끈나요 찾는=찬는 있는=인는")
indexReadings("air nasal","시작합니다=시자캄니다")
indexReadings("air future","예약할게요=예야칼께요")
indexReadings("lex future","확인할게요=화긴할께요")
indexReadings("link","계획이었어요=계회기어써요 사람이=사라미 사람을=사라믈 도서관은=도서과는 도서관이=도서과니 도서관을=도서과늘 길을=기를 집을=지블 문을=무늘 이름이에요=이르미에요")
indexReadings("cluster nasal","재미없는=재미엄는 없는=엄는")
indexReadings("cluster tense","재미없다=재미업따")
indexReadings("split","재미없어요=재미업써요")
indexReadings("tense","학생증은=학쌩쯩은 학생증에=학쌩쯩에 책상에=책쌍에")

indexReadings("lex","사천오백=사처노백 단위=다뉘 축약=추갹 음악=으막 발음=바름 연음=여늠 음운=으문 한국어=한구거 확인=화긴 확인하다=화긴하다 확인해요=화긴해요 확인하세요=화긴하세요 활용=화룡 활용과=화룡과 일요일=이료일")
indexReadings("lex link","음악을=으마글 일요일에=이료이레")
indexReadings("link","이것은=이거슨 이것이=이거시 이것을=이거슬 문구점에서=문구저메서 원이=워니 남아요=나마요 추천했어요=추천해써요 마셨어=마셔써 말씀을=말쓰믈")
indexReadings("tense","돕다=돕따")
indexReadings("vowel","희망=히망 희망과=히망과 흰색=힌색")
indexReadings("cluster","값=갑")
indexReadings("split","값이=갑씨")
indexReadings("final tense link","싶었지만=시펃찌만")
indexReadings("nasal link","책입니다=채김니다 열람실입니다=열람시림니다 강의실입니다=강의시림니다")
indexReadings("future","추천할게요=추천할께요")
indexReadings("final","숲=숩")
indexReadings("air","시작해서=시자캐서")


// Course vocabulary examples. Keep endings with the word that licenses the change.
indexReadings("link",`
가격이=가겨기 가을이에요=가으리에요 같은=가튼 건너편에=건너펴네 건물이에요=건무리에요 검은색은=거믄새근
경험을=경허믈 경험이=경허미 경험이었어요=경허미어써요 계획을=계회글 계획이에요=계회기에요 과일이=과이리
권을=궈늘 규칙을=규치글 규칙이=규치기 그것은=그거슨 그릇을=그르슬 그림은=그리믄 그림을=그리믈
기분이=기부니 길어요=기러요 길이=기리 꽃은=꼬츤 날이=나리 남았어요=나마써요 내일은=내이른 냈어요=내써요
늘어요=느러요 다했어요=다해써요 닫아도=다다도 드렸어요=드려써요 드시겠어요=드시게써요
들어=드러 들어가다=드러가다 들어가도=드러가도 들어가세요=드러가세요 들어가지=드러가지 들으면서=드르면서
뜻이=뜨시 만들어요=만드러요 매진이에요=매지니에요 먹을래=머글래 메일을=메이를
모르겠어요=모르게써요 모음을=모으믈 모음이=모으미 문구점은=문구저믄 문이=무니
바뀌었어요=바뀌어써요 반은=바는 받았어요=바다써요 받으세요=바드세요 받침이=받치미 변경됐어요=변경돼써요
변경했어요=변경해써요 분에=부네 불렀어요=불러써요 빌렸어요=빌려써요 사람은=사라믄 살에=사레 서울이=서우리
선물을=선무를 선생님을=선생니믈 선생님이세요=선생니미세요 성함을=성하믈 성함이=성하미 소설은=소서는 소설을=소서를
손으로=소느로 수업이에요=수어비에요 수학을=수하글 스물이에요=스무리에요 시간을=시가늘 시월에=시워레 시월은=시워른
아침을=아치믈 안녕하셨어요=안녕하셔써요 안은=아는 어땠어요=어때써요 역은=여근 연구실은=연구시른
연필을=연피를 연필이=연피리 예산에=예사네 예산은=예사는 예산이=예사니 예약을=예야글 오전에=오저네 옷을=오슬
요약이=요야기 요일에=요이레 요일이=요이리 요일이에요=요이리에요 우산이=우사니 우산이에요=우사니에요
워크숍은=워크쇼븐 원을=워늘 유월에는=유워레는 음절에=음저레 음절이에요=음저리에요
인터넷으로=인터네스로 일을=이를 잎은=이픈 잎이=이피 잎을=이플 자음을=자으믈 저것이=저거시 점심에=점시메
줄어요=주러요 줄을=주를 줄이=주리 줬어요=줘써요 지었어요=지어써요 짐을=지믈 집이=지비 찍어요=찌거요 찍을=찌글
참석은=참서근 창문이=창무니 책에=채게 책으로=채그로 처음에는=처으메는 처음이에요=처으미에요
탈락은=탈라근 탈락이=탈라기 턱을=터글 토요일은=토요이른 하늘이=하느리 한글에는=한그레는 한글을=한그를
허락을=허라글 현금으로=현그므로
`)
indexReadings("lex","금요일까지=그묘일까지 월요일부터=워료일부터 단어를=다너를 일어나는=이러나는 일어나면=이러나면 일어나요=이러나요 확인해=화긴해 확인해도=화긴해도 한국어를=한구거를")
indexReadings("lex link","연음을=여느믈 연음이=여느미 월요일에는=워료이레는 축약으로=추갸그로 축약을=추야글")
indexReadings("lex tense","축약과=추갹꽈")
indexReadings("future","갈게=갈께 돌려줄게요=돌려줄께요 드릴게요=드릴께요 부를게요=부를께요")
indexReadings("tense","가깝지만=가깝찌만 아직도=아직또 닫고=닫꼬 작고=작꼬 탈락과=탈락꽈 택시를=택씨를 학교는=학꾜는 학교예요=학꾜예요 학교를=학꾜를")
indexReadings("tense link","시작됐어요=시작뙈써요 약속을=약쏘글 약속이=약쏘기 초록색이고=초록쌔기고")
indexReadings("wordTense vowel","한자의=한짜에")
indexReadings("final tense","그것보다=그걷뽀다 넷까지=넫까지 이것보다=이걷뽀다 저것도=저걷또 짓고=짇꼬 맡기고=맏끼고")
indexReadings("glide","가져갈까요=가저갈까요 받쳐요=받처요")
indexReadings("glide link","떨어져요=떠러저요 달라졌어요=달라저써요")
indexReadings("air","그렇지=그러치 생각하는=생가카는 속해요=소캐요 시작하기=시자카기 연습해요=연스패요 요약해요=요야캐요")
indexReadings("air future","연습할게요=연스팔께요")
indexReadings("air link","도착했어요=도차캐써요 시작했어요=시자캐써요 예약하셨어요=예야카셔써요 예약했어요=예야캐써요")
indexReadings("tense air link","약속했어요=약쏘캐써요")
indexReadings("air palatal glide","닫혀요=다처요")
indexReadings("loss","놓아요=노아요 좋아해=조아해")
indexReadings("loss link","넣었어요=너어써요")
indexReadings("split","앉아도=안자도 없이=업씨")
indexReadings("root final tense","맛있게=마싣께")
indexReadings("insert final nasal link","꽃잎에는=꼰니페는 꽃잎은=꼰니픈")
indexReadings("insert liquid link","지하철역이=지하철려기")
indexReadings("nasal link","국물에서=궁무레서 국물을=궁무를")
indexReadings("nasal","먹는=멍는 한국말로=한궁말로")
indexReadings("tense liquidNasal","입장료=입짱뇨 입장료는=입짱뇨는")
indexReadings("final nasal","웃는=운는")
indexReadings("liquid link","연락에도=열라게도 연락을=열라글")
indexReadings("liquid air","연락할까요=열라칼까요 연락해=열라캐")
indexReadings("vowel link","흰색은=힌새근 글의=그레")
indexReadings("vowel","친구의=친구에 나무의=나무에 교체의=교체에")
indexReadings("lex vowel","단어의=다너에")

// Unit 23. Separate superficially similar outcomes by trigger.
// Forms such as 사는 and 커요 already show deletion in print. Their formation
// belongs on the rule card, not on every occurrence of the surface spelling.
indexReadings("nasal","걷는=건는")
indexReadings("liquidNasal","음료=음뇨 음료는=음뇨는 음료도=음뇨도 음료를=음뇨를 능력=능녁")
indexReadings("liquidNasal nasal","국립=궁닙")
indexReadings("liquid","설날=설랄")
indexReadings("liquidException","생산량=생산냥")
indexReadings("cluster stemTense","앉다=안따 넓게=널께")
indexReadings("stemTense","검다=검따")
indexReadings("sinoTense","일정=일쩡 일정을=일쩡을 일정이=일쩡이 갈등=갈뜽 열심히=열씸히 열심=열씸")
indexReadings("compoundTense","문고리=문꼬리")
indexReadings("wordTense","한자=한짜 한자를=한짜를 글자에는=글짜에는 열쇠를=열쐬를")
indexReadings("palatal","굳이=구지 붙이다=부치다")
indexReadings("insert","담요=담뇨")
indexReadings("air","입학=이팍")
indexReadings("loss link","많아서=마나서 많아요=마나요 않아요=아나요 많이=마니")
indexReadings("names","디귿이=디그시")
indexReadings("sai","깻잎=깬닙 냇가=내까")

// Phrase matches take priority over isolated words. Preserve the learner’s punctuation.
// Each match is consumed once so a respelling never triggers a second conversion.
function phraseReading(first,next){
  const shared=familyPhrases.get(first+" "+next)
  if(shared)return shared
  if(first==="집"&&next==="앞에")return ["지 바페",["root","link"]]
  if(first==="몇"&&next==="음절이에요")return ["며 듬저리에요",["final","root","link"]]
  if(first==="첫"&&next==="음절에")return ["처 듬저레",["final","root","link"]]
  if(first==="첫"&&next==="수업이에요")return ["첟 쑤어비에요",["final","tense","link"]]
  if(first==="그것"&&next==="좀")return ["그걷 쫌",["final","tense"]]
  if(first==="아직"&&next==="몰라요")return ["아징 몰라요",["nasal"]]
  if(first==="아직"&&next==="밥을")return ["아직 빠블",["tense","link"]]
  if(first==="밥"&&next==="먹는")return ["밤 멍는",["nasal"]]
  if(first==="책"&&next==="세")return ["책 쎄",["tense"]]
  if(first==="책"&&next==="네")return ["챙 네",["nasal"]]
  if(first==="수학"&&next==="수업은")return ["수학 쑤어븐",["tense","link"]]
  if(first==="꽃"&&next==="사진을")return ["꼳 싸지늘",["final","tense","link"]]
  if(first==="아홉"&&next==="시에")return ["아홉 씨에",["tense"]]
  if(first==="시작"&&next==="시간이")return ["시작 씨가니",["tense","link"]]
  if(first==="검은색"&&next==="옷을")return ["거믄새 고슬",["link","root"]]
  if(first==="옆"&&next==="건물")return ["엽 껀물",["final","tense"]]
  if(first==="집"&&next==="뒤에")return ["집 뛰에",["tense"]]
  if(first==="일찍"&&next==="자요")return ["일찍 짜요",["tense"]]
  if(first==="허락"&&next==="없이")return ["허라 겁씨",["root","split"]]
  if(first==="워크숍"&&next==="날짜를")return ["워크숌 날짜를",["nasal"]]
  if(first==="등산할"&&next==="계획이에요")return ["등산할 꼐회기에요",["future","link"]]
  if(first==="못"&&next==="받았어요")return ["몯 빠다써요",["final","tense","link"]]
  if(first==="몇"&&/^시(에|예요|부터|까지)?$/.test(next))return ["멷 "+next.replace("시","씨"),["final","tense"]]
  if(first==="못"){
    if(next==="갔어요")return ["몯 까써요",["final","tense","link"]]
    if(next==="가요"||next==="갈")return ["몯 "+(next==="갈"?"깔":"까요"),["final","tense"]]
    if(next==="해요"||next==="했어요")return [next==="해요"?"모 태요":"모 태써요",["air"]]
  }
  if(first==="앞"&&next==="문구점에서")return ["암 문구저메서",["final","nasal","link"]]
  if(first==="첫"&&next==="복습")return ["첟 뽁씁",["final","tense"]]
  if(first==="불규칙"&&next==="활용과")return ["불규치 콰룡과",["air","lex"]]
  if(first==="수업"&&next==="후의")return ["수어 푸의",["air"]]
  if(first==="곳"&&next==="중에")return ["곧 쭝에",["final","tense"]]
  if((first==="검은색"||first==="흰색")&&/^가방(이요|이에요|을)?$/.test(next)){
    const [color,keys]=readings.get(first)
    return [color+" "+next.replace("가","까"),[...keys,"tense"]]
  }
  if(first==="아직"&&next==="안")return ["아지 간",["root"]]
  if(first==="아직"&&next==="없어요")return ["아지 겁써요",["root","split"]]
  if(first==="김밥"&&next==="한")return ["김바 판",["air"]]
  if(first==="김밥"&&/^(두|세)$/.test(next))return ["김밥 "+(next==="두"?"뚜":"쎄"),["tense"]]
  if(first==="밥"&&next==="먹어요")return ["밤 머거요",["nasal","link"]]
  if(first==="옷"&&next==="안")return ["오 단",["final","root"]]
  if(first==="역"&&/^앞에(서)?$/.test(next))return ["여 "+next.replace("앞에","가페"),["root","link"]]
  if(first==="몇"&&next==="명이에요")return ["면 명이에요",["final","nasal"]]
  if(/^(이십|삼십|사십|십)$/.test(first)&&/^분(이에요|에)?$/.test(next))
    return [first+" "+(next==="분"?"뿐":next==="분에"?"뿌네":"뿌니에요"),next==="분"?["tense"]:["tense","link"]]
  if(/^(갈|올|할|만날|공부할|먹을|읽을|마실|볼|만들|살|쓸|배울|추천할|돌아갈|가입할|들어갈|검색할|이용할|운전할)$/.test(first)){
    const after={수:"쑤",거예요:"꺼예요",계획이었어요:"꼐회기어써요"}[next]
    if(after){
      const [base,keys]=readings.get(first)||[first,[]]
      return [base+" "+after,[...keys,"future"]]
    }
  }
}
function pronunciation(text,owner=lesson){
  const labels=new Set(),changes=[]
  const exact=owner?.readings?.[text]
  if(exact)return {sound:exact[0],keys:exact.slice(1),changes:[]}
  const sound=text.replace(/[가-힣]+(?: [가-힣]+)*/gu,run=>{
    const words=run.split(" "),out=[]
    for(let i=0;i<words.length;i++){
      let written=words[i]
      const pair=phraseReading(written,words[i+1])
      if(pair)written+=" "+words[++i]
      const [spoken,keys]=pair||readings.get(written)||[written,[]]
      for(const key of keys)labels.add(key)
      if(keys.length)changes.push({written,spoken,keys})
      out.push(spoken)
    }
    return out.join(" ")
  })
  return {sound:letterSpeech[text]||sound,keys:[...labels],changes}
}
// Annotate display text only. Pronunciation and recordings use the original Hangul.
function grammarText(name){
  return name.replace(/[가-힣]+/gu,part=>{
    const stem=part.endsWith("의")?part.slice(0,-1):part
    const form=grammarHanja[stem]
    return form?stem+"("+form+")"+part.slice(stem.length):part
  })
}
function ruleName(r){
  const name=grammarText(r.ko)
  return name===r.ko&&r.alias?name+" · "+grammarText(r.alias.split(" · ")[0]):name
}
function ruleLabel(key,full=false){
  const {ko,en,group,article}=pronunciationRules[key]
  const category=soundGroups[group].ko
  const name=(full&&category!==ko?grammarText(category)+" · ":"")+ruleName(pronunciationRules[key])+(full?" · "+lessonTranslation(en):"")+(article?" §"+article:"")
  return btn("rule",escapeHTML(name),"rule-name",key)
}
function guideLine(text,showAll=false,details=false,owner=lesson){
  const {sound,keys,changes}=pronunciation(text,owner)
  if(!keys.length&&!showAll)return ""
  const explain=details&&changes.length&&changes[0].written!==text.replace(/[.!?]$/,"")
  const labels=explain?changes.map(({written,spoken,keys})=>
    '<div class="word-change">'+word(written)+' <span lang="ko">['+escapeHTML(spoken)+']</span>'+keys.map(k=>ruleLabel(k,true)).join("")+'</div>').join(""):
    keys.map(key=>ruleLabel(key,details)).join("")
  return '<div class="guide-line"><span lang="ko">['+escapeHTML(sound.replace(/[.!?]$/,""))+']</span>'+labels+'</div>'
}
function guide(text,owner=lesson){
  if(!/[가-힣]/.test(text)||text.includes("__"))return ""
  const line=guideLine(text,false,true,owner)
  return line?'<details class="reading-guide" '+(settings.guides?'open':'')+'><summary>Pronunciation '+icon("down",14)+'</summary>'+line+'</details>':""
}
function soundSample(example){
  return '<div class="rule-sample">'+word(example)+' → <span lang="ko">['+escapeHTML(pronunciation(example).sound)+']</span>'+listen(example)+'</div>'
}
function ruleCard(key){
  const r=pronunciationRules[key],g=soundGroups[r.group]
  const source=r.article?"표준 발음법 §"+r.article:r.group==="join"||key==="wordTense"?"Dictionary reading":"Grammar analysis"
  return '<div class="rule-card">'+tagline(grammarText(g.ko)+" · "+lessonTranslation(g.en)+" · "+lessonTranslation(source))+
    '<h3><span lang="ko">'+escapeHTML(grammarText(r.ko))+'</span> · '+escapeHTML(lessonTranslation(r.en))+'</h3>'+
    (r.alias?'<div class="small" lang="ko">'+escapeHTML(grammarText(r.alias))+'</div>':"")+
    '<div class="rule-pattern">'+escapeHTML(r.pattern)+'</div><p>'+prose(lessonTranslation(r.why))+'</p>'+soundSample(r.example)+
    (r.book?'<div class="small book-topic">한국어 표준 문법 · 음운론 '+escapeHTML(r.book)+'</div>':"")+'</div>'
}
function showRule(key){
  stopSound()
  $("#status").classList.remove("show")
  modal("Pronunciation guide",ruleCard(key)+btn("allRules","Find this rule in Unit 23 →","text-btn",key))
}
function soundOverview(){
  return '<div class="sound-map">'+changeGroups.map(id=>soundGroups[id]).map(g=>
    '<div class="sound-item"><div class="spread"><b lang="ko">'+escapeHTML(grammarText(g.ko))+'</b><span class="sound-shape">'+escapeHTML(g.shape)+'</span></div>'+
    '<strong>'+escapeHTML(lessonTranslation(g.en))+'</strong><p class="small">'+escapeHTML(lessonTranslation(g.summary))+'</p>'+
    soundSample(g.example)+'<div class="small" lang="ko">'+escapeHTML(g.focus)+'</div></div>').join("")+'</div>'
}
function soundGuide(){
  return Object.entries(soundGroups).map(([id,g])=>{
    const rules=Object.entries(pronunciationRules).filter(([,r])=>r.group===id)
    const items=rules.map(([key,r])=>
      (r.heading?'<h3 class="rule-subhead">'+escapeHTML(r.heading)+'</h3>':"")+
      '<details class="rule-entry" id="rule-'+key+'"><summary><span><b lang="ko">'+escapeHTML(ruleName(r))+'</b>'+
      '<span class="small">'+escapeHTML(lessonTranslation(r.en))+'</span></span>'+(r.article?'<span class="article-no">§'+r.article+'</span>':"")+
      icon("down",16)+'</summary>'+ruleCard(key)+'</details>').join("")
    const part=id==="replace"?"Four types of sound change":id==="join"?"Linking and other readings":""
    return (part?'<h3 class="rule-part">'+part+'</h3>':"")+
      '<details class="rule-group" id="group-'+id+'"><summary><span><b lang="ko">'+escapeHTML(grammarText(g.ko))+'</b> · '+escapeHTML(lessonTranslation(g.en))+
      '<span class="small">'+escapeHTML(lessonTranslation(g.summary))+'</span></span><span class="count">'+rules.length+'</span>'+icon("down",17)+'</summary>'+
      items+'</details>'
  }).join("")
}
function openRule(key){
  const item=$("#rule-"+key)
  if(!item)return
  item.closest(".rule-group").open=item.open=true
  item.querySelector("summary").focus({preventScroll:true})
  item.scrollIntoView({block:"start"})
}

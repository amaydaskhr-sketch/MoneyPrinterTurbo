# -*- coding: utf-8 -*-
"""
Hindi Commonsense — "Auxiliary Verbs: Why They Matter" — master lesson script.

Single source of truth for narration, subtitles and Hindi meanings.
  say   : text sent to TTS (English and Devanagari can be mixed in one string)
  sub   : subtitle text (defaults to `say`)
  m     : Hindi meaning shown under the English subtitle (display only, not spoken)
  v     : optional voice override (dialogue characters)
  pause : seconds of silence after the segment (default 0.40)
  gap   : a silent "thinking gap" segment of N seconds (used for practice countdowns)
"""

NARRATOR = "hf_alpha"      # Hindi-female style vector reading English phonemes -> Indian-accented English
MALE = "hm_psi"
FEMALE2 = "hf_beta"

def S(k, say, m=None, sub=None, v=None, pause=0.40, lang=None):
    return dict(k=k, say=say, sub=sub or say, m=m, v=v, pause=pause, lang=lang)

def GAP(k, secs):
    return dict(k=k, gap=secs)

SCENES = [
 # ------------------------------------------------------------------ HOOK
 dict(id="hook", title="Hook", chapter="The Missing Word", lead=0.9, tail=0.6, segs=[
  S("h1", "Look at this sentence. She reading a book.", pause=0.7),
  S("h2", "Something feels wrong, doesn't it? One tiny word is missing.", pause=0.5),
  S("h3", "इस वाक्य में एक छोटा सा शब्द गायब है, और वही पूरे वाक्य को सही बनाता है।", pause=0.6),
  S("h4", "Add the word, is, and the sentence comes alive. She is reading a book.",
    sub="Add the word “is”, and the sentence comes alive. She is reading a book.",
    m="वह किताब पढ़ रही है।", pause=0.6),
  S("h5", "That tiny helper has a name. It is called an auxiliary verb.",
    m="Auxiliary verb = सहायक क्रिया", pause=0.5),
  S("h6", "आज हम सीखेंगे कि auxiliary verb क्या होती है, यह इतनी ज़रूरी क्यों है, और इसे सही तरीके से कैसे इस्तेमाल करना है।", pause=0.5),
  S("h7", "Watch till the end, because a practice test is waiting for you.", pause=0.4),
 ]),
 # ------------------------------------------------------------------ INTRO
 dict(id="intro", title="Welcome", chapter="Welcome & Today's Plan", lead=0.5, tail=0.5, segs=[
  S("i1", "Hello friends, and welcome to Hindi Commonsense. Here, English becomes simple, clear and practical.",
    m="नमस्ते दोस्तों, Hindi Commonsense में आपका स्वागत है।", pause=0.5),
  S("i2", "अगर आप इंग्लिश बोलते समय अटक जाते हैं, तो यह वीडियो आपके लिए है।", pause=0.5),
  S("i3", "Here is our plan for today.", pause=0.35),
  S("i4", "One. What is an auxiliary verb?", pause=0.35),
  S("i5", "Two. The three families of helping verbs.", pause=0.35),
  S("i6", "Three. Four powerful jobs they do.", pause=0.35),
  S("i7", "Four. Common mistakes to avoid. And five. Practice time!", pause=0.5),
 ]),
 # ------------------------------------------------------------------ WHAT IS IT
 dict(id="what", title="What is it", chapter="What Is an Auxiliary Verb?", lead=0.5, tail=0.6, segs=[
  S("w1", "Let us start with the basics. A verb is an action word. Eat, read, play, write.",
    m="Verb यानी क्रिया — खाना, पढ़ना, खेलना, लिखना।", pause=0.5),
  S("w2", "वाक्य में जो असली काम बताता है, उसे main verb यानी मुख्य क्रिया कहते हैं।", pause=0.5),
  S("w3", "Now, auxiliary means helper. An auxiliary verb helps the main verb.",
    m="Auxiliary = मददगार", pause=0.45),
  S("w4", "इसे सहायक क्रिया या helping verb भी कहते हैं।", pause=0.6),
  S("w5", "Look at this sentence. She is reading a book. Reading is the main verb. Is is the helper.",
    sub="She is reading a book. “Reading” is the main verb. “Is” is the helper.",
    m="वह किताब पढ़ रही है।", pause=0.5),
  S("w6", "यहाँ reading असली काम बता रहा है, और is बता रहा है कि काम अभी हो रहा है।", pause=0.5),
  S("w7", "Two more examples. They have finished. We do not know.",
    m="वे खत्म कर चुके हैं। हमें नहीं पता।", pause=0.6),
  S("w8", "Think of cricket. The batter scores the runs. That is the main verb.", pause=0.45),
  S("w9", "But the umpire decides the rules. Is it out? Is it a four? Is it a no-ball? That is the auxiliary verb.", pause=0.5),
  S("w10", "बैटर रन बनाता है, लेकिन अंपायर तय करता है कि खेल के नियम क्या हैं। Auxiliary verb वाक्य का अंपायर है।", pause=0.5),
  S("w11", "So remember. The main verb gives the meaning. The auxiliary verb gives the structure.",
    m="Main verb = अर्थ · Auxiliary verb = ढाँचा", pause=0.4),
 ]),

 # ------------------------------------------------------------------ HINDI CONNECTION
 dict(id="hindi", title="Hindi link", chapter="Helpers in Hindi vs English", lead=0.5, tail=0.6, segs=[
  S("y1", "Here is a secret. You already use helping verbs every day, in Hindi!",
    m="आप रोज़ हिंदी में भी helping verbs इस्तेमाल करते हैं!", pause=0.6),
  S("y2", "जैसे, मैं पढ़ रहा हूँ। इसमें, रहा हूँ, वही काम करता है जो इंग्लिश में am करता है।", pause=0.5),
  S("y3", "I am reading.", m="मैं पढ़ रहा हूँ।", pause=0.6),
  S("y4", "Next. वह जा चुका है। In English, He has gone.", sub="वह जा चुका है  =  He has gone.", m="चुका है = has + 3rd form", pause=0.6),
  S("y5", "Questions. Hindi starts with, क्या तुम चाय पीते हो? English starts with a helper. Do you drink tea?",
    sub="क्या तुम चाय पीते हो?  =  Do you drink tea?", pause=0.6),
  S("y6", "Negatives. Hindi uses, नहीं. English uses, not, after the helper. I do not drink tea.",
    sub="मैं चाय नहीं पीता  =  I do not drink tea.", pause=0.6),
  S("y7", "यानी जो काम हिंदी में छोटे शब्द करते हैं, वही काम इंग्लिश में auxiliary verbs करते हैं। बस जगह अलग होती है।", pause=0.5),
  S("y8", "So you are not starting from zero. You already understand the idea.",
    m="आप शून्य से शुरू नहीं कर रहे हैं।", pause=0.4),
 ]),
 # ------------------------------------------------------------------ FAMILIES
 dict(id="fam", title="Families", chapter="The Three Families: Be, Do, Have", lead=0.5, tail=0.6, segs=[
  S("f1", "Now let us meet the helpers. Good news. There are only three families to remember.",
    m="सिर्फ़ तीन परिवार याद रखने हैं।", pause=0.6),
  S("f2", "The BE family. Am, is, are, was, were, be, been, being.", pause=0.5),
  S("f3", "बी फैमिली का मतलब है होना। मैं हूँ, वह है, वे हैं, वह था, वे थे।", pause=0.5),
  S("f4", "The rule is simple. I am. You are. He, she, it is. We and they are.",
    m="मैं हूँ · तुम हो · वह है · हम/वे हैं", pause=0.5),
  S("f5", "In the past. I was. He, she, it was. You, we and they were.",
    m="मैं था · वह था · तुम/हम/वे थे", pause=0.5),
  S("f6", "Examples. I am a teacher. She is happy. They were late.",
    m="मैं शिक्षक हूँ। वह खुश है। वे देर से थे।", pause=0.7),
  S("f7", "Next, the DO family. Do, does, did.", pause=0.5),
  S("f8", "डू फैमिली से हम सवाल और negative बनाते हैं। Do, I, you, we, they के साथ। Does, he, she, it के साथ। और did, past के लिए।", pause=0.5),
  S("f9", "Examples. Do you like tea? She does not know. Did he call you?",
    m="क्या तुम्हें चाय पसंद है? वह नहीं जानती। क्या उसने तुम्हें फ़ोन किया?", pause=0.7),
  S("f10", "And the HAVE family. Have, has, had.", pause=0.5),
  S("f11", "हैव फैमिली का मतलब है, पास होना, या काम पूरा हो चुका है। Have, I, you, we, they के साथ, और has, he, she, it के साथ।", pause=0.5),
  S("f12", "Examples. I have a bike. He has finished his work. They had left.",
    m="मेरे पास बाइक है। उसने काम पूरा कर लिया है। वे जा चुके थे।", pause=0.7),
  S("f13", "Be, do, have. Three families. That is all you need to start.", pause=0.45),
  S("f14", "Bonus. There is a fourth group called modal verbs, like can, will and must. We will cover them in our next video.",
    m="Modal verbs अगले वीडियो में।", pause=0.4),
 ]),
 # ------------------------------------------------------------------ FOUR JOBS
 dict(id="jobs", title="Four Jobs", chapter="Why They Matter: Four Powerful Jobs", lead=0.5, tail=0.6, segs=[
  S("j0", "Now the most important part. Why are auxiliary verbs so important? Because they do four powerful jobs.",
    m="Auxiliary verbs चार ज़रूरी काम करती हैं।", pause=0.7),
  # job 1
  S("j1", "Job number one. They show time. Past, present or future.", pause=0.5),
  S("j2", "Listen. I was eating. I am eating. I will eat.",
    m="मैं खा रहा था · मैं खा रहा हूँ · मैं खाऊँगा", pause=0.6),
  S("j3", "देखिए, eat वही है, लेकिन सिर्फ़ helper बदलने से समय बदल गया।", pause=0.5),
  S("j4", "They also build the continuous and perfect forms. Be plus verb-ing means, happening now. Have plus the third form means, already done.",
    sub="Be + verb-ing = happening now. Have + 3rd form = already done.", pause=0.5),
  S("j5", "She is reading. He has eaten.", m="वह पढ़ रही है। उसने खा लिया है।", pause=0.8),
  # job 2
  S("j6", "Job number two. They make questions.", pause=0.5),
  S("j7", "The rule is easy. The helper jumps in front of the subject.",
    m="Helper, subject के आगे कूद जाता है।", pause=0.5),
  S("j8", "You are ready, becomes, Are you ready?", m="क्या तुम तैयार हो?", pause=0.55),
  S("j9", "They have finished, becomes, Have they finished?", m="क्या वे खत्म कर चुके हैं?", pause=0.6),
  S("j10", "But what if there is no helper? Then we bring in do, does or did. She likes tea, becomes, Does she like tea?",
    m="क्या उसे चाय पसंद है?", pause=0.5),
  S("j11", "ध्यान दीजिए, does के बाद main verb से s हट जाता है। likes नहीं, सिर्फ़ like।", pause=0.7),
  # job 3
  S("j12", "Job number three. They make negative sentences. We simply add, not, after the helper.", pause=0.5),
  S("j13", "She is not here. We have not eaten. I do not know.",
    m="वह यहाँ नहीं है। हमने खाया नहीं है। मुझे नहीं पता।", pause=0.5),
  S("j14", "In daily speech, we shorten them. Is not becomes isn't. Do not becomes don't. Have not becomes haven't.", pause=0.5),
  S("j15", "बोलचाल की इंग्लिश में हम इन्हें छोटा कर देते हैं। जैसे don't, isn't और haven't।", pause=0.7),
  # job 4
  S("j16", "Job number four. They give short answers, and add emphasis.", pause=0.5),
  S("j17", "Do you like cricket? Yes, I do. Notice, we do not repeat the whole sentence. The helper alone is enough.",
    m="क्या तुम्हें क्रिकेट पसंद है? हाँ, पसंद है।", pause=0.5),
  S("j18", "Are you coming? No, I am not. Have you eaten? Yes, I have.",
    m="क्या तुम आ रहे हो? नहीं। क्या तुमने खाया? हाँ।", pause=0.5),
  S("j19", "And for emphasis. I do love this song! The helper makes the feeling stronger.",
    m="मुझे यह गाना सच में बहुत पसंद है!", pause=0.5),
  S("j20", "इसीलिए इन चार कामों के बिना इंग्लिश अधूरी है। समय, सवाल, negative और जवाब।", pause=0.4),
 ]),

 # ------------------------------------------------------------------ TWIST
 dict(id="twist", title="Twist", chapter="Careful: Helper or Main Verb?", lead=0.5, tail=0.6, segs=[
  S("t1", "One more important tip. Be, do and have can also work as main verbs.",
    m="Be, do, have कभी-कभी main verb भी होते हैं।", pause=0.6),
  S("t2", "Look. She has a car. Here, has is the main verb. It means, owns.",
    m="उसके पास कार है।  (has = main verb)", pause=0.6),
  S("t3", "Now look. She has eaten. Here, has is the helper, because another verb, eaten, follows it.",
    m="उसने खा लिया है।  (has = helper)", pause=0.6),
  S("t4", "आसान तरीका। अगर उसके बाद कोई दूसरी क्रिया आए, तो वह helper है। अगर कोई दूसरी क्रिया न आए, तो वही main verb है।", pause=0.6),
  S("t5", "One more pair. I do my homework. Do is the main verb. But, I do not like homework. Do is the helper.",
    m="मैं होमवर्क करता हूँ।  /  मुझे होमवर्क पसंद नहीं।", pause=0.6),
  S("t6", "Remember the trick. Another verb after it? Helper. No other verb? Main verb.",
    m="बाद में दूसरी क्रिया? Helper!", pause=0.4),
 ]),
 # ------------------------------------------------------------------ REAL LIFE
 dict(id="real", title="Real Life", chapter="Real-Life Conversations", lead=0.5, tail=0.6, segs=[
  S("e1", "Now let us see these helpers in real life. Three small conversations. Spot the helper in every sentence.",
    m="हर वाक्य में helper ढूँढ़िए।", pause=0.7),
  # dialogue 1
  S("e2", "Have you eaten breakfast?", m="क्या तुमने नाश्ता कर लिया?", v=NARRATOR, pause=0.45),
  S("e3", "No, I haven't. I am getting ready.", m="नहीं, अभी नहीं। मैं तैयार हो रहा हूँ।", v=MALE, pause=0.45),
  S("e4", "Hurry up! The bus is coming.", m="जल्दी करो! बस आ रही है।", v=NARRATOR, pause=0.8),
  # dialogue 2
  S("e5", "Are you joining the meeting?", m="क्या तुम मीटिंग में आ रहे हो?", v=NARRATOR, pause=0.45),
  S("e6", "Yes, I am. Does it start at ten?", m="हाँ। क्या यह दस बजे शुरू होती है?", v=MALE, pause=0.45),
  S("e7", "No, it doesn't. It starts at eleven.", m="नहीं। यह ग्यारह बजे शुरू होती है।", v=NARRATOR, pause=0.8),
  # dialogue 3
  S("e8", "Do you have this shirt in blue?", m="क्या आपके पास यह शर्ट नीले रंग में है?", v=MALE, pause=0.45),
  S("e9", "Yes, we do. What size do you wear?", m="हाँ, है। आप कौन सा साइज़ पहनते हैं?", v=NARRATOR, pause=0.45),
  S("e10", "Medium. Has the price changed?", m="मीडियम। क्या कीमत बदल गई है?", v=MALE, pause=0.45),
  S("e11", "No, it hasn't.", m="नहीं, नहीं बदली।", v=NARRATOR, pause=0.7),
  S("e12", "देखा आपने? रोज़मर्रा की बातचीत में हर जगह auxiliary verbs हैं।", pause=0.4),
 ]),
 # ------------------------------------------------------------------ MISTAKES
 dict(id="mist", title="Mistakes", chapter="5 Common Mistakes", lead=0.5, tail=0.6, segs=[
  S("m1", "Now let us fix five common mistakes that many learners make.", pause=0.6),
  S("m2", "Mistake one. She don't like tea. Wrong. With he, she and it, we use doesn't. She doesn't like tea.",
    m="वह चाय पसंद नहीं करती।", pause=0.6),
  S("m3", "Mistake two. Does she likes tea? Wrong. After does, the main verb stays simple. Does she like tea?",
    m="क्या उसे चाय पसंद है?", pause=0.6),
  S("m4", "Mistake three. He have a car. Wrong. He has a car.", m="उसके पास कार है।", pause=0.6),
  S("m5", "Mistake four. They was late. Wrong. They were late.", m="वे देर से थे।", pause=0.6),
  S("m6", "Mistake five. I am go to school. Wrong. Say, I go to school, or, I am going to school.",
    m="मैं स्कूल जाता हूँ / जा रहा हूँ।", pause=0.6),
  S("m7", "ये पाँच गलतियाँ याद रखिए, और आपकी इंग्लिश तुरंत बेहतर हो जाएगी।", pause=0.4),
 ]),
 # ------------------------------------------------------------------ PRACTICE
 dict(id="prac", title="Practice", chapter="Practice Time!", lead=0.5, tail=0.5, segs=[
  S("p1", "Time for practice! I will show a question, and you get five seconds to answer. Pause the video if you need more time.",
    m="वीडियो रोककर सोचिए।", pause=0.6),
  S("q1", "Question one. She, blank, playing cricket now. Is, are, or do?",
    sub="Q1. She ____ playing cricket now.  (is / are / do)", pause=0.2),
  GAP("q1g", 5.0),
  S("a1", "The answer is, is. She is playing cricket now.", m="वह अभी क्रिकेट खेल रही है।", pause=0.6),
  S("q2", "Question two. Blank, you like coffee? Do, are, or have?",
    sub="Q2. ____ you like coffee?  (Do / Are / Have)", pause=0.2),
  GAP("q2g", 5.0),
  S("a2", "The answer is, do. Do you like coffee?", m="क्या तुम्हें कॉफ़ी पसंद है?", pause=0.6),
  S("q3", "Question three. They, blank, not at home yesterday. Was, were, or did?",
    sub="Q3. They ____ not at home yesterday.  (was / were / did)", pause=0.2),
  GAP("q3g", 5.0),
  S("a3", "The answer is, were. They were not at home yesterday.", m="वे कल घर पर नहीं थे।", pause=0.6),
  S("q4", "Question four. He, blank, finished his work. Have, has, or is?",
    sub="Q4. He ____ finished his work.  (have / has / is)", pause=0.2),
  GAP("q4g", 5.0),
  S("a4", "The answer is, has. He has finished his work.", m="उसने अपना काम पूरा कर लिया है।", pause=0.6),
  S("q5", "Question five. I, blank, not know the answer. Do, am, or have?",
    sub="Q5. I ____ not know the answer.  (do / am / have)", pause=0.2),
  GAP("q5g", 5.0),
  S("a5", "The answer is, do. I do not know the answer.", m="मुझे जवाब नहीं पता।", pause=0.6),
  S("q6", "Question six. Correct the mistake. Does she goes to school?",
    sub="Q6. Correct it:  “Does she goes to school?”", pause=0.2),
  GAP("q6g", 6.0),
  S("a6", "The answer is, Does she go to school? After does, the main verb stays simple.",
    m="क्या वह स्कूल जाती है?", pause=0.6),
 ]),
 # ------------------------------------------------------------------ RECAP
 dict(id="recap", title="Recap", chapter="Quick Recap", lead=0.5, tail=0.6, segs=[
  S("r1", "Great job! Let us quickly recap.", pause=0.5),
  S("r2", "One. An auxiliary verb is a helping verb. It supports the main verb.", pause=0.45),
  S("r3", "Two. There are three families. Be, do and have.", pause=0.45),
  S("r4", "Three. They do four jobs. They show time, make questions, make negatives, and give short answers.", pause=0.45),
  S("r5", "Four. Remember the rules. He, she, it take is, was, has and does. And after does or did, the main verb stays simple.", pause=0.55),
  S("r6", "संक्षेप में, auxiliary verbs छोटी हैं, लेकिन इंग्लिश की रीढ़ हैं। इन्हें समझ लिया, तो आधी ग्रामर आसान हो जाती है।", pause=0.4),
 ]),
 # ------------------------------------------------------------------ OUTRO
 dict(id="outro", title="Outro", chapter="Homework & Next Video", lead=0.4, tail=1.2, segs=[
  S("o1", "If this lesson helped you, please like the video and subscribe to Hindi Commonsense.", pause=0.45),
  S("o2", "वीडियो पसंद आया हो तो लाइक करें, चैनल को subscribe करें, और घंटी का बटन दबाना न भूलें।", pause=0.5),
  S("o3", "Your homework. Write three sentences in the comments. One with is, one with do, and one with have.",
    m="होमवर्क: कमेंट में तीन वाक्य लिखिए।", pause=0.5),
  S("o4", "In the next video, we will learn modal verbs. Can, could, will and would. See you there. Keep learning, keep speaking!", pause=0.5),
  S("o5", "मिलते हैं अगले वीडियो में। तब तक, सीखते रहिए, बोलते रहिए!", pause=0.3),
 ]),
]

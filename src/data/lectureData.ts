export type SceneVisualType =
  | 'eliza'
  | 'turing-test'
  | 'universal-machine'
  | 'shannon-info'
  | 'perceptron'
  | 'xor-wall'
  | 'lamport-clocks'
  | 'backprop-gradient'
  | 'pagerank'
  | 'alexnet'
  | 'attention-transformer'
  | 'gpt3-llm-finale';

export interface LectureBeat {
  id: string;
  sceneId: SceneVisualType;
  visualCue: number; // 0..3 sub-animation stage inside the scene
  estimatedDurationSec: number;
  caption: string;
  voiceText: string;
  speechScript: string; // Devanagari Hindi + English terms for authentic Indian neural pronunciation
  voiceStyle: string;
  keyFormulaOrTerm?: string;
}

export interface LectureScene {
  id: SceneVisualType;
  chapterNumber: string;
  paperLabel: string;
  title: string;
  hinglishSubtitle: string;
  year: string;
  pdfPages: string;
  accentColor: string;
  keyTakeaway: string;
  beats: LectureBeat[];
}

export interface VoiceOption {
  id: 'ananya' | 'neerja' | 'madhur';
  label: string;
  persona: string;
  geminiVoice: 'Kore' | 'Zephyr' | 'Charon';
}

export const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: 'ananya',
    label: 'Ananya · Soft Hinglish (Female)',
    persona: 'Warm, soft-spoken young Indian woman speaking natural Hinglish',
    geminiVoice: 'Kore',
  },
  {
    id: 'neerja',
    label: 'Neerja · Expressive Indian (Female)',
    persona: 'Expressive young Indian female lecturer, clear English-dominant Hinglish',
    geminiVoice: 'Zephyr',
  },
  {
    id: 'madhur',
    label: 'Madhur · Steady Hinglish (Male)',
    persona: 'Calm, articulate Indian tech educator',
    geminiVoice: 'Charon',
  },
];

const BASE_STYLE =
  'Warm, soft-spoken, articulate young Indian woman professor teaching in natural Hinglish with steady pace and gentle expressive modulation.';

export const LECTURE_SCENES: LectureScene[] = [
  {
    id: 'eliza',
    chapterNumber: '01',
    paperLabel: 'The Opening Mystery',
    title: 'ELIZA & The Illusion of Understanding',
    hinglishSubtitle: 'Kya fluent bolna matlab intelligent hona hai?',
    year: '1966',
    pdfPages: 'Pages 1–12',
    accentColor: '#38BDF8',
    keyTakeaway: 'Understanding was in the human—not in the machine.',
    beats: [
      {
        id: 's01_b1',
        sceneId: 'eliza',
        visualCue: 0,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'The 1966 Chat Hook',
        caption:
          'Namaste! Aaj hum samjhenge woh 10 research papers jinhone modern AI banaya. Pehle ek chat dekhte hain...',
        voiceText:
          'Namaste dosto! Aaj hum ek bahut hi fascinating journey par chal rahe hain — The Ten Papers That Made AI. <breath> Shuru karne se pehle, screen par yeh chhoti si chat dekhiye. Ek insaan likhta hai: "I feel nobody understands me." Aur saamne se jawab aata hai: "Why do you think nobody understands you?"',
        speechScript:
          'नमस्ते दोस्तों! आज हम एक बहुत ही fascinating journey पर चल रहे हैं — The Ten Papers That Made AI. शुरू करने से पहले, screen पर यह छोटी सी chat देखिए। एक इंसान लिखता है: "I feel nobody understands me." और सामने से जवाब आता है: "Why do you think nobody understands you?"',
        voiceStyle: `${BASE_STYLE} Intriguing, storytelling opening tone.`,
      },
      {
        id: 's01_b2',
        sceneId: 'eliza',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Joseph Weizenbaum · MIT 1966',
        caption:
          'Yeh doosra participant koi insaan nahi tha—yeh 1966 ka ELIZA bot tha, jise MIT mein Joseph Weizenbaum ne likha.',
        voiceText:
          'Padhkar lagta hai na ki do log aapas mein baat kar rahe hain? <breath> Lekin sach yeh hai ki doosri taraf koi insaan tha hi nahi! Yeh tha ELIZA — 1966 mein MIT ke Joseph Weizenbaum dwara banaya gaya ek simple computer program.',
        speechScript:
          'पढ़कर लगता है ना कि दो लोग आपस में बात कर रहे हैं? लेकिन सच यह है कि दूसरी तरफ़ कोई इंसान था ही नहीं! यह था ELIZA — 1966 में MIT के Joseph Weizenbaum द्वारा बनाया गया एक simple computer program.',
        voiceStyle: `${BASE_STYLE} Surprising reveal with clear emphasis on ELIZA.`,
      },
      {
        id: 's01_b3',
        sceneId: 'eliza',
        visualCue: 2,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Pattern → Flip Pronoun → Ask Back',
        caption:
          'ELIZA sirf 3 steps karta tha: pattern match karo, pronoun flip karo ("I" se "you"), aur sawaal wapas puch lo!',
        voiceText:
          'Aur jaante hain ELIZA ka poora magic sirf teen steps mein chhupa tha? Step one: ek familiar sentence shape dhoondho, jaise "I often feel X." Step two: pronouns flip karo — "I" ban gaya "you", "me" ban gaya "you". Step three: wahi baat sawaal banakar wapas puch lo — "Do you often feel stressed about studies?"',
        speechScript:
          'और जानते हैं ELIZA का पूरा magic सिर्फ़ तीन steps में छुपा था? Step one: एक familiar sentence shape ढूँढो, जैसे "I often feel X." Step two: pronouns flip करो — "I" बन गया "you", "me" बन गया "you". Step three: वही बात सवाल बनाकर वापस पूछ लो — "Do you often feel stressed about studies?"',
        voiceStyle: `${BASE_STYLE} Crisp, rhythmic step-by-step explanation.`,
      },
      {
        id: 's01_b4',
        sceneId: 'eliza',
        visualCue: 3,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'The ELIZA Effect',
        caption:
          'ELIZA ne kuch samjha nahi, kuch seekha nahi—par insaan ne apna matlab khud joda. Sounding human ≠ Being intelligent!',
        voiceText:
          'Ise kehte hain The ELIZA Effect. ELIZA ne kuch bhi nahi samjha, na seekha, na reason kiya. <breath> Lekin fluent language dekhkar insaanon ne socha ki machine unhe samajh rahi hai. Yaad rakhiye: understanding insaan ke dimaag mein thi, machine mein nahi!',
        speechScript:
          'इसे कहते हैं The ELIZA Effect. ELIZA ने कुछ भी नहीं समझा, ना सीखा, ना reason किया। लेकिन fluent language देखकर इंसानों ने सोचा कि machine उन्हें समझ रही है। याद रखिए: understanding इंसान के दिमाग़ में थी, machine में नहीं!',
        voiceStyle: `${BASE_STYLE} Thoughtful, philosophical emphasis.`,
      },
    ],
  },
  {
    id: 'turing-test',
    chapterNumber: '02',
    paperLabel: 'The Benchmark Question',
    title: 'Alan Turing & The Imitation Game',
    hinglishSubtitle: 'Machine "think" karti hai ya sirf imitate karti hai?',
    year: '1950',
    pdfPages: 'Pages 13–17',
    accentColor: '#0284C7',
    keyTakeaway: 'Intelligent-looking behaviour ≠ Human-like mind.',
    beats: [
      {
        id: 's02_b1',
        sceneId: 'turing-test',
        visualCue: 0,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Can machines think?',
        caption:
          'Agar sirf accha bolna intelligence nahi hai, toh hum machine ko test kaise karein? Chaliye 1950 mein Alan Turing ke paas!',
        voiceText:
          'Toh ab ek bada sawaal uthta hai: agar ELIZA bina samjhe human jaisi baat kar sakti hai, toh hum kaise test karein ki koi machine sach mein intelligent hai ya nahi? <breath> Is sawaal ke liye humein 1950 mein Alan Turing ke paas jaana hoga.',
        speechScript:
          'तो अब एक बड़ा सवाल उठता है: अगर ELIZA बिना समझे human जैसी बात कर सकती है, तो हम कैसे test करें कि कोई machine सच में intelligent है या नहीं? इस सवाल के लिए हमें 1950 में Alan Turing के पास जाना होगा।',
        voiceStyle: `${BASE_STYLE} Curious, transitional framing.`,
      },
      {
        id: 's02_b2',
        sceneId: 'turing-test',
        visualCue: 1,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Imitation Game Setup',
        caption:
          'Turing ne kaha "think" word vague hai. Unhone pucha: Kya machine text chat mein insaan ko imitate kar sakti hai?',
        voiceText:
          'Turing ne apna famous paper shuru kiya: "Can machines think?" Par unhone kaha ki "think" shabd bahut vague hai, ise directly measure nahi kar sakte. Isliye unhone sawaal badal diya: "Can a machine imitate human conversation?" Andar kya ho raha hai mat pucho, bahar ka behaviour judge karo.',
        speechScript:
          'Turing ने अपना famous paper शुरू किया: "Can machines think?" पर उन्होंने कहा कि "think" शब्द बहुत vague है, इसे directly measure नहीं कर सकते। इसलिए उन्होंने सवाल बदल दिया: "Can a machine imitate human conversation?" अंदर क्या हो रहा है मत पूछो, बाहर का behaviour judge करो।',
        voiceStyle: `${BASE_STYLE} Clear, analytical distinction.`,
      },
      {
        id: 's02_b3',
        sceneId: 'turing-test',
        visualCue: 2,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Behaviour ≠ Consciousness',
        caption:
          'Turing Test behaviour check karta hai—yeh understanding, emotion, consciousness ya truth-awareness proof nahi karta.',
        voiceText:
          'Turing Test mein ek Judge text ke through do hidden participants se chat karta hai — ek human aur ek machine. Agar Judge reliably machine ko pakad nahi paaya, toh machine pass! <breath> Lekin dhyaan rahe: pass hona sirf behaviour prove karta hai — understanding, emotion ya consciousness nahi.',
        speechScript:
          'Turing Test में एक Judge text के through दो hidden participants से chat करता है — एक human और एक machine. अगर Judge reliably machine को पकड़ नहीं पाया, तो machine pass! लेकिन ध्यान रहे: pass होना सिर्फ़ behaviour prove करता है — understanding, emotion या consciousness नहीं।',
        voiceStyle: `${BASE_STYLE} Balanced, nuanced educator tone.`,
      },
    ],
  },
  {
    id: 'universal-machine',
    chapterNumber: '03',
    paperLabel: 'Paper 1 · Alan Turing',
    title: 'One Universal Programmable Machine',
    hinglishSubtitle: 'Har kaam ke liye nayi machine kyun? Ek hardware, hazaar programs!',
    year: '1936',
    pdfPages: 'Pages 18–25',
    accentColor: '#10B981',
    keyTakeaway: 'AI could now exist as software on general-purpose hardware.',
    beats: [
      {
        id: 's03_b1',
        sceneId: 'universal-machine',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Rule Explosion Problem',
        caption:
          'ELIZA mein rules insaan ne likhe. Par ek dog ko pehchanne ke saare rules — ear, fur, lighting — likhna namumkin hai!',
        voiceText:
          'Ab tak machines wahi rules follow karti thi jo programmer likhta tha. Par sochiye, agar aapko ek photo mein dog pehchanne ke saare rules code karne hon — ear shape, body size, fur texture, camera angle, lighting — toh kya aap likh paayenge? Bilkul nahi! Jab hum rules nahi likh sakte, toh machine ko examples se seekhna hoga.',
        speechScript:
          'अब तक machines वही rules follow करती थीं जो programmer लिखता था। पर सोचिए, अगर आपको एक photo में dog पहचानने के सारे rules code करने हों — ear shape, body size, fur texture, camera angle, lighting — तो क्या आप लिख पाएँगे? बिल्कुल नहीं! जब हम rules नहीं लिख सकते, तो machine को examples से सीखना होगा।',
        voiceStyle: `${BASE_STYLE} Relatable example with gentle emphasis.`,
      },
      {
        id: 's03_b2',
        sceneId: 'universal-machine',
        visualCue: 1,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Paper 1 · Turing 1936',
        caption:
          'Learning se pehle 2 foundations chahiye the: Computation aur Information. 1936 mein Turing ne Universal Machine imagine ki.',
        voiceText:
          'Lekin machine ke seekhne se pehle do buniyaadi cheezein zaroori thi: pehli, ek aisi machine jo koi bhi procedure run kar sake, aur doosri, information ko measure karne ka tareeka. <breath> 1936 mein Paper One aaya — Alan Turing ne dikhaya ki har alag kaam ke liye alag machine banane ki zaroorat nahi hai.',
        speechScript:
          'लेकिन machine के सीखने से पहले दो बुनियादी चीज़ें ज़रूरी थीं: पहली, एक ऐसी machine जो कोई भी procedure run कर सके, और दूसरी, information को measure करने का तरीक़ा। 1936 में Paper One आया — Alan Turing ने दिखाया कि हर अलग काम के लिए अलग machine बनाने की ज़रूरत नहीं है।',
        voiceStyle: `${BASE_STYLE} Foundational, clear historical weight.`,
      },
      {
        id: 's03_b3',
        sceneId: 'universal-machine',
        visualCue: 2,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Same Hardware → Software AI',
        caption:
          'Aapka ek hi laptop Calculator, Game, Browser, Code Editor aur AI model sab chala sakta hai — kyunki AI ab software ban sakta tha!',
        voiceText:
          'Ek hi Universal Machine alag-alag programs — Program A, Program B, Program C — padhkar alag computations kar sakti hai! Aaj aapka ek hi laptop calculator bhi hai, game console bhi, browser bhi, aur code editor bhi. <breath> Iska matlab tha ki ab AI bhi ek software program ki tarah kisi bhi computer par chal sakta tha!',
        speechScript:
          'एक ही Universal Machine अलग-अलग programs — Program A, Program B, Program C — पढ़कर अलग computations कर सकती है! आज आपका एक ही laptop calculator भी है, game console भी, browser भी, और code editor भी। इसका मतलब था कि अब AI भी एक software program की तरह किसी भी computer पर चल सकता था!',
        voiceStyle: `${BASE_STYLE} Crisp and connecting past to modern laptops.`,
      },
    ],
  },
  {
    id: 'shannon-info',
    chapterNumber: '04',
    paperLabel: 'Paper 2 · Claude Shannon',
    title: 'Bits, Information & Prediction',
    hinglishSubtitle: 'Text, photo aur awaaz sab 0 aur 1 mein kaise badle?',
    year: '1948',
    pdfPages: 'Pages 26–31',
    accentColor: '#F59E0B',
    keyTakeaway: 'The harder the next piece is to predict, the more information it carries.',
    beats: [
      {
        id: 's04_b1',
        sceneId: 'shannon-info',
        visualCue: 0,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Common Numerical Form (0 & 1)',
        caption:
          'Universal machine ready thi, par woh process kya karegi? Text, Image, Sound ko ek common digital form — 0 aur 1 — mein badalna zaroori tha.',
        voiceText:
          'Machine toh ready ho gayi, par yeh machine process kya karegi? Hum insaan text padhte hain, images dekhte hain, aur sound sunte hain. Lekin computer ko sirf numbers samajh aate hain. <breath> 1948 mein Paper Two aaya — Claude Shannon ne bataya ki har tarah ke media ko 0 aur 1 ke common digital form mein represent kiya ja sakta hai.',
        speechScript:
          'Machine तो ready हो गई, पर यह machine process क्या करेगी? हम इंसान text पढ़ते हैं, images देखते हैं, और sound सुनते हैं। लेकिन computer को सिर्फ़ numbers समझ आते हैं। 1948 में Paper Two आया — Claude Shannon ने बताया कि हर तरह के media को zero और one के common digital form में represent किया जा सकता है।',
        voiceStyle: `${BASE_STYLE} Lucid, crisp explanation of digitization.`,
      },
      {
        id: 's04_b2',
        sceneId: 'shannon-info',
        visualCue: 1,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Surprise = Information Content',
        caption:
          '"The sun rose in the ___" (predictable = kam info) vs "The lottery number is ___" (unpredictable = zyada info).',
        voiceText:
          'Shannon ne ek aur kamaal ki baat kahi: information sirf storage nahi, prediction ke baare mein bhi hai! <breath> Agar main kahun "The sun rose in the..." toh aap turant bolenge "East" — yeh predictable hai, isme nayi information kam hai. Par agar kahun "The lottery number is..." toh aap guess nahi kar sakte — jitna mushkil predict karna, utni zyada information!',
        speechScript:
          'Shannon ने एक और कमाल की बात कही: information सिर्फ़ storage नहीं, prediction के बारे में भी है! अगर मैं कहूँ "The sun rose in the..." तो आप तुरंत बोलेंगे "East" — यह predictable है, इसमें नई information कम है। पर अगर कहूँ "The lottery number is..." तो आप guess नहीं कर सकते — जितना मुश्किल predict करना, उतनी ज़्यादा information!',
        voiceStyle: `${BASE_STYLE} Animated, contrasting tone for the two examples.`,
      },
      {
        id: 's04_b3',
        sceneId: 'shannon-info',
        visualCue: 2,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Language Patterns',
        caption:
          '"Capital of France is Paris", "Cat sat on the mat" — language mein repeated patterns hain. Kya machine bhi seekh sakti hai?',
        voiceText:
          'Ab dekhiye: "The capital of France is ___", "The cat sat on the ___", "Once upon a ___". Aapne yeh blanks turant bhar diye kyunki language mein repeated patterns hote hain. <breath> Turing ne machine di, Shannon ne numbers aur prediction ka math diya. Ab agla sawaal tha: kya machine examples se seekh sakti hai?',
        speechScript:
          'अब देखिए: "The capital of France is blank", "The cat sat on the blank", "Once upon a blank". आपने यह blanks तुरंत भर दिए क्योंकि language में repeated patterns होते हैं। Turing ने machine दी, Shannon ने numbers और prediction का math दिया। अब अगला सवाल था: क्या machine examples से सीख सकती है?',
        voiceStyle: `${BASE_STYLE} Building anticipation toward Machine Learning.`,
      },
    ],
  },
  {
    id: 'perceptron',
    chapterNumber: '05',
    paperLabel: 'Paper 3 · Frank Rosenblatt',
    title: 'The Perceptron: Learning From Mistakes',
    hinglishSubtitle: 'Human rule nahi likhta — machine weights adjust karke seekhti hai!',
    year: '1958',
    pdfPages: 'Pages 32–40',
    accentColor: '#059669',
    keyTakeaway: 'Learning means improving by changing internal weights after mistakes.',
    beats: [
      {
        id: 's05_b1',
        sceneId: 'perceptron',
        visualCue: 0,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Sunny + Free → GO',
        caption:
          'Maan lo decide karna hai: Bahar jaayein ya nahi? Sunny+Free=GO, Sunny+Busy=STAY, Cloudy+Free=STAY. Cloudy+Busy kya hoga?',
        voiceText:
          '1958 mein aaya Paper Three — Frank Rosenblatt ka Perceptron! Maan lijiye humein decide karna hai: "Should I go outside?" <breath> Examples dekhiye: Sunny aur Free ho toh GO. Sunny aur Busy ho toh STAY. Cloudy aur Free ho toh STAY. Toh Cloudy aur Busy par kya hoga? Bilkul, STAY! Maine aapko rule nahi bataya, aapne examples se rule khud dhoondh liya.',
        speechScript:
          '1958 में आया Paper Three — Frank Rosenblatt का Perceptron! मान लीजिए हमें decide करना है: "Should I go outside?" Examples देखिए: Sunny और Free हो तो GO. Sunny और Busy हो तो STAY. Cloudy और Free हो तो STAY. तो Cloudy और Busy पर क्या होगा? बिल्कुल, STAY! मैंने आपको rule नहीं बताया, आपने examples से rule ख़ुद ढूँढ लिया।',
        voiceStyle: `${BASE_STYLE} Interactive, conversational quiz pacing.`,
      },
      {
        id: 's05_b2',
        sceneId: 'perceptron',
        visualCue: 1,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Score = Sunny·w₁ + Free·w₂',
        caption:
          'Perceptron ek artificial neuron hai: har input ko uske weight se multiply karo, jodo, aur threshold se compare karo.',
        voiceText:
          'Traditional programming mein insaan rule likhta hai aur machine follow karti hai. Perceptron mein insaan sirf examples deta hai aur machine apne internal weights adjust karti hai! <breath> Formula dekhiye: Score barabar Sunny guna weight w1, plus Free guna weight w2. Agar yeh score threshold tak pahunch gaya toh GO, warna STAY.',
        speechScript:
          'Traditional programming में इंसान rule लिखता है और machine follow करती है। Perceptron में इंसान सिर्फ़ examples देता है और machine अपने internal weights adjust करती है! Formula देखिए: Score बराबर Sunny गुना weight w1, plus Free गुना weight w2. अगर यह score threshold तक पहुँच गया तो GO, वरना STAY.',
        voiceStyle: `${BASE_STYLE} Clear mathematical breakdown.`,
      },
      {
        id: 's05_b3',
        sceneId: 'perceptron',
        visualCue: 2,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'w=(0,0) ❌ → Update → w=(1,1) ✅',
        caption:
          'Shuru mein w1=0, w2=0 par galat jawab (0 < 2, STAY ❌). Galti se weights badhkar w1=1, w2=1 hue -> Score 2 -> GO ✅!',
        voiceText:
          'Chaliye live dekhte hain! Shuru mein machine bekar guess karti hai: w1 zero aur w2 zero, threshold hai 2. Sunny 1 aur Free 1 daalne par score aaya 1 times 0 plus 1 times 0, yaani 0 — output aaya STAY, jo ki galat hai! <breath> Is galti ke baad machine weights badhati hai: w1=1, w2=1. Ab 1 times 1 plus 1 times 1 barabar 2 — output aaya GO! Yaani saari learning in badle hue weights mein store ho gayi.',
        speechScript:
          'चलिए live देखते हैं! शुरू में machine बेकार guess करती है: w1 zero और w2 zero, threshold है 2. Sunny 1 और Free 1 डालने पर score आया 1 times 0 plus 1 times 0, यानी 0 — output आया STAY, जो कि ग़लत है! इस ग़लती के बाद machine weights बढ़ाती है: w1 equals 1, w2 equals 1. अब 1 times 1 plus 1 times 1 बराबर 2 — output आया GO! यानी सारी learning इन बदले हुए weights में store हो गई।',
        voiceStyle: `${BASE_STYLE} Step-by-step arithmetic clarity.`,
      },
      {
        id: 's05_b4',
        sceneId: 'perceptron',
        visualCue: 3,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: '5-Step Learning Loop',
        caption:
          'Guess → Compare → Measure Errors → Adjust Weights → Repeat. Yeh simple loop AND/OR seekh gaya—par kya ek neuron kaafi tha?',
        voiceText:
          'Yeh paanch steps ka loop dekhiye: Guess, Compare, Measure Errors, Adjust Weights, aur Repeat. Aaj ka giant AI bhi isi basic loop par chalta hai! <breath> Ek perceptron AND aur OR jaise simple yes/no patterns toh seekh gaya. Par sawaal yeh tha: kya sirf ek neuron duniya ka har pattern seekh sakta hai?',
        speechScript:
          'यह पाँच steps का loop देखिए: Guess, Compare, Measure Errors, Adjust Weights, और Repeat. आज का giant AI भी इसी basic loop पर चलता है! एक perceptron AND और OR जैसे simple yes-no patterns तो सीख गया। पर सवाल यह था: क्या सिर्फ़ एक neuron दुनिया का हर pattern सीख सकता है?',
        voiceStyle: `${BASE_STYLE} Building tension toward the Perceptron limitation.`,
      },
    ],
  },
  {
    id: 'xor-wall',
    chapterNumber: '06',
    paperLabel: 'Paper 4 · Minsky & Papert',
    title: 'The XOR Wall & Power of Hidden Layers',
    hinglishSubtitle: 'Ek seedhi line diagonal points ko alag nahi kar sakti!',
    year: '1969',
    pdfPages: 'Pages 41–50',
    accentColor: '#E11D48',
    keyTakeaway: 'One neuron can only draw one straight boundary; layers solve complex patterns.',
    beats: [
      {
        id: 's06_b1',
        sceneId: 'xor-wall',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'XOR: Exactly One Input = 1',
        caption:
          '2 switches aur 1 bulb: light tabhi ON hogi jab EXACTLY ek switch ON ho. Dono ON (1,1) par bulb OFF! Ise XOR kehte hain.',
        voiceText:
          '1969 mein Paper Four aaya — Minsky aur Papert ne dikhaya ki ek akela neuron ek hard deewar se takra jaata hai! <breath> Is chhote se 4-case puzzle ko dekhiye: do switches hain A aur B. Light tabhi ON hogi jab exact ek switch active ho. Jab dono OFF hon toh OFF, ek ON ho toh ON, aur jab dono ON hon tab bhi OFF! Ise kehte hain XOR — Exclusive OR.',
        speechScript:
          '1969 में Paper Four आया — Minsky और Papert ने दिखाया कि एक अकेला neuron एक hard दीवार से टकरा जाता है! इस छोटे से 4-case puzzle को देखिए: दो switches हैं A और B. Light तभी ON होगी जब exact एक switch active हो। जब दोनों OFF हों तो OFF, एक ON हो तो ON, और जब दोनों ON हों तब भी OFF! इसे कहते हैं XOR — Exclusive OR.',
        voiceStyle: `${BASE_STYLE} Engaging puzzle setup.`,
      },
      {
        id: 's06_b2',
        sceneId: 'xor-wall',
        visualCue: 1,
        estimatedDurationSec: 19,
        keyFormulaOrTerm: 'Linear Separability Wall',
        caption:
          'Graph dekho: ON points (0,1) aur (1,0) diagonal par hain, OFF points (0,0) aur (1,1) doosre diagonal par. Ek seedhi line fail!',
        voiceText:
          'Ab graph par dekhiye! X-axis par Switch A aur Y-axis par Switch B. ON waale points (0,1) aur (1,0) ek diagonal par hain, aur OFF waale points (0,0) aur (1,1) doosre diagonal par. <breath> Ek single neuron sirf ek seedhi line — ek straight cut — bana sakta hai! Aap line kahin bhi ghuma lo, threshold kuch bhi rakh lo, ek seedhi line inhe alag nahi kar sakti. Zyada data ya zyada training se bhi kuch nahi hoga — model hi bahut simple tha!',
        speechScript:
          'अब graph पर देखिए! X-axis पर Switch A और Y-axis पर Switch B. ON वाले points (0,1) और (1,0) एक diagonal पर हैं, और OFF वाले points (0,0) और (1,1) दूसरे diagonal पर। एक single neuron सिर्फ़ एक सीधी line — एक straight cut — बना सकता है! आप line कहीं भी घुमा लो, threshold कुछ भी रख लो, एक सीधी line इन्हें अलग नहीं कर सकती। ज़्यादा data या ज़्यादा training से भी कुछ नहीं होगा — model ही बहुत simple था!',
        voiceStyle: `${BASE_STYLE} Visual emphasis on the graph geometry.`,
      },
      {
        id: 's06_b3',
        sceneId: 'xor-wall',
        visualCue: 2,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Hidden Layer = Sub-Decisions',
        caption:
          'Solution: Do chhote decisions jodo! Neuron 1: "At least one ON?", Neuron 2: "Both ON?" → Final Neuron: "Exactly one?"',
        voiceText:
          'Toh iska solution kya tha? Chhote decisions ko combine karna! <breath> Humne beech mein ek Hidden Layer daali. Pehla hidden neuron poochta hai: "Kya kam se kam ek switch ON hai?" Doosra poochta hai: "Kya dono ON hain?" Phir output neuron in dono answers ko milakar aasani se bata deta hai ki exact ek ON hai ya nahi!',
        speechScript:
          'तो इसका solution क्या था? छोटे decisions को combine करना! हमने बीच में एक Hidden Layer डाली। पहला hidden neuron पूछता है: "क्या कम से कम एक switch ON है?" दूसरा पूछता है: "क्या दोनों ON हैं?" फिर output neuron इन दोनों answers को मिलाकर आसानी से बता देता है कि exact एक ON है या नहीं!',
        voiceStyle: `${BASE_STYLE} Triumphant, aha-moment clarity.`,
      },
      {
        id: 's06_b4',
        sceneId: 'xor-wall',
        visualCue: 3,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Credit Assignment Problem',
        caption:
          'Multiple hidden layers = Deep Neural Network! Par nayi musibat: agar final output galat ho, toh kaunse weight ki galti thi?',
        voiceText:
          'Jab network mein ek se zyada hidden layers aa jaati hain, toh use hum Deep Neural Network kehte hain. <breath> Lekin layers ne ek aur mushkil sawaal khada kar diya: agar final output galat aaya, toh beech ke kis layer, kis neuron, aur kis weight ne kitni galti ki? Ise kaise theek karein?',
        speechScript:
          'जब network में एक से ज़्यादा hidden layers आ जाती हैं, तो उसे हम Deep Neural Network कहते हैं। लेकिन layers ने एक और मुश्किल सवाल खड़ा कर दिया: अगर final output ग़लत आया, तो बीच के किस layer, किस neuron, और किस weight ने कितनी ग़लती की? इसे कैसे ठीक करें?',
        voiceStyle: `${BASE_STYLE} Thoughtful cliffhanger leading into next problem.`,
      },
    ],
  },
  {
    id: 'lamport-clocks',
    chapterNumber: '07',
    paperLabel: 'Paper 5 · Leslie Lamport',
    title: 'Logical Clocks & Distributed Order',
    hinglishSubtitle: 'Jab alag computers ki ghadi galat ho, toh order kaise tay ho?',
    year: '1978',
    pdfPages: 'Pages 51–58',
    accentColor: '#8B5CF6',
    keyTakeaway: 'Order matters more than wall-clock time; infrastructure for multi-GPU AI.',
    beats: [
      {
        id: 's07_b1',
        sceneId: 'lamport-clocks',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Clock Skew Paradox',
        caption:
          'P ki ghadi mein 10:05 hain, Q mein 10:02. P ne message bheja aur Q ko 10:02 par mila—logs mein Receive, Send se pehle dikhta hai!',
        voiceText:
          'Jab neural network researchers layers train karne mein uljhe the, tab distributed systems mein ek alag problem badh rahi thi. Ek computer ko manage karna aasan hai, par jab bahut saare computers saath kaam karein, toh unki physical clocks kabhi perfectly sync nahi hotin! <breath> Maan lo P ki ghadi mein 10:05 par message bheja gaya, aur Q ki ghadi jo peeche chal rahi hai, wahan 10:02 par receive hua. Logs mein aisa lagega ki message bhejne se pehle hi mil gaya!',
        speechScript:
          'जब neural network researchers layers train करने में उलझे थे, तब distributed systems में एक अलग problem बढ़ रही थी। एक computer को manage करना आसान है, पर जब बहुत सारे computers साथ काम करें, तो उनकी physical clocks कभी perfectly sync नहीं होतीं! मान लो P की घड़ी में 10:05 पर message भेजा गया, और Q की घड़ी जो पीछे चल रही है, वहाँ 10:02 पर receive हुआ। Logs में ऐसा लगेगा कि message भेजने से पहले ही मिल गया!',
        voiceStyle: `${BASE_STYLE} Storytelling pace highlighting the paradox.`,
      },
      {
        id: 's07_b2',
        sceneId: 'lamport-clocks',
        visualCue: 1,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'New = max(local, received) + 1',
        caption:
          'Lamport (1978): Exact time bhool jao, logical counter rakho! Q=1, received=2 → New counter = max(1, 2) + 1 = 3. Send(2) → Receive(3)!',
        voiceText:
          '1978 mein Paper Five aaya — Leslie Lamport ne kaha: exact wall-clock time bhool jaao, bas logical order track karo ki kya kis-ke pehle hua! <breath> Har computer ek simple counter rakhta hai. Har local event par counter plus 1. Message bhejte waqt apna counter saath bhejo. Aur receiver rule lagata hai: max of local counter and received timestamp, plus 1! Jaise Q ka counter 1 tha aur P se 2 aaya, toh Q jump karke max(1, 2) + 1 yaani 3 ho jaayega!',
        speechScript:
          '1978 में Paper Five आया — Leslie Lamport ने कहा: exact wall-clock time भूल जाओ, बस logical order track करो कि क्या किसके पहले हुआ! हर computer एक simple counter रखता है। हर local event पर counter plus 1. Message भेजते वक़्त अपना counter साथ भेजो। और receiver rule लगाता है: max of local counter and received timestamp, plus 1! जैसे Q का counter 1 था और P से 2 आया, तो Q jump करके max(1, 2) + 1 यानी 3 हो जाएगा!',
        voiceStyle: `${BASE_STYLE} Crisp algorithmic walkthrough.`,
      },
      {
        id: 's07_b3',
        sceneId: 'lamport-clocks',
        visualCue: 2,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Multi-GPU Infrastructure',
        caption:
          'Lamport clocks koi learning algorithm nahi hain—par modern AI ke hazaaron GPUs ko reliably coordinate karne ki backbone hain.',
        voiceText:
          'Ab dhyaan dijiye: Lamport clocks ne machines ko seekhna nahi sikhaya, woh learning algorithm nahi hai. <breath> Lekin aaj ke bade AI models hazaaron GPUs aur machines par train hote hain — unhe data aur weight updates reliably exchange karne ke liye Lamport ki logical ordering waali infrastructure ki zaroorat padti hai.',
        speechScript:
          'अब ध्यान दीजिए: Lamport clocks ने machines को सीखना नहीं सिखाया, वह learning algorithm नहीं है। लेकिन आज के बड़े AI models हज़ारों GPUs और machines पर train होते हैं — उन्हें data और weight updates reliably exchange करने के लिए Lamport की logical ordering वाली infrastructure की ज़रूरत पड़ती है।',
        voiceStyle: `${BASE_STYLE} Grounded systems-engineering perspective.`,
      },
    ],
  },
  {
    id: 'backprop-gradient',
    chapterNumber: '08',
    paperLabel: 'Paper 6 · Rumelhart, Hinton & Williams',
    title: 'Backpropagation & Gradient Descent',
    hinglishSubtitle: 'Galti ka hisaab peeche bhejo, aur dhalan par neeche utro!',
    year: '1986',
    pdfPages: 'Pages 59–65',
    accentColor: '#EC4899',
    keyTakeaway: 'Backpropagation finds which way is downhill; Gradient Descent steps down.',
    beats: [
      {
        id: 's08_b1',
        sceneId: 'backprop-gradient',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Proportional Blame Assignment',
        caption:
          'Photo Dog ki thi, par network ne "CAT ❌" bola! Jaise failed group project mein har member ko barabar blame nahi milta...',
        voiceText:
          'Chaliye ab apne deep neural network waale sawaal par wapas aate hain! 1986 mein Paper Six aaya — Rumelhart, Hinton aur Williams ka Backpropagation. <breath> Maan lijiye aapne network ko ek Dog ki photo di aur usne bol diya CAT! Ab galti kiski hai? Jaise ek failed group project mein har member ko barabar blame nahi milta, waise hi har weight ne error mein barabar hissa nahi daala.',
        speechScript:
          'चलिए अब अपने deep neural network वाले सवाल पर वापस आते हैं! 1986 में Paper Six आया — Rumelhart, Hinton और Williams का Backpropagation. मान लीजिए आपने network को एक Dog की photo दी और उसने बोल दिया CAT! अब ग़लती किसकी है? जैसे एक failed group project में हर member को बराबर blame नहीं मिलता, वैसे ही हर weight ने error में बराबर हिस्सा नहीं डाला।',
        voiceStyle: `${BASE_STYLE} Vivid group-project analogy, relatable delivery.`,
      },
      {
        id: 's08_b2',
        sceneId: 'backprop-gradient',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Backpropagation (Backward Error Flow)',
        caption:
          'Weight A ne strongly CAT push kiya → Badi correction. Weight B ka asar na ke barabar → Tiny correction. Error peeche travel karta hai!',
        voiceText:
          'Jis Weight A ne output ko strongly CAT ki taraf dhakela, use badi correction milegi. Jis Weight B ne mushkil se asar daala, use chhoti si correction. <breath> Backpropagation yahi karta hai: woh final error ko output se peeche har layer, har neuron, aur har weight tak wapas bhejta hai aur calculate karta hai ki kis weight ka kitna contribution tha.',
        speechScript:
          'जिस Weight A ने output को strongly CAT की तरफ़ धकेला, उसे बड़ी correction मिलेगी। जिस Weight B ने मुश्किल से असर डाला, उसे छोटी सी correction. Backpropagation यही करता है: वह final error को output से पीछे हर layer, हर neuron, और हर weight तक वापस भेजता है और calculate करता है कि किस weight का कितना contribution था।',
        voiceStyle: `${BASE_STYLE} Smooth, flowing conceptual explanation.`,
      },
      {
        id: 's08_b3',
        sceneId: 'backprop-gradient',
        visualCue: 2,
        estimatedDurationSec: 19,
        keyFormulaOrTerm: 'Gradient Descent (Slope → Downhill)',
        caption:
          'Graph dekho: Y-axis par Error, X-axis par Weights. Slope check karo aur ek chhota downhill step lo—taaki error minimum par aaye!',
        voiceText:
          'Ab jab pata chal gaya ki har weight ko kis taraf badalna hai, toh aata hai Gradient Descent! Is graph ko dekhiye: Y-axis par Error aur X-axis par Weights. <breath> Hum apni current position par slope check karte hain, aur dhalan ki taraf ek chhota sa downhill step lete hain. Simple words mein: Backpropagation batata hai kis taraf neeche jaana hai, aur Gradient Descent weight ko us direction mein move karta hai!',
        speechScript:
          'अब जब पता चल गया कि हर weight को किस तरफ़ बदलना है, तो आता है Gradient Descent! इस graph को देखिए: Y-axis पर Error और X-axis पर Weights. हम अपनी current position पर slope check करते हैं, और ढलान की तरफ़ एक छोटा सा downhill step लेते हैं। Simple words में: Backpropagation बताता है किस तरफ़ नीचे जाना है, और Gradient Descent weight को उस direction में move करता है!',
        voiceStyle: `${BASE_STYLE} Calm, visual graph narration.`,
      },
      {
        id: 's08_b4',
        sceneId: 'backprop-gradient',
        visualCue: 3,
        estimatedDurationSec: 12,
        keyFormulaOrTerm: 'Deep Learning Training Cycle',
        caption:
          'Forward Pass → Prediction + Loss → Backpropagation → Weight Update → Repeat. Layers ab trainable ban gayi thin!',
        voiceText:
          'Toh ab poora 5-step loop ban gaya: Forward Pass, Prediction aur Loss, Backpropagation, Weight Update, aur Repeat. Ab deep neural networks sirf powerful hi nahi, trainable bhi ban chuke the!',
        speechScript:
          'तो अब पूरा 5-step loop बन गया: Forward Pass, Prediction और Loss, Backpropagation, Weight Update, और Repeat. अब deep neural networks सिर्फ़ powerful ही नहीं, trainable भी बन चुके थे!',
        voiceStyle: `${BASE_STYLE} Decisive milestone tone.`,
      },
    ],
  },
  {
    id: 'pagerank',
    chapterNumber: '09',
    paperLabel: 'Paper 7 · Page & Brin',
    title: 'PageRank & The Web Data Ecosystem',
    hinglishSubtitle: 'Algorithm ready tha—par seekhne ke liye itna saara data kahan se aata?',
    year: '1998',
    pdfPages: 'Pages 66–70',
    accentColor: '#0EA5E9',
    keyTakeaway: 'PageRank organized web text, building the data infrastructure later AI used.',
    beats: [
      {
        id: 's09_b1',
        sceneId: 'pagerank',
        visualCue: 0,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Millions of Unorganized Pages',
        caption:
          'Machines seekh sakti thin, par unhe hazaaron nahi, laakhon examples chahiye the. Tabhi 1998 mein internet tezi se phail raha tha!',
        voiceText:
          'Ab neural networks seekhne ko taiyaar the, par ek bada sawaal tha: itna saara data — itne saare text aur images — aayenge kahan se? <breath> 1998 mein World Wide Web tezi se explode ho raha tha. Aap "learn programming" search karte, toh laakhon pages match ho jaate — par kaunsa page sabse upar dikhna chahiye?',
        speechScript:
          'अब neural networks सीखने को तैयार थे, पर एक बड़ा सवाल था: इतना सारा data — इतने सारे text और images — आएँगे कहाँ से? 1998 में World Wide Web तेज़ी से explode हो रहा था। आप "learn programming" search करते, तो लाखों pages match हो जाते — पर कौनसा page सबसे ऊपर दिखना चाहिए?',
        voiceStyle: `${BASE_STYLE} Curious historical framing.`,
      },
      {
        id: 's09_b2',
        sceneId: 'pagerank',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Weighted Link Votes',
        caption:
          'PageRank: Har link ek vote hai (Page A → Page B). Lekin ek Major University ka vote ek Random Blog ke vote se kahin zyada wazandaar hai!',
        voiceText:
          'Paper Seven — Larry Page aur Sergey Brin ka PageRank! Unka idea brilliant tha: web par har hyperlink ek recommendation ya ek vote ki tarah hai. Agar Page A, Page B ko link karta hai, matlab woh B ko recommend kar raha hai. <breath> Lekin har vote barabar nahi hota! Kisi random blog ke link se kahin zyada taqatwar vote kisi major university ki website ka link hota hai.',
        speechScript:
          'Paper Seven — Larry Page और Sergey Brin का PageRank! उनका idea brilliant था: web पर हर hyperlink एक recommendation या एक vote की तरह है। अगर Page A, Page B को link करता है, मतलब वह B को recommend कर रहा है। लेकिन हर vote बराबर नहीं होता! किसी random blog के link से कहीं ज़्यादा ताक़तवर vote किसी major university की website का link होता है।',
        voiceStyle: `${BASE_STYLE} Clear comparative emphasis.`,
      },
      {
        id: 's09_b3',
        sceneId: 'pagerank',
        visualCue: 2,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Web Data Infrastructure',
        caption:
          'PageRank ne neural nets train nahi kiye—par search systems ne poora web crawl aur store kiya, jo baad mein AI ka fuel bana!',
        voiceText:
          'Yaad rakhiye, PageRank ne seedhe neural networks train nahi kiye. Par Google jaise search engines ne poora internet crawl, index aur store kiya — aur yahi vishal digital-data ecosystem baad mein modern AI ka sabse bada fuel bana!',
        speechScript:
          'याद रखिए, PageRank ने सीधे neural networks train नहीं किए। पर Google जैसे search engines ने पूरा internet crawl, index और store किया — और यही विशाल digital-data ecosystem बाद में modern AI का सबसे बड़ा fuel बना!',
        voiceStyle: `${BASE_STYLE} Connecting search history to AI training corpora.`,
      },
    ],
  },
  {
    id: 'alexnet',
    chapterNumber: '10',
    paperLabel: 'Paper 8 · Krizhevsky, Sutskever & Hinton',
    title: 'AlexNet: Data + GPUs Trigger the Boom',
    hinglishSubtitle: '1986 ki technique 2012 mein achanak kaise jeet gayi?',
    year: '2012',
    pdfPages: 'Pages 71–76',
    accentColor: '#22C55E',
    keyTakeaway: 'Old learning ideas + ImageNet big data + parallel GPUs sparked deep learning.',
    beats: [
      {
        id: 's10_b1',
        sceneId: 'alexnet',
        visualCue: 0,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'The Missing Ingredients',
        caption:
          'Backpropagation 1986 se tha, web data badh raha tha—par deep learning slow thi kyunki 2 cheezein missing thin: Labelled Data aur Fast Compute.',
        voiceText:
          '2012 se pehle saare tukde alag-alag pade the: backpropagation 1986 se maujood tha, digital data bhi badh raha tha, par deep learning phir bhi slow thi. Kyun? <breath> Kyunki do zaroori ingredients missing the: pehla, millions of labelled examples, aur doosra, itni tez computing power jo unhe train kar sake.',
        speechScript:
          '2012 से पहले सारे टुकड़े अलग-अलग पड़े थे: backpropagation 1986 से मौजूद था, digital data भी बढ़ रहा था, पर deep learning फिर भी slow थी। क्यों? क्योंकि दो ज़रूरी ingredients missing थे: पहला, millions of labelled examples, और दूसरा, इतनी तेज़ computing power जो उन्हें train कर सके।',
        voiceStyle: `${BASE_STYLE} Setting up the 2012 inflection point.`,
      },
      {
        id: 's10_b2',
        sceneId: 'alexnet',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'ImageNet + Two Gaming GPUs',
        caption:
          'Ingredient 1: ImageNet (millions of labelled photos: Dog, Cat, Car, Chair). Ingredient 2: Gaming GPUs jo parallel multiplications karti hain!',
        voiceText:
          '2012 mein Paper Eight aaya — Krizhevsky, Sutskever aur Hinton ka AlexNet! Unhone dono missing ingredients ko joda. <breath> Pehla: ImageNet — millions of labelled photos, har photo par tag ki yeh Dog hai, Cat hai, Car hai ya Chair. Doosra: gaming ke liye bane GPUs! Neural network training mein ek jaisi millions of multiplications hoti hain, aur GPU ek saath parallel calculations kar sakta tha.',
        speechScript:
          '2012 में Paper Eight आया — Krizhevsky, Sutskever और Hinton का AlexNet! उन्होंने दोनों missing ingredients को जोड़ा। पहला: ImageNet — millions of labelled photos, हर photo पर tag कि यह Dog है, Cat है, Car है या Chair. दूसरा: gaming के लिए बने GPUs! Neural network training में एक जैसी millions of multiplications होती हैं, और GPU एक साथ parallel calculations कर सकता था।',
        voiceStyle: `${BASE_STYLE} Energetic, crisp explanation of data + hardware.`,
      },
      {
        id: 's10_b3',
        sceneId: 'alexnet',
        visualCue: 2,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'The 2012 Breakthrough Jump',
        caption:
          'Deep CNN + ImageNet + 2 GPUs = Image recognition mein massive jump! Idea naya nahi tha—bas waqt aur conditions ready thin.',
        voiceText:
          'Graph mein dekhiye: Deep CNN, ImageNet aur sirf do GPUs ne milkar image recognition mein itna bada jump laaya ki poori AI duniya badal gayi! Idea bilkul naya nahi tha — bas ab conditions finally ready thin.',
        speechScript:
          'Graph में देखिए: Deep CNN, ImageNet और सिर्फ़ दो GPUs ने मिलकर image recognition में इतना बड़ा jump लाया कि पूरी AI दुनिया बदल गई! Idea बिल्कुल नया नहीं था — बस अब conditions finally ready थीं।',
        voiceStyle: `${BASE_STYLE} Celebratory breakthrough tone.`,
      },
    ],
  },
  {
    id: 'attention-transformer',
    chapterNumber: '11',
    paperLabel: 'Paper 9 · Vaswani et al.',
    title: 'Attention Is All You Need (Transformers)',
    hinglishSubtitle: '"It" trophy hai ya suitcase? Door ke shabdon se context pakadna!',
    year: '2017',
    pdfPages: 'Pages 77–82',
    accentColor: '#6366F1',
    keyTakeaway: 'Attention is learned relevance weighting across tokens, scaled via multiple heads.',
    beats: [
      {
        id: 's11_b1',
        sceneId: 'attention-transformer',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'The Pronoun Context Problem',
        caption:
          '"The trophy did not fit in the suitcase because it was too BIG" → it = trophy. "...too SMALL" → it = suitcase!',
        voiceText:
          'Images toh solve ho gayin, lekin language ki problem bilkul alag thi. Language mein shabd apne aas-paas aur door ke shabdon par depend karte hain. <breath> 2017 mein aaya Paper Nine — Vaswani et al. ka Transformer! Yeh do sentences dekhiye: "The trophy did not fit in the suitcase because it was too big." Yahan "it" matlab Trophy. Par agar main "big" ko "small" kar doon, toh "it" ban jaata hai Suitcase!',
        speechScript:
          'Images तो solve हो गईं, लेकिन language की problem बिल्कुल अलग थी। Language में शब्द अपने आस-पास और दूर के शब्दों पर depend करते हैं। 2017 में आया Paper Nine — Vaswani et al. का Transformer! यह दो sentences देखिए: "The trophy did not fit in the suitcase because it was too big." यहाँ "it" मतलब Trophy. पर अगर मैं "big" को "small" कर दूँ, तो "it" बन जाता है Suitcase!',
        voiceStyle: `${BASE_STYLE} Emphasizing big vs small clearly.`,
      },
      {
        id: 's11_b2',
        sceneId: 'attention-transformer',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Attention = Learned Relevance Weighting',
        caption:
          'Attention har token ko mauka deta hai ki woh relevant tokens ko inspect kare aur unhe high relevance weight de.',
        voiceText:
          'Ek akela shabd door baithe doosre shabd se information kaise le? Yahan aata hai Attention! <breath> Jab model "it" ko process karta hai aur aakhir mein "big" dekhta hai, toh woh "trophy" par HIGH relevance weight daalta hai. Jab "small" dekhta hai, toh "suitcase" par HIGH relevance! Yaad rahe, yeh insaan jaisa dhyan nahi, balki learned relevance weighting hai.',
        speechScript:
          'एक अकेला शब्द दूर बैठे दूसरे शब्द से information कैसे ले? यहाँ आता है Attention! जब model "it" को process करता है और आख़िर में "big" देखता है, तो वह "trophy" पर HIGH relevance weight डालता है। जब "small" देखता है, तो "suitcase" पर HIGH relevance! याद रहे, यह इंसान जैसा ध्यान नहीं, बल्कि learned relevance weighting है।',
        voiceStyle: `${BASE_STYLE} Crystal clear technical clarity.`,
      },
      {
        id: 's11_b3',
        sceneId: 'attention-transformer',
        visualCue: 2,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Transformer & Multi-Head Attention',
        caption:
          'Multiple Heads ek hi sentence ko alag angles se dekhte hain: Head 1 (noun link), Head 2 (action), Head 3 (topic), Head 4 (reason).',
        voiceText:
          'Transformer ne kya kiya? Pehle text ko chhote tokens mein toda, word order joda, aur phir Attention ko layers ke upar layers mein repeat kiya. <breath> Aur isme hote hain Multiple Heads! Ek hi sentence ko alag-alag angles se dekhte hain: Head 1 dekhta hai "it" kis noun ko refer kar raha hai, Head 2 action link pakadta hai, Head 3 main topic, aur Head 4 reason! Yeh sab roles model khud seekhta hai.',
        speechScript:
          'Transformer ने क्या किया? पहले text को छोटे tokens में तोड़ा, word order जोड़ा, और फिर Attention को layers के ऊपर layers में repeat किया। और इसमें होते हैं Multiple Heads! एक ही sentence को अलग-अलग angles से देखते हैं: Head 1 देखता है "it" किस noun को refer कर रहा है, Head 2 action link पकड़ता है, Head 3 main topic, और Head 4 reason! यह सब roles model ख़ुद सीखता है।',
        voiceStyle: `${BASE_STYLE} Structured, illuminating pace.`,
      },
    ],
  },
  {
    id: 'gpt3-llm-finale',
    chapterNumber: '12',
    paperLabel: 'Paper 10 · Brown et al. & Summary',
    title: 'GPT-3, In-Context Learning & Modern LLMs',
    hinglishSubtitle: '175 Billion Parameters, Prompting bina retraining, aur aaj ka LLM!',
    year: '2020',
    pdfPages: 'Pages 83–94',
    accentColor: '#14B8A6',
    keyTakeaway: 'Scale unlocked in-context learning; all 10 papers power every modern LLM.',
    beats: [
      {
        id: 's12_b1',
        sceneId: 'gpt3-llm-finale',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: '175 Billion Parameters (GPT-3)',
        caption:
          'Perceptron mein 2 weights the; GPT-3 (2020) mein 175 BILLION learned values! Next-token prediction at massive scale.',
        voiceText:
          'Ab aata hai hamara daswan aur aakhri paper — 2020 mein Brown et al. ka GPT-3! Kya hota hai jab Transformer ko massive text data aur massive compute ke saath giant bana diya jaaye? <breath> Yaad kijiye Rosenblatt ke Perceptron mein sirf 2 weights the — Sunny aur Free. GPT-3 mein aise 175 BILLION learned numerical values, yaani parameters the! Aur iska kaam tha sirf ek: next-token prediction, massive scale par.',
        speechScript:
          'अब आता है हमारा दसवाँ और आख़िरी paper — 2020 में Brown et al. का GPT-3! क्या होता है जब Transformer को massive text data और massive compute के साथ giant बना दिया जाए? याद कीजिए Rosenblatt के Perceptron में सिर्फ़ 2 weights थे — Sunny और Free. GPT-3 में ऐसे 175 BILLION learned numerical values, यानी parameters थे! और इसका काम था सिर्फ़ एक: next-token prediction, massive scale पर।',
        voiceStyle: `${BASE_STYLE} Awe-inspiring contrast between 2 weights and 175 billion.`,
      },
      {
        id: 's12_b2',
        sceneId: 'gpt3-llm-finale',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'In-Context Learning (Weights Frozen)',
        caption:
          'Prompt: "cat → tac, dog → god, bird → ?" Jawab: "drib"! Weights bilkul change nahi hue—pattern prompt ke context se infer hua.',
        voiceText:
          'Scale se ek jaadui cheez hui — In-Context Learning! Agar aap prompt mein likhein: "cat arrow tac, dog arrow god, bird arrow question mark", toh GPT-3 turant bolega "drib"! <breath> Kya yahan backpropagation hua? Kya model ke weights change hue? Bilkul nahi! Training mein weights badalte hain, lekin prompting mein weights frozen rehte hain — model sirf context dekhkar pattern samajh jaata hai.',
        speechScript:
          'Scale से एक जादुई चीज़ हुई — In-Context Learning! अगर आप prompt में लिखें: "cat arrow tac, dog arrow god, bird arrow question mark", तो GPT-3 तुरंत बोलेगा "drib"! क्या यहाँ backpropagation हुआ? क्या model के weights change हुए? बिल्कुल नहीं! Training में weights बदलते हैं, लेकिन prompting में weights frozen रहते हैं — model सिर्फ़ context देखकर pattern समझ जाता है।',
        voiceStyle: `${BASE_STYLE} Sharp contrast between Training and Prompting.`,
      },
      {
        id: 's12_b3',
        sceneId: 'gpt3-llm-finale',
        visualCue: 2,
        estimatedDurationSec: 19,
        keyFormulaOrTerm: 'The Complete 10-Paper Relay',
        caption:
          'Papers 1–5 Foundations (Turing, Shannon, Rosenblatt, Minsky, Lamport) → Papers 6–10 Modern AI (Backprop, PageRank, AlexNet, Transformer, GPT-3).',
        voiceText:
          'Aur isi ke saath hamari relay poori hoti hai! Pehle paanch papers ne foundation banayi: Turing ne universal machine di, Shannon ne bits aur prediction, Rosenblatt ne learning weights, Minsky ne dikhaya ki layers kyun chahiye, aur Lamport ne distributed coordination. <breath> Agle paanch ne modern AI banaya: Backpropagation, PageRank ka data, AlexNet aur GPUs, Transformer ka Attention, aur GPT-3 ka scale!',
        speechScript:
          'और इसी के साथ हमारी relay पूरी होती है! पहले पाँच papers ने foundation बनाई: Turing ने universal machine दी, Shannon ने bits और prediction, Rosenblatt ने learning weights, Minsky ने दिखाया कि layers क्यों चाहिए, और Lamport ने distributed coordination. अगले पाँच ने modern AI बनाया: Backpropagation, PageRank का data, AlexNet और GPUs, Transformer का Attention, और GPT-3 का scale!',
        voiceStyle: `${BASE_STYLE} Sweeping, cohesive summary rhythm.`,
      },
      {
        id: 's12_b4',
        sceneId: 'gpt3-llm-finale',
        visualCue: 3,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Inside Modern LLM Loop',
        caption:
          'Your Text → Tokens → Embeddings → Transformer + Attention → Next-Token Probabilities → Select One → Repeat! Thank You!',
        voiceText:
          'Toh aaj jab aap kisi modern LLM ko prompt dete hain, toh andar yeh sab ek saath chalta hai: aapka text Tokens mein toota, Embeddings bana, Transformer aur Attention layers se guzra, har next token ki probability calculate hui, ek token select hua — aur yeh loop repeat hota raha! <breath> Umeed hai aapko yeh poori kahani crystal clear samajh aayi hogi. Thank you, aur seekhte rahiye!',
        speechScript:
          'तो आज जब आप किसी modern LLM को prompt देते हैं, तो अंदर यह सब एक साथ चलता है: आपका text Tokens में टूटा, Embeddings बना, Transformer और Attention layers से गुज़रा, हर next token की probability calculate हुई, एक token select हुआ — और यह loop repeat होता रहा! उम्मीद है आपको यह पूरी कहानी crystal clear समझ आई होगी। Thank you, और सीखते रहिए!',
        voiceStyle: `${BASE_STYLE} Warm, satisfying closing cadence.`,
      },
    ],
  },
];

// Flat helpers for timeline indexing
export interface TimelineBeat extends LectureBeat {
  globalIndex: number;
  sceneIndex: number;
  startSec: number;
  endSec: number;
}

export const TIMELINE_BEATS: TimelineBeat[] = (() => {
  const result: TimelineBeat[] = [];
  let cursor = 0;
  LECTURE_SCENES.forEach((scene, sceneIndex) => {
    scene.beats.forEach((beat) => {
      const startSec = cursor;
      const endSec = cursor + beat.estimatedDurationSec;
      result.push({
        ...beat,
        globalIndex: result.length,
        sceneIndex,
        startSec,
        endSec,
      });
      cursor = endSec;
    });
  });
  return result;
})();

export const TOTAL_ESTIMATED_SECONDS = TIMELINE_BEATS.reduce(
  (sum, b) => sum + b.estimatedDurationSec,
  0,
);

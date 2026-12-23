/* Sanskrit for Yoga Flashcards: data and behaviour */
const RAW = [
  // Directions and positions
  ["Directions","adho","अधो","AH-doh","downward","vers le bas","إلى الأسفل","तलतिर","Adho Mukha Svanasana (Downward-Facing Dog)"],
  ["Directions","urdhva","ऊर्ध्व","OORD-vah","upward","vers le haut","إلى الأعلى","माथितिर","Urdhva Mukha Svanasana (Upward-Facing Dog), Urdhva Dhanurasana (Wheel)"],
  ["Directions","supta","सुप्त","SOOP-tah","reclining, lying down","allongé, couché","مستلقٍ","पल्टिएको","Supta Baddha Konasana, Supta Matsyendrasana"],
  ["Directions","parivrtta","परिवृत्त","pah-ree-VRIT-tah","revolved, twisted","tourné, en torsion","ملتفّ","घुमाइएको","Parivrtta Trikonasana (Revolved Triangle)"],
  ["Directions","parsva","पार्श्व","PARSH-vah","side","côté","جانب","छेउ","Utthita Parsvakonasana (Extended Side Angle), Parsvottanasana (Pyramid)"],
  ["Directions","paschima","पश्चिम","PUSH-chee-mah","west, the back of the body","ouest, l’arrière du corps","الغرب، الجزء الخلفي من الجسم","पश्चिम, शरीरको पछाडिको भाग","Paschimottanasana (Seated Forward Bend)"],
  ["Directions","purva","पूर्व","POOR-vah","east, the front of the body","est, l’avant du corps","الشرق، الجزء الأمامي من الجسم","पूर्व, शरीरको अगाडिको भाग","Purvottanasana (Upward Plank)"],
  ["Directions","prasarita","प्रसारित","prah-SAH-ree-tah","spread out, wide","écarté, ouvert","متباعد، ممتد","फैलाइएको","Prasarita Padottanasana (Wide-Legged Forward Fold)"],
  ["Directions","viparita","विपरीत","vee-PAH-ree-tah","inverted, reversed","inversé","مقلوب","उल्टो","Viparita Karani (Legs-Up-the-Wall)"],
  ["Directions","utthita","उत्थित","oo-TEE-tah","extended","étendu","ممدود","तन्काइएको","Utthita Trikonasana, Utthita Parsvakonasana"],
  ["Directions","uttana","उत्तान","oot-TAH-nah","intense stretch","étirement intense","تمدّد شديد","तीव्र तन्काइ","Uttanasana (Standing Forward Fold)"],
  // Body parts
  ["Body parts","mukha","मुख","MOO-kah","face","visage","وجه","मुख, अनुहार","Adho Mukha Svanasana, Gomukhasana (Cow Face)"],
  ["Body parts","sirsa","शीर्ष","SHEER-shah","head","tête","رأس","टाउको","Sirsasana (Headstand), Janu Sirsasana (Head-to-Knee)"],
  ["Body parts","janu","जानु","JAH-noo","knee","genou","ركبة","घुँडा","Janu Sirsasana (Head-to-Knee)"],
  ["Body parts","anga","अङ्ग","UNG-gah","limb, body part","membre, partie du corps","طرف، عضو من الجسم","अङ्ग","Chaturanga Dandasana, Sarvangasana (Shoulder Stand)"],
  ["Body parts","hasta","हस्त","HUS-tah","hand","main","يد","हात","Utthita Hasta Padangusthasana (Extended Hand-to-Big-Toe)"],
  ["Body parts","pada","पाद","PAH-dah","foot, leg","pied, jambe","قدم، ساق","खुट्टा","Prasarita Padottanasana, Padahastasana (Hand-Under-Foot)"],
  ["Body parts","angustha","अङ्गुष्ठ","un-GOOSH-tah","big toe","gros orteil","إصبع القدم الكبير","खुट्टाको बूढी औंला","Padangusthasana (Big Toe Pose)"],
  ["Body parts","pinca","पिञ्छ","PIN-chah","feather","plume","ريشة","प्वाँख","Pincha Mayurasana (Forearm Stand)"],
  // Numbers and shapes
  ["Numbers & shapes","eka","एक","AY-kah","one","un","واحد","एक","Eka Pada Rajakapotasana (One-Legged King Pigeon)"],
  ["Numbers & shapes","dvi","द्वि","dvee","two","deux","اثنان","दुई","Dvi Pada Viparita Dandasana (Two-Legged Inverted Staff)"],
  ["Numbers & shapes","tri","त्रि","tree","three","trois","ثلاثة","तीन","Trikonasana (Triangle)"],
  ["Numbers & shapes","chatur","चतुर्","CHUH-toor","four","quatre","أربعة","चार","Chaturanga Dandasana (Four-Limbed Staff)"],
  ["Numbers & shapes","ardha","अर्ध","AR-dah","half","demi, moitié","نصف","आधा","Ardha Matsyendrasana, Ardha Chandrasana (Half Moon)"],
  ["Numbers & shapes","sarva","सर्व","SAR-vah","all, whole","tout, entier","كلّ، كامل","सबै","Sarvangasana (Shoulder Stand)"],
  ["Numbers & shapes","kona","कोण","KOH-nah","angle","angle","زاوية","कोण","Trikonasana, Baddha Konasana, Upavistha Konasana"],
  ["Numbers & shapes","danda","दण्ड","DUN-dah","staff, stick","bâton","عصا","लट्ठी, दण्ड","Dandasana (Staff), Chaturanga Dandasana"],
  // Animals
  ["Animals","svana","श्वान","SHVAH-nah","dog","chien","كلب","कुकुर","Adho / Urdhva Mukha Svanasana"],
  ["Animals","bhujanga","भुजङ्ग","boo-JUNG-gah","cobra, serpent","cobra, serpent","كوبرا، ثعبان","सर्प, नाग","Bhujangasana (Cobra)"],
  ["Animals","ustra","उष्ट्र","OOSH-trah","camel","chameau","جمل","ऊँट","Ustrasana (Camel)"],
  ["Animals","salabha","शलभ","SHUH-lah-bah","locust","criquet, sauterelle","جراد","सलह","Salabhasana (Locust)"],
  ["Animals","baka","बक","BUH-kah","crane","grue","كُركي","बकुल्ला","Bakasana (Crow / Crane)"],
  ["Animals","kapota","कपोत","kah-POH-tah","pigeon","pigeon","حمامة","परेवा","Eka Pada Rajakapotasana (Pigeon)"],
  ["Animals","matsya","मत्स्य","MUT-syah","fish","poisson","سمكة","माछा","Matsyasana (Fish)"],
  ["Animals","garuda","गरुड","GUH-roo-dah","eagle (mythical king of birds)","aigle (roi mythique des oiseaux)","نسر (ملك الطيور الأسطوري)","गरुड (पौराणिक चराहरूको राजा)","Garudasana (Eagle)"],
  ["Animals","kurma","कूर्म","KOOR-mah","tortoise","tortue","سلحفاة","कछुवा","Kurmasana (Tortoise)"],
  ["Animals","marjari","मार्जारी","mar-JAH-ree","cat","chat","قطة","बिरालो","Marjaryasana (Cat)"],
  ["Animals","bitila","बितिल","bi-TEE-lah","cow","vache","بقرة","गाई","Bitilasana (Cow)"],
  ["Animals","go","गो","goh","cow","vache","بقرة","गाई","Gomukhasana (Cow Face)"],
  ["Animals","mayura","मयूर","mah-YOO-rah","peacock","paon","طاووس","मयूर","Mayurasana (Peacock), Pincha Mayurasana"],
  ["Animals","simha","सिंह","SIM-hah","lion","lion","أسد","सिंह","Simhasana (Lion)"],
  ["Animals","kaka","काक","KAH-kah","crow","corbeau","غراب","काग","Kakasana (Crow, bent-arm version)"],
  // Objects and nature
  ["Objects & nature","tada","ताड","TAH-dah","mountain","montagne","جبل","पहाड","Tadasana (Mountain)"],
  ["Objects & nature","vrksa","वृक्ष","VRIK-shah","tree","arbre","شجرة","रूख","Vrksasana (Tree)"],
  ["Objects & nature","padma","पद्म","PUD-mah","lotus","lotus","لوتس","कमल","Padmasana (Lotus)"],
  ["Objects & nature","chandra","चन्द्र","CHUN-drah","moon","lune","قمر","चन्द्रमा","Ardha Chandrasana (Half Moon), Chandra Bhedana"],
  ["Objects & nature","surya","सूर्य","SOOR-yah","sun","soleil","شمس","सूर्य","Surya Namaskar (Sun Salutation), Surya Bhedana"],
  ["Objects & nature","setu","सेतु","SAY-too","bridge","pont","جسر","पुल","Setu Bandha Sarvangasana (Bridge)"],
  ["Objects & nature","dhanu","धनु","DUH-noo","bow (archery)","arc (tir à l’arc)","قوس","धनु","Dhanurasana (Bow), Urdhva Dhanurasana (Wheel)"],
  ["Objects & nature","hala","हल","HUH-lah","plough","charrue","محراث","हलो","Halasana (Plough)"],
  ["Objects & nature","nava","नाव","NAH-vah","boat","bateau","قارب","डुङ्गा","Navasana (Boat)"],
  ["Objects & nature","mala","माला","MAH-lah","garland","guirlande","إكليل","माला","Malasana (Garland / Squat)"],
  ["Objects & nature","chakra","चक्र","CHUK-rah","wheel","roue","عجلة","पाङ्ग्रा","Chakrasana (Wheel)"],
  // People, sages and myth
  ["People & myth","bala","बाल","BAH-lah","child","enfant","طفل","बच्चा","Balasana (Child), Ananda Balasana (Happy Baby)"],
  ["People & myth","sava","शव","SHAH-vah","corpse","cadavre","جثة","शव, लाश","Savasana (Corpse)"],
  ["People & myth","raja","राज","RAH-jah","king","roi","ملك","राजा","Rajakapotasana (King Pigeon)"],
  ["People & myth","Virabhadra","वीरभद्र","vee-rah-BUD-rah","a fierce warrior form of Shiva","une forme guerrière de Shiva","هيئة محاربة للإله شيفا","शिवको उग्र योद्धा रूप","Virabhadrasana I, II, III (Warrior)"],
  ["People & myth","Matsyendra","मत्स्येन्द्र","mut-SYEN-drah","“lord of the fishes”, a legendary sage","« seigneur des poissons », un sage légendaire","«سيّد الأسماك»، حكيم أسطوري","“माछाहरूका स्वामी”, पौराणिक ऋषि","Ardha Matsyendrasana (Seated Twist)"],
  ["People & myth","Vasistha","वसिष्ठ","vah-SHISH-tah","a legendary sage","un sage légendaire","حكيم أسطوري","पौराणिक ऋषि","Vasisthasana (Side Plank)"],
  ["People & myth","Nataraja","नटराज","nuh-tah-RAH-jah","Shiva as lord of the dance","Shiva, seigneur de la danse","شيفا سيّد الرقص","नृत्यका स्वामी शिव","Natarajasana (Dancer)"],
  ["People & myth","Hanuman","हनुमान्","HUH-noo-mahn","the monkey god of the Ramayana","le dieu singe du Ramayana","إله القرود في ملحمة رامايانا","रामायणका वानर देवता","Hanumanasana (Splits)"],
  // Qualities and actions
  ["Qualities & actions","asana","आसन","AH-sah-nah","pose, seat","posture, assise","وضعية، جلسة","आसन, बसाइ","Ends almost every pose name"],
  ["Qualities & actions","baddha","बद्ध","BUD-dah","bound","lié","مربوط","बाँधिएको","Baddha Konasana (Bound Angle)"],
  ["Qualities & actions","bandha","बन्ध","BUN-dah","lock, binding","verrou, lien","قفل، ربط","बन्ध, ताल्चा","Setu Bandha Sarvangasana (Bridge), Mula Bandha"],
  ["Qualities & actions","salamba","सालम्ब","sah-LUM-bah","supported","soutenu","مدعوم","टेवा दिइएको","Salamba Sarvangasana, Salamba Sirsasana"],
  ["Qualities & actions","sukha","सुख","SOO-kah","ease, comfort","aisance, confort","راحة، سهولة","सुख, सहज","Sukhasana (Easy Pose)"],
  ["Qualities & actions","ananda","आनन्द","ah-NUN-dah","bliss, joy","béatitude, joie","نعيم، فرح","आनन्द","Ananda Balasana (Happy Baby)"],
  ["Qualities & actions","utkata","उत्कट","OOT-kuh-tah","fierce, powerful","féroce, puissant","شرس، قوي","उग्र, शक्तिशाली","Utkatasana (Chair)"],
  ["Qualities & actions","upavistha","उपविष्ट","oo-pah-VISH-tah","seated","assis","جالس","बसेको","Upavistha Konasana (Wide-Angle Seated Fold)"],
  ["Qualities & actions","karani","करणी","KUH-rah-nee","action, doing","action, le fait de faire","فعل، عمل","क्रिया, गर्ने काम","Viparita Karani (Legs-Up-the-Wall)"],
  ["Qualities & actions","namaskar","नमस्कार","nuh-mus-KAR","greeting, bowing","salutation, révérence","تحية، انحناء","नमस्कार, अभिवादन","Surya Namaskar (Sun Salutation)"],
  // Pranayama terms
  ["Pranayama terms","prana","प्राण","PRAH-nah","breath, life force","souffle, énergie vitale","النَّفَس، طاقة الحياة","प्राण, जीवन शक्ति","Pranayama, Prana Mudra"],
  ["Pranayama terms","pranayama","प्राणायाम","prah-nah-YAH-mah","extension or control of the breath","extension ou maîtrise du souffle","إطالة النَّفَس أو التحكم فيه","श्वासको विस्तार वा नियन्त्रण","prana (breath) + ayama (extension); the whole family of breathing practices"],
  ["Pranayama terms","ayama","आयाम","AH-yah-mah","extension, expansion","extension, expansion","امتداد، توسّع","विस्तार","Pranayama"],
  ["Pranayama terms","puraka","पूरक","POO-rah-kah","inhalation","inspiration","شهيق","श्वास लिने क्रिया","The inhale phase of any breath practice"],
  ["Pranayama terms","rechaka","रेचक","RAY-chah-kah","exhalation","expiration","زفير","श्वास छोड्ने क्रिया","The exhale phase of any breath practice"],
  ["Pranayama terms","kumbhaka","कुम्भक","KOOM-bah-kah","breath retention (from kumbha, a pot)","rétention du souffle (de kumbha, un pot)","حبس النَّفَس (من كُمبها، أي الجرّة)","श्वास रोक्ने क्रिया (कुम्भ, घैंटोबाट)","Pausing the breath, full like a pot or empty"],
  ["Pranayama terms","antara","अन्तर","UN-tah-rah","inner, internal","intérieur","داخلي","भित्री","Antara Kumbhaka: holding the breath after an inhale"],
  ["Pranayama terms","bahya","बाह्य","BAH-hyah","outer, external","extérieur","خارجي","बाहिरी","Bahya Kumbhaka: holding the breath out after an exhale"],
  ["Pranayama terms","dirgha","दीर्घ","DEER-gah","long","long","طويل","लामो","Dirgha Pranayama (Three-Part Breath)"],
  ["Pranayama terms","sama","सम","SUH-mah","equal, even","égal","متساوٍ","बराबर","Sama Vritti (Equal Breathing)"],
  ["Pranayama terms","vritti","वृत्ति","VRIT-tee","movement, fluctuation","mouvement, fluctuation","حركة، تقلّب","गति, उतारचढाव","Sama Vritti, Visama Vritti"],
  ["Pranayama terms","bhedana","भेदन","BAY-dah-nah","piercing","percer","اختراق","छेड्ने","Surya Bhedana, Chandra Bhedana"],
  ["Pranayama terms","nadi","नाडी","NAH-dee","channel","canal","قناة","नाडी, नली","Nadi Shodhana (Alternate Nostril Breathing)"],
  ["Pranayama terms","shodhana","शोधन","SHOHD-hah-nah","cleansing, purifying","purification","تنقية","शुद्धीकरण","Nadi Shodhana"],
  ["Pranayama terms","mudra","मुद्रा","MOO-drah","seal, gesture","sceau, geste","ختم، إيماءة","मुद्रा, इशारा","Vishnu Mudra (hand position for alternate nostril breathing)"],
  ["Pranayama terms","mula","मूल","MOO-lah","root","racine","جذر","जरा","Mula Bandha (root lock: lifting the pelvic floor)"],
  ["Pranayama terms","uddiyana","उड्डीयान","oo-dee-YAH-nah","flying up, rising","s’envoler, s’élever","الارتفاع، الطيران للأعلى","माथि उड्ने","Uddiyana Bandha (abdominal lock: belly drawn in and up after an exhale)"],
  ["Pranayama terms","jalandhara","जालन्धर","jah-lun-DAH-rah","holding the net; the chin lock","« tenir le filet » ; verrou du menton","«الإمساك بالشبكة»؛ قفل الذقن","जाल समात्ने; चिउँडो बन्ध","Jalandhara Bandha (chin drawn toward the chest, used with breath holds)"],
  // Breathing practices
  ["Breathing practices","Ujjayi","उज्जायी","oo-JAI-yee","victorious","victorieux","المنتصر","विजयी","Breathe in and out through the nose with a slight narrowing at the back of the throat, making a soft ocean sound. Slows and steadies the breath; used throughout vinyasa practice."],
  ["Breathing practices","Nadi Shodhana","नाडी शोधन","NAH-dee SHOHD-hah-nah","channel cleansing","purification des canaux","تنقية القنوات","नाडी शुद्धि","Alternate nostril breathing. Close the right nostril and inhale left; close the left and exhale right; inhale right; switch and exhale left. That is one round. Calming and balancing. In yoga tradition it balances Ida and Pingala."],
  ["Breathing practices","Anuloma Viloma","अनुलोम विलोम","uh-noo-LOH-mah vee-LOH-mah","with the grain and against the grain","dans le sens et à contre-sens","مع الاتجاه وعكسه","अनुलोम विलोम (सिधा र उल्टो)","Another name for alternate nostril breathing, often taught as the version without breath holds."],
  ["Breathing practices","Kapalabhati","कपालभाति","kah-pah-lah-BAH-tee","shining skull","crâne lumineux","الجمجمة المضيئة","चम्किलो कपाल","Short, sharp exhales through the nose made by snapping the belly in; each inhale happens on its own. Energizing and warming.","Avoid if pregnant, or with high blood pressure, heart conditions, recent abdominal surgery or a hernia."],
  ["Breathing practices","Bhastrika","भस्त्रिका","BUS-tree-kah","bellows","soufflet","منفاخ","भाथी","Strong, equal inhales and exhales through the nose, pumping like a blacksmith’s bellows. Very energizing.","Same cautions as Kapalabhati; stop if you feel dizzy."],
  ["Breathing practices","Bhramari","भ्रामरी","BRAH-mah-ree","bee","abeille","نحلة","मौरी","Inhale through the nose, then hum like a bee on a long, slow exhale with lips closed, often with the ears gently covered. Calming; the humming vibrates the throat, where the vagus nerve runs."],
  ["Breathing practices","Sitali","शीतली","SHEE-tah-lee","cooling","rafraîchissant","المُبرِّد","शीतल","Curl the tongue into a tube, inhale slowly through it, then close the mouth and exhale through the nose. Cooling and calming."],
  ["Breathing practices","Sitkari","सीत्कारी","SEET-kah-ree","hissing breath","souffle sifflant","النَّفَس الهامس","सी-सी गर्ने श्वास","Teeth lightly together, lips parted; inhale through the teeth with a soft hiss, then exhale through the nose. The cooling breath for people who can’t curl the tongue."],
  ["Breathing practices","Dirgha Pranayama","दीर्घ प्राणायाम","DEER-gah prah-nah-YAH-mah","long breath","souffle long","النَّفَس الطويل","लामो श्वास","Three-part breath. Inhale into the belly, then the ribs, then the upper chest; exhale in reverse. Teaches full use of the diaphragm; a good first practice."],
  ["Breathing practices","Surya Bhedana","सूर्य भेदन","SOOR-yah BAY-dah-nah","sun piercing","percer le soleil","اختراق الشمس","सूर्य भेदन (दायाँ नासिका)","Inhale through the right nostril, exhale through the left, and repeat. Traditionally warming and energizing. It works through Pingala, the right, solar channel."],
  ["Breathing practices","Chandra Bhedana","चन्द्र भेदन","CHUN-drah BAY-dah-nah","moon piercing","percer la lune","اختراق القمر","चन्द्र भेदन (देब्रे नासिका)","Inhale through the left nostril, exhale through the right, and repeat. Traditionally cooling and calming. It works through Ida, the left, lunar channel."],
  ["Breathing practices","Sama Vritti","सम वृत्ति","SUH-mah VRIT-tee","equal movement","mouvement égal","حركة متساوية","बराबर गति","Inhale and exhale for the same count, for example 4 in and 4 out. Adding equal holds after each gives “box breathing”. Steadying and focusing."],
  ["Breathing practices","Visama Vritti","विषम वृत्ति","vih-SHUH-mah VRIT-tee","unequal movement","mouvement inégal","حركة غير متساوية","असमान गति","Inhale and exhale for different counts, most often with a longer exhale (for example 4 in, 6 to 8 out) to shift the body toward rest."],
  ["Nadis & energy", "Ida", "इडा", "EE-dah", "the left, lunar channel", "le canal gauche, lunaire", "القناة اليسرى القمرية", "देब्रे, चन्द्र नाडी", "In yoga tradition, the energy channel that runs up the left side of the spine and ends at the left nostril. Linked with the moon, coolness, rest and calm."],
  ["Nadis & energy", "Pingala", "पिङ्गला", "PING-gah-lah", "the right, solar channel", "le canal droit, solaire", "القناة اليمنى الشمسية", "दायाँ, सूर्य नाडी", "In yoga tradition, the energy channel that runs up the right side of the spine and ends at the right nostril. Linked with the sun, warmth, energy and action."],
  ["Nadis & energy", "Sushumna", "सुषुम्ना", "soo-SHOOM-nah", "the central channel", "le canal central", "القناة المركزية", "बीचको नाडी", "In yoga tradition, the main channel running straight up the centre of the spine, from its base to the crown of the head. Ida and Pingala spiral around it; when they are balanced, breath and mind become steady."],
  ["Bandhas (locks)", "Mula Bandha", "मूल बन्ध", "MOO-lah BUN-dah", "root lock", "verrou racine", "قفل الجذر", "मूल बन्ध (जराको ताल्चा)", "Gently lift and draw in the pelvic floor, the muscles you would use to stop the flow of urine. Hold it lightly while breathing normally, then release."],
  ["Bandhas (locks)", "Uddiyana Bandha", "उड्डीयान बन्ध", "oo-dee-YAH-nah BUN-dah", "abdominal lock (flying up)", "verrou abdominal (envol)", "قفل البطن (الارتفاع)", "उड्डीयान बन्ध (पेटको ताल्चा)", "On an empty stomach, exhale fully and hold the breath out. Draw the belly in and up under the ribs. Release the belly before you inhale again.", "Avoid if pregnant, during menstruation, or with high blood pressure, heart conditions, hernia or ulcers."],
  ["Bandhas (locks)", "Jalandhara Bandha", "जालन्धर बन्ध", "jah-lun-DAH-rah BUN-dah", "chin lock", "verrou du menton", "قفل الذقن", "चिउँडो बन्ध", "Sit tall, lengthen the back of the neck and draw the chin down toward the top of the breastbone. Used while holding the breath; lift the head before you breathe again."],
  ["Bandhas (locks)", "Maha Bandha", "महा बन्ध", "MAH-hah BUN-dah", "the great lock (all three)", "le grand verrou (les trois)", "القفل العظيم (الثلاثة معاً)", "महा बन्ध (तीनै सँगै)", "After a full exhale, hold the breath out and apply the chin lock, the belly lock and the root lock together. Release them in reverse order, lift the head, then inhale. Learn it with a teacher.", "Avoid if pregnant, during menstruation, or with high blood pressure, heart conditions, hernia or ulcers."]
];

/* Full pose names: category, name, Devanagari, pronunciation, English, French, Arabic, Nepali, word-by-word breakdown */
const POSES = [
  // Standing
  ["Standing","Tadasana","ताडासन","tah-DAH-sah-nah","Mountain Pose","Posture de la montagne","وضعية الجبل","पहाड आसन","tada (mountain) + asana (pose)"],
  ["Standing","Vrksasana","वृक्षासन","vrik-SHAH-sah-nah","Tree Pose","Posture de l’arbre","وضعية الشجرة","रूख आसन","vrksa (tree) + asana (pose)"],
  ["Standing","Utkatasana","उत्कटासन","oot-kuh-TAH-sah-nah","Chair Pose (Fierce Pose)","Posture de la chaise (posture féroce)","وضعية الكرسي (الوضعية الشرسة)","कुर्सी आसन (उग्र आसन)","utkata (fierce, powerful) + asana (pose)"],
  ["Standing","Virabhadrasana I, II, III","वीरभद्रासन","veer-uh-buh-DRAH-sah-nah","Warrior Pose I, II, III","Posture du guerrier I, II, III","وضعية المحارب ١، ٢، ٣","योद्धा आसन १, २, ३","Virabhadra (a fierce warrior form of Shiva) + asana (pose)"],
  ["Standing","Utthita Trikonasana","उत्थित त्रिकोणासन","oo-TEE-tah tree-koh-NAH-sah-nah","Extended Triangle Pose","Triangle étendu","وضعية المثلث الممدود","तन्काइएको त्रिकोण आसन","utthita (extended) + tri (three) + kona (angle) + asana (pose)"],
  ["Standing","Parivrtta Trikonasana","परिवृत्त त्रिकोणासन","pah-ree-VRIT-tah tree-koh-NAH-sah-nah","Revolved Triangle Pose","Triangle en torsion","وضعية المثلث الملتفّ","घुमाइएको त्रिकोण आसन","parivrtta (revolved) + tri (three) + kona (angle) + asana (pose)"],
  ["Standing","Utthita Parsvakonasana","उत्थित पार्श्वकोणासन","oo-TEE-tah parsh-vah-koh-NAH-sah-nah","Extended Side Angle Pose","Angle latéral étendu","وضعية الزاوية الجانبية الممدودة","तन्काइएको पार्श्व कोण आसन","utthita (extended) + parsva (side) + kona (angle) + asana (pose)"],
  ["Standing","Ardha Chandrasana","अर्धचन्द्रासन","AR-dah chun-DRAH-sah-nah","Half Moon Pose","Demi-lune","وضعية نصف القمر","अर्ध चन्द्र आसन","ardha (half) + chandra (moon) + asana (pose)"],
  ["Standing","Garudasana","गरुडासन","guh-roo-DAH-sah-nah","Eagle Pose","Posture de l’aigle","وضعية النسر","गरुड आसन","garuda (eagle, mythical king of birds) + asana (pose)"],
  ["Standing","Uttanasana","उत्तानासन","oot-tah-NAH-sah-nah","Standing Forward Fold","Flexion avant debout","الانحناء الأمامي وقوفاً","उभिएर अगाडि झुक्ने आसन","ut (intense) + tan (stretch) + asana (pose)"],
  ["Standing","Ardha Uttanasana","अर्ध उत्तानासन","AR-dah oot-tah-NAH-sah-nah","Half Forward Fold","Demi-flexion avant","نصف الانحناء الأمامي","आधा अगाडि झुक्ने आसन","ardha (half) + uttana (intense stretch) + asana (pose)"],
  ["Standing","Prasarita Padottanasana","प्रसारित पादोत्तानासन","prah-SAH-ree-tah pah-doht-tah-NAH-sah-nah","Wide-Legged Forward Fold","Flexion avant jambes écartées","الانحناء الأمامي مع تباعد الساقين","खुट्टा फैलाएर अगाडि झुक्ने आसन","prasarita (spread wide) + pada (foot) + uttana (intense stretch) + asana (pose)"],
  ["Standing","Natarajasana","नटराजासन","nuh-tah-rah-JAH-sah-nah","Dancer Pose","Posture du danseur","وضعية الراقص","नर्तक आसन","Nataraja (Shiva as lord of the dance) + asana (pose)"],
  ["Standing","Malasana","मालासन","mah-LAH-sah-nah","Garland Pose (Squat)","Posture de la guirlande (accroupi)","وضعية الإكليل (القرفصاء)","माला आसन (टुक्रुक्क बस्ने)","mala (garland) + asana (pose)"],
  // Seated
  ["Seated","Sukhasana","सुखासन","soo-KAH-sah-nah","Easy Pose","Posture facile","الوضعية السهلة","सहज आसन","sukha (ease, comfort) + asana (pose)"],
  ["Seated","Padmasana","पद्मासन","pud-MAH-sah-nah","Lotus Pose","Posture du lotus","وضعية اللوتس","कमल आसन","padma (lotus) + asana (pose)"],
  ["Seated","Dandasana","दण्डासन","dun-DAH-sah-nah","Staff Pose","Posture du bâton","وضعية العصا","दण्ड आसन","danda (staff, stick) + asana (pose)"],
  ["Seated","Paschimottanasana","पश्चिमोत्तानासन","push-chee-moh-tah-NAH-sah-nah","Seated Forward Bend","Pince assise","الانحناء الأمامي جلوساً","बसेर अगाडि झुक्ने आसन","paschima (west, back of the body) + uttana (intense stretch) + asana (pose)"],
  ["Seated","Janu Sirsasana","जानुशीर्षासन","JAH-noo sheer-SHAH-sah-nah","Head-to-Knee Pose","Posture tête au genou","وضعية الرأس إلى الركبة","टाउको-घुँडा आसन","janu (knee) + sirsa (head) + asana (pose)"],
  ["Seated","Baddha Konasana","बद्धकोणासन","BUD-dah koh-NAH-sah-nah","Bound Angle Pose (Cobbler’s Pose)","Angle lié (posture du cordonnier)","وضعية الزاوية المربوطة (وضعية الإسكافي)","बाँधिएको कोण आसन","baddha (bound) + kona (angle) + asana (pose)"],
  ["Seated","Upavistha Konasana","उपविष्ट कोणासन","oo-pah-VISH-tah koh-NAH-sah-nah","Wide-Angle Seated Forward Bend","Grand angle assis","الانحناء الأمامي جلوساً بزاوية واسعة","बसेर फराकिलो कोण आसन","upavistha (seated) + kona (angle) + asana (pose)"],
  ["Seated","Ardha Matsyendrasana","अर्धमत्स्येन्द्रासन","AR-dah mut-syen-DRAH-sah-nah","Half Lord of the Fishes (Seated Twist)","Demi-seigneur des poissons (torsion assise)","وضعية نصف سيّد الأسماك (الالتفاف جلوساً)","अर्ध मत्स्येन्द्र आसन (बसेर बटारिने)","ardha (half) + Matsyendra (lord of the fishes, a sage) + asana (pose)"],
  ["Seated","Gomukhasana","गोमुखासन","goh-moo-KAH-sah-nah","Cow Face Pose","Posture de la tête de vache","وضعية وجه البقرة","गोमुख आसन","go (cow) + mukha (face) + asana (pose)"],
  ["Seated","Navasana","नावासन","nah-VAH-sah-nah","Boat Pose","Posture du bateau","وضعية القارب","डुङ्गा आसन","nava (boat) + asana (pose)"],
  ["Seated","Balasana","बालासन","bah-LAH-sah-nah","Child’s Pose","Posture de l’enfant","وضعية الطفل","बाल आसन","bala (child) + asana (pose)"],
  ["Seated","Eka Pada Rajakapotasana","एकपाद राजकपोतासन","AY-kah PAH-dah RAH-jah-kah-poh-TAH-sah-nah","One-Legged King Pigeon Pose","Pigeon royal sur une jambe","وضعية ملك الحمام على ساق واحدة","एक खुट्टे राज परेवा आसन","eka (one) + pada (leg) + raja (king) + kapota (pigeon) + asana (pose)"],
  // Backbends
  ["Backbends","Bhujangasana","भुजङ्गासन","boo-jung-GAH-sah-nah","Cobra Pose","Posture du cobra","وضعية الكوبرا","सर्प आसन","bhujanga (cobra, serpent) + asana (pose)"],
  ["Backbends","Urdhva Mukha Svanasana","ऊर्ध्वमुखश्वानासन","OORD-vah MOO-kah shvah-NAH-sah-nah","Upward-Facing Dog","Chien tête en haut","وضعية الكلب المتجه للأعلى","माथि हेर्ने कुकुर आसन","urdhva (upward) + mukha (face) + svana (dog) + asana (pose)"],
  ["Backbends","Ustrasana","उष्ट्रासन","oosh-TRAH-sah-nah","Camel Pose","Posture du chameau","وضعية الجمل","ऊँट आसन","ustra (camel) + asana (pose)"],
  ["Backbends","Dhanurasana","धनुरासन","duh-noo-RAH-sah-nah","Bow Pose","Posture de l’arc","وضعية القوس","धनु आसन","dhanu (bow) + asana (pose)"],
  ["Backbends","Setu Bandha Sarvangasana","सेतुबन्ध सर्वाङ्गासन","SAY-too BUN-dah sar-vung-GAH-sah-nah","Bridge Pose","Posture du pont","وضعية الجسر","पुल आसन","setu (bridge) + bandha (lock) + sarva (all) + anga (limb) + asana (pose)"],
  ["Backbends","Salabhasana","शलभासन","shuh-lah-BAH-sah-nah","Locust Pose","Posture de la sauterelle","وضعية الجرادة","सलह आसन","salabha (locust) + asana (pose)"],
  ["Backbends","Urdhva Dhanurasana","ऊर्ध्वधनुरासन","OORD-vah duh-noo-RAH-sah-nah","Wheel Pose (Upward Bow)","La roue (arc vers le haut)","وضعية العجلة (القوس للأعلى)","पाङ्ग्रा आसन (माथितिर धनु)","urdhva (upward) + dhanu (bow) + asana (pose)"],
  ["Backbends","Matsyasana","मत्स्यासन","mut-SYAH-sah-nah","Fish Pose","Posture du poisson","وضعية السمكة","माछा आसन","matsya (fish) + asana (pose)"],
  // Inversions and arm balances
  ["Inversions & arm balances","Adho Mukha Svanasana","अधोमुखश्वानासन","AH-doh MOO-kah shvah-NAH-sah-nah","Downward-Facing Dog","Chien tête en bas","وضعية الكلب المتجه للأسفل","तल हेर्ने कुकुर आसन","adho (downward) + mukha (face) + svana (dog) + asana (pose)"],
  ["Inversions & arm balances","Chaturanga Dandasana","चतुरङ्ग दण्डासन","chuh-too-RUNG-gah dun-DAH-sah-nah","Four-Limbed Staff Pose","Bâton à quatre appuis","وضعية العصا على أربعة أطراف","चार अङ्गे दण्ड आसन","chatur (four) + anga (limb) + danda (staff) + asana (pose)"],
  ["Inversions & arm balances","Vasisthasana","वसिष्ठासन","vah-shish-TAH-sah-nah","Side Plank Pose","Planche latérale","وضعية اللوح الجانبي","छेउको प्लाङ्क आसन","Vasistha (a legendary sage) + asana (pose)"],
  ["Inversions & arm balances","Bakasana","बकासन","buh-KAH-sah-nah","Crane Pose (Crow Pose)","Posture de la grue (du corbeau)","وضعية الكُركي (الغراب)","बकुल्ला आसन","baka (crane) + asana (pose)"],
  ["Inversions & arm balances","Sirsasana","शीर्षासन","sheer-SHAH-sah-nah","Headstand","Posture sur la tête","الوقوف على الرأس","शिर आसन","sirsa (head) + asana (pose)"],
  ["Inversions & arm balances","Salamba Sarvangasana","सालम्ब सर्वाङ्गासन","sah-LUM-bah sar-vung-GAH-sah-nah","Supported Shoulder Stand","Chandelle soutenue","الوقوف على الكتفين بدعم","टेवायुक्त सर्वाङ्ग आसन","salamba (supported) + sarva (all) + anga (limb) + asana (pose)"],
  ["Inversions & arm balances","Halasana","हलासन","huh-LAH-sah-nah","Plough Pose","Posture de la charrue","وضعية المحراث","हलो आसन","hala (plough) + asana (pose)"],
  ["Inversions & arm balances","Pincha Mayurasana","पिञ्छ मयूरासन","PIN-chah mah-yoo-RAH-sah-nah","Forearm Stand (Feathered Peacock)","Équilibre sur les avant-bras (paon à plumes)","الوقوف على الساعدين (الطاووس ذو الريش)","कुहिनामा उभिने आसन (पिञ्छ मयूर)","pinca (feather) + mayura (peacock) + asana (pose)"],
  // Reclining and restorative
  ["Reclining & restorative","Savasana","शवासन","shah-VAH-sah-nah","Corpse Pose","Posture du cadavre","وضعية الجثة","शव आसन","sava (corpse) + asana (pose)"],
  ["Reclining & restorative","Ananda Balasana","आनन्द बालासन","ah-NUN-dah bah-LAH-sah-nah","Happy Baby Pose","Posture du bébé heureux","وضعية الطفل السعيد","खुसी बच्चा आसन","ananda (bliss) + bala (child) + asana (pose)"],
  ["Reclining & restorative","Supta Baddha Konasana","सुप्त बद्धकोणासन","SOOP-tah BUD-dah koh-NAH-sah-nah","Reclining Bound Angle Pose","Angle lié allongé","وضعية الزاوية المربوطة مستلقياً","पल्टिएको बद्ध कोण आसन","supta (reclining) + baddha (bound) + kona (angle) + asana (pose)"],
  ["Reclining & restorative","Supta Matsyendrasana","सुप्त मत्स्येन्द्रासन","SOOP-tah mut-syen-DRAH-sah-nah","Reclining Twist","Torsion allongée","الالتفاف مستلقياً","पल्टिएर बटारिने आसन","supta (reclining) + Matsyendra (lord of the fishes) + asana (pose)"],
  ["Reclining & restorative","Viparita Karani","विपरीतकरणी","vee-PAH-ree-tah KUH-rah-nee","Legs-Up-the-Wall Pose","Jambes contre le mur","رفع الساقين على الحائط","भित्तामा खुट्टा उठाउने आसन","viparita (inverted) + karani (action)"]
];

/* Sun Salutation steps: sequence, step, name, Devanagari, pronunciation, English, French, Arabic, Nepali, breath, how to move */
const SUN = [
  ["Classical (12 steps)",1,"Pranamasana","प्रणामासन","prah-nah-MAH-sah-nah","Prayer Pose","Posture de la prière","وضعية التحية","प्रणाम आसन","Exhale","Stand tall with feet together. Press the palms together in front of the heart."],
  ["Classical (12 steps)",2,"Hasta Uttanasana","हस्त उत्तानासन","HUS-tah oot-tah-NAH-sah-nah","Raised Arms Pose","Posture des bras levés","وضعية رفع الذراعين","हात उठाउने आसन","Inhale","Sweep the arms up overhead and lift the chest into a gentle backbend."],
  ["Classical (12 steps)",3,"Padahastasana","पादहस्तासन","pah-dah-hus-TAH-sah-nah","Hand-to-Foot Pose","Posture mains aux pieds","وضعية اليدين إلى القدمين","हात-खुट्टा आसन","Exhale","Fold forward from the hips and bring the hands beside the feet. Bend the knees as much as you need."],
  ["Classical (12 steps)",4,"Ashwa Sanchalanasana","अश्वसञ्चलनासन","USH-vah sun-chah-lah-NAH-sah-nah","Equestrian Pose (Low Lunge)","Posture du cavalier (fente basse)","وضعية الفارس (الاندفاع المنخفض)","घोडचढी आसन (तल्लो लन्ज)","Inhale","Step the right leg back and lower the knee. Keep the front knee over the ankle, lift the chest and look forward."],
  ["Classical (12 steps)",5,"Dandasana","दण्डासन","dun-DAH-sah-nah","Stick Pose (Plank)","Posture du bâton (planche)","وضعية العصا (اللوح)","दण्ड आसन (प्लाङ्क)","Inhale","Step the left leg back to meet the right. Hold a straight line from head to heels."],
  ["Classical (12 steps)",6,"Ashtanga Namaskara","अष्टाङ्ग नमस्कार","USH-tung-gah nuh-mus-KAR","Eight-Limbed Salute","Salut aux huit membres","التحية بثمانية أطراف","अष्टाङ्ग नमस्कार","Exhale","Lower the knees, then the chest and chin, with hips slightly raised. The toes, knees, hands, chest and chin touch the floor: eight points."],
  ["Classical (12 steps)",7,"Bhujangasana","भुजङ्गासन","boo-jung-GAH-sah-nah","Cobra Pose","Posture du cobra","وضعية الكوبرا","सर्प आसन","Inhale","Slide forward and lift the chest. Keep elbows bent and close to the body, shoulders away from the ears."],
  ["Classical (12 steps)",8,"Parvatasana","पर्वतासन","par-vuh-TAH-sah-nah","Mountain Pose (Downward-Facing Dog)","Posture de la montagne (chien tête en bas)","وضعية الجبل (الكلب المتجه للأسفل)","पर्वत आसन","Exhale","Tuck the toes and lift the hips up and back into an inverted V. Heels reach toward the floor."],
  ["Classical (12 steps)",9,"Ashwa Sanchalanasana","अश्वसञ्चलनासन","USH-vah sun-chah-lah-NAH-sah-nah","Equestrian Pose (Low Lunge)","Posture du cavalier (fente basse)","وضعية الفارس (الاندفاع المنخفض)","घोडचढी आसन (तल्लो लन्ज)","Inhale","Step the right foot forward between the hands, left knee down. Lift the chest."],
  ["Classical (12 steps)",10,"Padahastasana","पादहस्तासन","pah-dah-hus-TAH-sah-nah","Hand-to-Foot Pose","Posture mains aux pieds","وضعية اليدين إلى القدمين","हात-खुट्टा आसन","Exhale","Step the left foot forward to meet the right and fold over the legs."],
  ["Classical (12 steps)",11,"Hasta Uttanasana","हस्त उत्तानासन","HUS-tah oot-tah-NAH-sah-nah","Raised Arms Pose","Posture des bras levés","وضعية رفع الذراعين","हात उठाउने आसन","Inhale","Rise up with a long spine, arms overhead, into a gentle backbend."],
  ["Classical (12 steps)",12,"Tadasana","ताडासन","tah-DAH-sah-nah","Mountain Pose","Posture de la montagne","وضعية الجبل","पहाड आसन","Exhale","Straighten up and lower the arms to your sides, standing in Mountain Pose. Repeat on the other side, leading with the left leg in steps 4 and 9."],
  ["Sun Salutation A (Ashtanga)",0,"Samasthiti","समस्थिति","suh-mus-TEE-tee","Equal Standing","Position debout équilibrée","الوقوف المتوازن","समान उभाइ","Breathe","Stand with feet together, arms by your sides, weight even on both feet."],
  ["Sun Salutation A (Ashtanga)",1,"Urdhva Hastasana","ऊर्ध्वहस्तासन","OORD-vah hus-TAH-sah-nah","Upward Hands Pose","Posture des mains vers le haut","وضعية اليدين للأعلى","माथि हात आसन","Inhale","Sweep the arms overhead, palms together, and look up at the thumbs."],
  ["Sun Salutation A (Ashtanga)",2,"Uttanasana","उत्तानासन","oot-tah-NAH-sah-nah","Standing Forward Fold","Flexion avant debout","الانحناء الأمامي وقوفاً","उभिएर अगाडि झुक्ने आसन","Exhale","Fold forward and bring the hands beside the feet."],
  ["Sun Salutation A (Ashtanga)",3,"Ardha Uttanasana","अर्ध उत्तानासन","AR-dah oot-tah-NAH-sah-nah","Half Forward Fold","Demi-flexion avant","نصف الانحناء الأمامي","आधा अगाडि झुक्ने आसन","Inhale","Lift the chest halfway with a flat back, fingertips on the floor or shins."],
  ["Sun Salutation A (Ashtanga)",4,"Chaturanga Dandasana","चतुरङ्ग दण्डासन","chuh-too-RUNG-gah dun-DAH-sah-nah","Four-Limbed Staff Pose","Bâton à quatre appuis","وضعية العصا على أربعة أطراف","चार अङ्गे दण्ड आसन","Exhale","Step or jump back and lower into a low plank, elbows hugging the ribs. Knees down is fine."],
  ["Sun Salutation A (Ashtanga)",5,"Urdhva Mukha Svanasana","ऊर्ध्वमुखश्वानासन","OORD-vah MOO-kah shvah-NAH-sah-nah","Upward-Facing Dog","Chien tête en haut","وضعية الكلب المتجه للأعلى","माथि हेर्ने कुकुर आसन","Inhale","Roll over the toes, straighten the arms and lift the chest, thighs off the floor. Cobra works too."],
  ["Sun Salutation A (Ashtanga)",6,"Adho Mukha Svanasana","अधोमुखश्वानासन","AH-doh MOO-kah shvah-NAH-sah-nah","Downward-Facing Dog","Chien tête en bas","وضعية الكلب المتجه للأسفل","तल हेर्ने कुकुर आसन","Exhale, then 5 breaths","Roll back over the toes and lift the hips into an inverted V. Stay for five breaths."],
  ["Sun Salutation A (Ashtanga)",7,"Ardha Uttanasana","अर्ध उत्तानासन","AR-dah oot-tah-NAH-sah-nah","Half Forward Fold","Demi-flexion avant","نصف الانحناء الأمامي","आधा अगाडि झुक्ने आसन","Inhale","Step or jump the feet to the hands and lift halfway with a flat back."],
  ["Sun Salutation A (Ashtanga)",8,"Uttanasana","उत्तानासन","oot-tah-NAH-sah-nah","Standing Forward Fold","Flexion avant debout","الانحناء الأمامي وقوفاً","उभिएर अगाडि झुक्ने आसन","Exhale","Fold all the way down."],
  ["Sun Salutation A (Ashtanga)",9,"Urdhva Hastasana","ऊर्ध्वहस्तासन","OORD-vah hus-TAH-sah-nah","Upward Hands Pose","Posture des mains vers le haut","وضعية اليدين للأعلى","माथि हात आसन","Inhale","Rise all the way up, arms overhead, palms together."],
  ["Sun Salutation A (Ashtanga)",10,"Samasthiti","समस्थिति","suh-mus-TEE-tee","Equal Standing","Position debout équilibrée","الوقوف المتوازن","समान उभाइ","Exhale","Lower the arms and return to standing."]
];


/* German and Spanish meanings for root words: root -> [German, Spanish] */
const TR_ROOTS = {
  "adho":["nach unten","hacia abajo"], "urdhva":["nach oben","hacia arriba"], "supta":["liegend, zurückgelehnt","reclinado, tumbado"],
  "parivrtta":["gedreht","girado, en torsión"], "parsva":["Seite","lado"], "paschima":["Westen, Körperrückseite","oeste, parte posterior del cuerpo"],
  "purva":["Osten, Körpervorderseite","este, parte frontal del cuerpo"], "prasarita":["gespreizt, weit","abierto, separado"], "viparita":["umgekehrt","invertido"],
  "utthita":["gestreckt","extendido"], "uttana":["intensive Dehnung","estiramiento intenso"],
  "mukha":["Gesicht","cara"], "sirsa":["Kopf","cabeza"], "janu":["Knie","rodilla"], "anga":["Glied, Körperteil","miembro, parte del cuerpo"],
  "hasta":["Hand","mano"], "pada":["Fuß, Bein","pie, pierna"], "angustha":["großer Zeh","dedo gordo del pie"], "pinca":["Feder","pluma"],
  "eka":["eins","uno"], "dvi":["zwei","dos"], "tri":["drei","tres"], "chatur":["vier","cuatro"], "ardha":["halb","medio, mitad"],
  "sarva":["alles, ganz","todo, entero"], "kona":["Winkel","ángulo"], "danda":["Stab, Stock","bastón"],
  "svana":["Hund","perro"], "bhujanga":["Kobra, Schlange","cobra, serpiente"], "ustra":["Kamel","camello"], "salabha":["Heuschrecke","langosta, saltamontes"],
  "baka":["Kranich","grulla"], "kapota":["Taube","paloma"], "matsya":["Fisch","pez"], "garuda":["Adler (mythischer König der Vögel)","águila (rey mítico de las aves)"],
  "kurma":["Schildkröte","tortuga"], "marjari":["Katze","gato"], "bitila":["Kuh","vaca"], "go":["Kuh","vaca"], "mayura":["Pfau","pavo real"],
  "simha":["Löwe","león"], "kaka":["Krähe","cuervo"],
  "tada":["Berg","montaña"], "vrksa":["Baum","árbol"], "padma":["Lotus","loto"], "chandra":["Mond","luna"], "surya":["Sonne","sol"],
  "setu":["Brücke","puente"], "dhanu":["Bogen (Bogenschießen)","arco (de tiro)"], "hala":["Pflug","arado"], "nava":["Boot","barco"],
  "mala":["Girlande","guirnalda"], "chakra":["Rad","rueda"],
  "bala":["Kind","niño"], "sava":["Leichnam","cadáver"], "raja":["König","rey"], "Virabhadra":["eine kriegerische Form Shivas","una forma guerrera de Shiva"],
  "Matsyendra":["„Herr der Fische“, ein legendärer Weiser","«señor de los peces», un sabio legendario"], "Vasistha":["ein legendärer Weiser","un sabio legendario"],
  "Nataraja":["Shiva als Herr des Tanzes","Shiva como señor de la danza"], "Hanuman":["der Affengott des Ramayana","el dios mono del Ramayana"],
  "asana":["Haltung, Sitz","postura, asiento"], "baddha":["gebunden","atado"], "bandha":["Verschluss, Bindung","cierre, sello"], "salamba":["gestützt","con apoyo"],
  "sukha":["Leichtigkeit, Wohlbefinden","facilidad, comodidad"], "ananda":["Glückseligkeit, Freude","dicha, alegría"], "utkata":["wild, kraftvoll","feroz, poderoso"],
  "upavistha":["sitzend","sentado"], "karani":["Handlung, Tun","acción, hacer"], "namaskar":["Gruß, Verbeugung","saludo, reverencia"],
  "prana":["Atem, Lebenskraft","aliento, fuerza vital"], "pranayama":["Ausdehnung oder Lenkung des Atems","extensión o control de la respiración"],
  "ayama":["Ausdehnung, Erweiterung","extensión, expansión"], "puraka":["Einatmung","inhalación"], "rechaka":["Ausatmung","exhalación"],
  "kumbhaka":["Atemanhalten (von kumbha, Topf)","retención del aliento (de kumbha, vasija)"], "antara":["innen","interior"], "bahya":["außen","exterior"],
  "dirgha":["lang","largo"], "sama":["gleich","igual"], "vritti":["Bewegung, Schwankung","movimiento, fluctuación"], "bhedana":["Durchbohren","perforar, atravesar"],
  "nadi":["Kanal","canal"], "shodhana":["Reinigung","purificación"], "mudra":["Siegel, Geste","sello, gesto"], "mula":["Wurzel","raíz"],
  "uddiyana":["aufsteigen, emporfliegen","elevarse, volar hacia arriba"], "jalandhara":["„das Netz haltend“; Kinnverschluss","«que sostiene la red»; cierre de la barbilla"],
  "Ujjayi":["siegreich","victorioso"], "Nadi Shodhana":["Reinigung der Kanäle","purificación de los canales"],
  "Anuloma Viloma":["mit und gegen den Strich","a favor y en contra de la corriente"], "Kapalabhati":["leuchtender Schädel","cráneo brillante"],
  "Bhastrika":["Blasebalg","fuelle"], "Bhramari":["Biene","abeja"], "Sitali":["kühlend","refrescante"], "Sitkari":["zischender Atem","respiración sibilante"],
  "Dirgha Pranayama":["langer Atem","respiración larga"], "Surya Bhedana":["Durchbohren der Sonne","perforación del sol"],
  "Chandra Bhedana":["Durchbohren des Mondes","perforación de la luna"], "Sama Vritti":["gleiche Bewegung","movimiento igual"], "Visama Vritti":["ungleiche Bewegung","movimiento desigual"],
  "Ida":["der linke, lunare Kanal","el canal izquierdo, lunar"], "Pingala":["der rechte, solare Kanal","el canal derecho, solar"], "Sushumna":["der zentrale Kanal","el canal central"],
  "Mula Bandha":["Wurzelverschluss","cierre de la raíz"], "Uddiyana Bandha":["Bauchverschluss (Emporfliegen)","cierre abdominal (elevarse)"],
  "Jalandhara Bandha":["Kinnverschluss","cierre de la barbilla"], "Maha Bandha":["der große Verschluss (alle drei)","el gran cierre (los tres)"]
};

/* Memory hooks for root words. Most are sound-alike tricks, not real word histories; (real link) marks a genuine shared origin. */
const MNEMONICS = {
  "adho":"Dough sinks DOWN: “a-dough” → downward.",
  "urdhva":"“You’re UP-ward!” Urdhva and upward both carry an “rd”.",
  "supta":"Supta ≈ SUPine: lying on your back.",
  "parivrtta":"Pari = around (like PERImeter) + vrtta = turned → turned all the way around.",
  "parsva":"Parsva → “pass by”: what passes by your SIDE.",
  "paschima":"Paschima → PASt → what is behind you → the back of the body.",
  "purva":"Purva → PRE: what comes first, in front → the front of the body.",
  "prasarita":"Prasarita → “spread-a-rita”: legs spread wide.",
  "viparita":"Viparita → “V-upside-down”: inverted.",
  "utthita":"Ut → OUT: stretched OUT → extended.",
  "uttana":"Ut + tan → “out-tense” → an intense stretch.",
  "mukha":"Mukha ≈ “mug”, slang for face.",
  "sirsa":"A SIR always wears a hat on his head → sirsa = head.",
  "janu":"Janu ≈ Latin genu, knee, as in GENUflect. (real link)",
  "anga":"Each limb makes an ANGle → anga = limb.",
  "hasta":"“HASTA la vista!” with a wave of the HAND.",
  "pada":"Pada ≈ PEDal, PEDestrian → foot. (real link)",
  "angustha":"Angustha → “a gust” lifts the BIG toe first.",
  "pinca":"PINCH a feather between your fingers.",
  "eka":"“Eek, only ONE!” → eka = one.",
  "dvi":"Dvi ≈ DUO, DUal → two. (real link)",
  "tri":"Tri = three, as in TRIangle. (real link)",
  "chatur":"Chatur ≈ QUATre, QUARTer → four. (real link)",
  "ardha":"“It’s HARD-ha to do the whole thing, so do HALF.”",
  "sarva":"SERVe it ALL → sarva = all, whole.",
  "kona":"Kona → “CORNer” → angle.",
  "danda":"A DANDy’s walking stick → danda = staff.",
  "svana":"Sven the dog → svana = dog.",
  "bhujanga":"“BOO! A JUNGle snake!” → cobra.",
  "ustra":"Ustra ≈ AUSTRalia, home to wild camels.",
  "salabha":"A “SALAD-hopper” eats your salad → locust.",
  "baka":"Baka → BEAK: the long-beaked crane.",
  "kapota":"“Coo-POTA”: pigeons coo.",
  "matsya":"MAT-SEA: fish swim in the sea.",
  "garuda":"Garuda → GUARDian of the skies → the eagle.",
  "kurma":"KURMa CURLS into its shell → tortoise.",
  "marjari":"“MEOW-jari” → cat.",
  "bitila":"A BIT of milk from the cow.",
  "go":"Go and English “cow” come from the same ancient word. (real link)",
  "mayura":"“MY, YOU’RE showy!” → peacock.",
  "simha":"Simha ≈ Simba the lion.",
  "kaka":"“Caw-caw!” → kaka = crow.",
  "tada":"“TA-DA!” Stand tall as a mountain after the trick.",
  "vrksa":"V-R-K-S: “Very Rooted, Keeps Still” → tree.",
  "padma":"A lily PAD is where the lotus floats.",
  "chandra":"A CHANDelier glows like the moon.",
  "surya":"Surya → SUnRise → sun.",
  "setu":"“SET to cross” → bridge.",
  "dhanu":"The arrow’s DONE once it leaves the bow.",
  "hala":"HAUL-a plough across the field.",
  "nava":"Nava ≈ NAVy, NAVigate → boat. (real link)",
  "mala":"Mala beads: a garland of prayer beads.",
  "chakra":"Chakra and CYCle share a root → wheel. (real link)",
  "bala":"Bala → BABy → child.",
  "sava":"The pose you SAVE for the end: lying still as a corpse.",
  "raja":"Raja ≈ REGal, REX, ROYal → king. (real link)",
  "Virabhadra":"Vira ≈ VIRile, VIRtue: a hero → the warrior.",
  "Matsyendra":"Matsya (fish) + Indra (lord) → lord of the fishes.",
  "Vasistha":"Vasistha → “VAST-wise”: the wise sage.",
  "Nataraja":"Nata (dancer) + raja (king) → king of the dance.",
  "Hanuman":"Hanuman leapt the sea to Lanka → his pose is the leaping splits.",
  "asana":"Asana → “A SEAT”: the first asanas were seats for meditation.",
  "baddha":"Baddha → BOUND: same b-d sound.",
  "bandha":"Bandha ≈ BAND, BOND → a lock that binds. (real link)",
  "salamba":"A LAMP on a stand: propped up → supported.",
  "sukha":"Sukha → SUGAR: sweet and easy.",
  "ananda":"“AN AND A joy!” → bliss.",
  "utkata":"“UT! KAT-a!” A fierce karate shout → fierce.",
  "upavistha":"“UP-A-VISTA”: sit down and enjoy the view → seated.",
  "karani":"CARRY on doing → action.",
  "namaskar":"Like NAMASTE: a greeting.",
  "prana":"Prana → PANT: breath is life.",
  "pranayama":"Prana (breath) + ayama (stretch it out) → stretching the breath.",
  "ayama":"A YAWN-a expands your breath → expansion.",
  "puraka":"POUR the breath IN → inhale.",
  "rechaka":"RETCH it out → exhale.",
  "kumbhaka":"Kumbha = pot: a pot HOLDS water as you hold the breath.",
  "antara":"Antara ≈ INTERior → inside.",
  "bahya":"“BYE-a!” The breath waves bye and stays outside.",
  "dirgha":"DRAG it out → long.",
  "sama":"Sama ≈ SAME → equal. (real link)",
  "vritti":"Vritti → WHIRL-y → movement.",
  "bhedana":"A BEAD DRILL pierces → piercing.",
  "nadi":"Nadi → NEURAL pathway → channel.",
  "shodhana":"SHOW it DONE and clean → cleansing.",
  "mudra":"MOOD-ra: a hand gesture that sets the mood.",
  "mula":"Mula → MOORING at the root.",
  "uddiyana":"“OO, the dandelion seed flies UP!” → rising.",
  "jalandhara":"Your JAW LANDs on your chest → chin lock.",
  "Ujjayi":"“Oo-JOY!” The joy of victory, with an ocean sound.",
  "Nadi Shodhana":"Clean (shodhana) the channels (nadi): one nostril, then the other.",
  "Anuloma Viloma":"Anu-loma = with the hair, vi-loma = against it: breathe one way, then the other.",
  "Kapalabhati":"Kapala (skull) + bhati (shining): a breath that lights up your head.",
  "Bhastrika":"BLAST-trika: the blast of a bellows.",
  "Bhramari":"“BRRR-mmm”: the bee’s hum.",
  "Sitali":"“SIT, CHILLY”: sit down and cool off.",
  "Sitkari":"“SSS-it”: the hiss through your teeth.",
  "Dirgha Pranayama":"Drag the breath long: belly, ribs, chest.",
  "Surya Bhedana":"SUN rises on the RIGHT: in through the right nostril.",
  "Chandra Bhedana":"The moon is LEFT in the night sky: in through the left nostril.",
  "Sama Vritti":"SAME in, SAME out.",
  "Visama Vritti":"Vi-sama = NOT the same: a longer exhale.",
  "Ida":"Ida = Left, Lunar, Lull: the cooling, calming channel on the left.",
  "Pingala":"PINGala PINGs you awake: the warming, energizing channel on the right.",
  "Sushumna":"SUSHumna = “shush” down the middle: the quiet central channel of the spine.",
  "Mula Bandha":"Mula = root: the lock at the root of the body.",
  "Uddiyana Bandha":"Uddiyana = flying up: the belly flies up under the ribs.",
  "Jalandhara Bandha":"JAW-LANDhara: your jaw lands toward your chest.",
  "Maha Bandha":"Maha = great: all three locks together, chin, belly and root."
};

/* German and Spanish names for full poses: name -> [German, Spanish] */
const TR_POSES = {
  "Tadasana":["Berghaltung","Postura de la montaña"], "Vrksasana":["Baumhaltung","Postura del árbol"],
  "Utkatasana":["Stuhlhaltung (wilde Haltung)","Postura de la silla (postura feroz)"], "Virabhadrasana I, II, III":["Kriegerhaltung I, II, III","Postura del guerrero I, II, III"],
  "Utthita Trikonasana":["Gestrecktes Dreieck","Triángulo extendido"], "Parivrtta Trikonasana":["Gedrehtes Dreieck","Triángulo en torsión"],
  "Utthita Parsvakonasana":["Gestreckter Seitwinkel","Ángulo lateral extendido"], "Ardha Chandrasana":["Halbmond","Media luna"],
  "Garudasana":["Adlerhaltung","Postura del águila"], "Uttanasana":["Stehende Vorwärtsbeuge","Flexión hacia delante de pie"],
  "Ardha Uttanasana":["Halbe Vorwärtsbeuge","Media flexión hacia delante"], "Prasarita Padottanasana":["Vorwärtsbeuge mit gegrätschten Beinen","Flexión hacia delante con piernas abiertas"],
  "Natarajasana":["Tänzerhaltung","Postura del bailarín"], "Malasana":["Girlandenhaltung (Hocke)","Postura de la guirnalda (sentadilla)"],
  "Sukhasana":["Leichter Sitz","Postura fácil"], "Padmasana":["Lotussitz","Postura del loto"], "Dandasana":["Stockhaltung","Postura del bastón"],
  "Paschimottanasana":["Sitzende Vorwärtsbeuge","Pinza sentada"], "Janu Sirsasana":["Kopf-zum-Knie-Haltung","Postura de cabeza a rodilla"],
  "Baddha Konasana":["Gebundener Winkel (Schusterhaltung)","Ángulo atado (postura del zapatero)"], "Upavistha Konasana":["Sitzende Grätsche","Ángulo abierto sentado"],
  "Ardha Matsyendrasana":["Halber Drehsitz (Halber Herr der Fische)","Media torsión (medio señor de los peces)"], "Gomukhasana":["Kuhgesicht","Cara de vaca"],
  "Navasana":["Bootshaltung","Postura del barco"], "Balasana":["Stellung des Kindes","Postura del niño"],
  "Eka Pada Rajakapotasana":["Einbeinige Königstaube","Paloma real a una pierna"],
  "Bhujangasana":["Kobra","Cobra"], "Urdhva Mukha Svanasana":["Heraufschauender Hund","Perro boca arriba"], "Ustrasana":["Kamel","Camello"],
  "Dhanurasana":["Bogen","Arco"], "Setu Bandha Sarvangasana":["Brücke","Puente"], "Salabhasana":["Heuschrecke","Langosta"],
  "Urdhva Dhanurasana":["Rad (nach oben gerichteter Bogen)","Rueda (arco hacia arriba)"], "Matsyasana":["Fisch","Pez"],
  "Adho Mukha Svanasana":["Herabschauender Hund","Perro boca abajo"], "Chaturanga Dandasana":["Vierfüßiger Stock","Bastón de cuatro apoyos"],
  "Vasisthasana":["Seitstütz","Plancha lateral"], "Bakasana":["Kranich (Krähe)","Grulla (cuervo)"], "Sirsasana":["Kopfstand","Parada de cabeza"],
  "Salamba Sarvangasana":["Gestützter Schulterstand","Vela con apoyo"], "Halasana":["Pflug","Arado"],
  "Pincha Mayurasana":["Unterarmstand (gefiederter Pfau)","Equilibrio sobre antebrazos (pavo real con plumas)"],
  "Savasana":["Totenstellung","Postura del cadáver"], "Ananda Balasana":["Glückliches Baby","Bebé feliz"],
  "Supta Baddha Konasana":["Liegender gebundener Winkel","Ángulo atado reclinado"], "Supta Matsyendrasana":["Liegende Drehung","Torsión reclinada"],
  "Viparita Karani":["Beine an der Wand","Piernas en la pared"]
};

/* Sun Salutation step names that differ from the pose list: name -> [German, Spanish] */
const TR_SUN = {
  "Pranamasana":["Gebetshaltung","Postura de oración"], "Hasta Uttanasana":["Erhobene Arme","Brazos elevados"],
  "Padahastasana":["Hand-zu-Fuß-Haltung","Postura de manos a pies"], "Ashwa Sanchalanasana":["Reiterhaltung (tiefer Ausfallschritt)","Postura del jinete (estocada baja)"],
  "Dandasana":["Stockhaltung (Brett)","Postura del bastón (plancha)"], "Ashtanga Namaskara":["Achtgliedriger Gruß","Saludo de ocho miembros"],
  "Parvatasana":["Berghaltung (Herabschauender Hund)","Postura de la montaña (perro boca abajo)"], "Samasthiti":["Ausgeglichener Stand","Postura de pie equilibrada"],
  "Urdhva Hastasana":["Hände nach oben","Manos hacia arriba"]
};

/* Word-by-word breakdowns for Sun Salutation steps not in the pose list */
const SUN_WORDS = {
  "Pranamasana":"pranama (bowing, salutation) + asana (pose)",
  "Hasta Uttanasana":"hasta (hand) + uttana (intense stretch) + asana (pose)",
  "Padahastasana":"pada (foot) + hasta (hand) + asana (pose)",
  "Ashwa Sanchalanasana":"ashva (horse) + sanchalana (riding, movement) + asana (pose)",
  "Ashtanga Namaskara":"ashta (eight) + anga (limb) + namaskara (salute)",
  "Parvatasana":"parvata (mountain) + asana (pose)",
  "Samasthiti":"sama (equal) + sthiti (standing still)",
  "Urdhva Hastasana":"urdhva (upward) + hasta (hand) + asana (pose)"
};

/* One memory trick for each whole sequence */
const SEQ_MNEMONIC = {
  "Classical (12 steps)":"Steps 9–11 retrace steps 4, 3 and 2 in reverse. The middle (5–8) is “Plank, Eight points, Cobra, Dog”. You start in Prayer and finish standing in Mountain. Breath rule: lift or open = inhale, fold or lower = exhale.",
  "Sun Salutation A (Ashtanga)":"“Reach, Fold, Half, Low, Up, Down”, then rewind: Half, Fold, Reach, Stand. Breath rule: lift or open = inhale, fold or lower = exhale."
};


/* ---------- Interface text in every language ---------- */
const LANGS = ["en", "fr", "de", "es", "ar", "ne"];
const LANG_BUTTON = { en: "English", fr: "Français", de: "Deutsch", es: "Español", ar: "العربية", ne: "नेपाली" };

const UI = {
  en: {
    eyebrow: "Yoga · Sanskrit · Pranayama", title: "Sanskrit for Yoga Flashcards",
    sub1: "Root words, full pose names and the Sun Salutation, with pronunciation and Devanagari.",
    sub2: "Adho + Mukha + Svana + Asana = Downward-Facing Dog.",
    tabs: { roots: "Root words", poses: "Full pose names", sun: "Sun Salutation" },
    lang: "Language", dirSan: "Sanskrit → Meaning", dirEng: "Meaning → Sanskrit",
    shuffle: "Shuffle", inOrder: "In order", hideKnown: "Hide ones I know", all: "All",
    card: "Card {i} of {n}", known: "{k} of {n} known", knownBadge: "Known", hint: "Tap or press space to flip",
    learning: "Still learning", know: "I know this", keys: ["flip", "move", "know", "learning"],
    doneTitle: "All known here", doneText: "You've marked every card in this set as known.", doneBtn: "Study this set again",
    showList: "Show the full cheat sheet", hideList: "Hide the full cheat sheet",
    showSeq: "Show the whole sequence", hideSeq: "Hide the whole sequence", tapStep: "Tap a step to jump to its card",
    step: "Step {s} of {n}", start: "Start",
    foundIn: "Found in", how: "How to do it", howMove: "How to move", words: "Word by word", hook: "Memory hook", hooks: "Memory hooks",
    colSanskrit: "Sanskrit", colSay: "Say it", colMeaning: "Meaning", colBreath: "Breath",
    breath: { "Inhale": "Inhale", "Exhale": "Exhale", "Breathe": "Breathe", "Exhale, then 5 breaths": "Exhale, then 5 breaths" },
    footer: [
      "Pronunciation is an English-style guide: capital letters mark the stressed syllable. th, dh, bh, kh are t, d, b, k with a puff of breath, not the English “th”. The Devanagari shows the exact sound.",
      "Most memory hooks are sound-alike tricks; “(real link)” marks words that genuinely share an origin.",
      "Sun Salutation sequences vary between schools; these follow two common versions.",
      "Practise forceful breaths (Kapalabhati, Bhastrika) and breath holds with a teacher, and skip them if you are pregnant or have heart, blood-pressure or breathing conditions.",
      "Your progress and language choice are saved in this browser only."
    ]
  },
  fr: {
    eyebrow: "Yoga · Sanskrit · Pranayama", title: "Cartes mémoire de sanskrit pour le yoga",
    sub1: "Racines, noms complets des postures et Salutation au soleil, avec prononciation et devanagari.",
    sub2: "Adho + Mukha + Svana + Asana = Chien tête en bas.",
    tabs: { roots: "Racines", poses: "Noms des postures", sun: "Salutation au soleil" },
    lang: "Langue", dirSan: "Sanskrit → Sens", dirEng: "Sens → Sanskrit",
    shuffle: "Mélanger", inOrder: "Dans l’ordre", hideKnown: "Masquer celles que je connais", all: "Toutes",
    card: "Carte {i} sur {n}", known: "{k} sur {n} connues", knownBadge: "Connue", hint: "Touchez ou appuyez sur espace pour retourner",
    learning: "J’apprends encore", know: "Je la connais", keys: ["retourner", "naviguer", "connue", "à revoir"],
    doneTitle: "Tout est connu ici", doneText: "Vous avez marqué toutes les cartes de cette série comme connues.", doneBtn: "Réviser à nouveau cette série",
    showList: "Afficher l’aide-mémoire complet", hideList: "Masquer l’aide-mémoire",
    showSeq: "Afficher toute la séquence", hideSeq: "Masquer la séquence", tapStep: "Touchez une étape pour aller à sa carte",
    step: "Étape {s} sur {n}", start: "Départ",
    foundIn: "Présent dans", how: "Comment faire", howMove: "Le mouvement", words: "Mot à mot", hook: "Astuce mémoire", hooks: "Astuces mémoire",
    colSanskrit: "Sanskrit", colSay: "Prononciation", colMeaning: "Sens", colBreath: "Souffle",
    breath: { "Inhale": "Inspirez", "Exhale": "Expirez", "Breathe": "Respirez", "Exhale, then 5 breaths": "Expirez, puis 5 respirations" },
    footer: [
      "La prononciation suit une orthographe à l’anglaise ; les majuscules indiquent la syllabe accentuée. Le devanagari donne le son exact.",
      "Les Salutations au soleil varient selon les écoles ; voici deux versions courantes.",
      "Pratiquez les respirations vigoureuses (Kapalabhati, Bhastrika) et les rétentions avec un enseignant, et évitez-les en cas de grossesse ou de problèmes cardiaques, de tension ou respiratoires.",
      "Votre progression et votre choix de langue sont enregistrés uniquement dans ce navigateur."
    ]
  },
  de: {
    eyebrow: "Yoga · Sanskrit · Pranayama", title: "Sanskrit-Lernkarten für Yoga",
    sub1: "Wortwurzeln, vollständige Haltungsnamen und der Sonnengruß, mit Aussprache und Devanagari.",
    sub2: "Adho + Mukha + Svana + Asana = Herabschauender Hund.",
    tabs: { roots: "Wortwurzeln", poses: "Haltungsnamen", sun: "Sonnengruß" },
    lang: "Sprache", dirSan: "Sanskrit → Bedeutung", dirEng: "Bedeutung → Sanskrit",
    shuffle: "Mischen", inOrder: "Der Reihe nach", hideKnown: "Bekannte ausblenden", all: "Alle",
    card: "Karte {i} von {n}", known: "{k} von {n} gewusst", knownBadge: "Gewusst", hint: "Tippen oder Leertaste zum Umdrehen",
    learning: "Noch am Lernen", know: "Kann ich", keys: ["umdrehen", "blättern", "gewusst", "lernen"],
    doneTitle: "Alles gewusst", doneText: "Du hast alle Karten dieses Sets als gewusst markiert.", doneBtn: "Dieses Set noch einmal lernen",
    showList: "Vollständigen Spickzettel zeigen", hideList: "Spickzettel ausblenden",
    showSeq: "Ganze Abfolge zeigen", hideSeq: "Abfolge ausblenden", tapStep: "Tippe auf einen Schritt, um zur Karte zu springen",
    step: "Schritt {s} von {n}", start: "Start",
    foundIn: "Kommt vor in", how: "So geht’s", howMove: "Bewegung", words: "Wort für Wort", hook: "Merkhilfe", hooks: "Merkhilfen",
    colSanskrit: "Sanskrit", colSay: "Aussprache", colMeaning: "Bedeutung", colBreath: "Atem",
    breath: { "Inhale": "Einatmen", "Exhale": "Ausatmen", "Breathe": "Atmen", "Exhale, then 5 breaths": "Ausatmen, dann 5 Atemzüge" },
    footer: [
      "Die Aussprachehilfe folgt englischer Schreibweise; Großbuchstaben zeigen die betonte Silbe. Das Devanagari zeigt den genauen Laut.",
      "Sonnengrüße unterscheiden sich je nach Schule; hier sind zwei verbreitete Varianten.",
      "Übe kräftige Atemtechniken (Kapalabhati, Bhastrika) und Atemanhalten mit einer Lehrkraft und lass sie weg bei Schwangerschaft oder Herz-, Blutdruck- oder Atemproblemen.",
      "Dein Fortschritt und deine Sprachwahl werden nur in diesem Browser gespeichert."
    ]
  },
  es: {
    eyebrow: "Yoga · Sánscrito · Pranayama", title: "Tarjetas de sánscrito para yoga",
    sub1: "Raíces, nombres completos de posturas y el Saludo al Sol, con pronunciación y devanagari.",
    sub2: "Adho + Mukha + Svana + Asana = Perro boca abajo.",
    tabs: { roots: "Raíces", poses: "Nombres de posturas", sun: "Saludo al Sol" },
    lang: "Idioma", dirSan: "Sánscrito → Significado", dirEng: "Significado → Sánscrito",
    shuffle: "Mezclar", inOrder: "En orden", hideKnown: "Ocultar las que sé", all: "Todas",
    card: "Tarjeta {i} de {n}", known: "{k} de {n} sabidas", knownBadge: "Sabida", hint: "Toca o pulsa espacio para girar",
    learning: "Aún aprendiendo", know: "Me la sé", keys: ["girar", "moverse", "sabida", "aprendiendo"],
    doneTitle: "Todo aprendido aquí", doneText: "Has marcado todas las tarjetas de este grupo como sabidas.", doneBtn: "Estudiar este grupo de nuevo",
    showList: "Mostrar la chuleta completa", hideList: "Ocultar la chuleta",
    showSeq: "Mostrar toda la secuencia", hideSeq: "Ocultar la secuencia", tapStep: "Toca un paso para ir a su tarjeta",
    step: "Paso {s} de {n}", start: "Inicio",
    foundIn: "Aparece en", how: "Cómo hacerlo", howMove: "Cómo moverse", words: "Palabra por palabra", hook: "Truco para recordar", hooks: "Trucos para recordar",
    colSanskrit: "Sánscrito", colSay: "Pronunciación", colMeaning: "Significado", colBreath: "Respiración",
    breath: { "Inhale": "Inhala", "Exhale": "Exhala", "Breathe": "Respira", "Exhale, then 5 breaths": "Exhala, luego 5 respiraciones" },
    footer: [
      "La guía de pronunciación usa una ortografía al estilo inglés; las mayúsculas marcan la sílaba tónica. El devanagari muestra el sonido exacto.",
      "Los Saludos al Sol varían según la escuela; aquí tienes dos versiones habituales.",
      "Practica las respiraciones intensas (Kapalabhati, Bhastrika) y las retenciones con un profesor, y evítalas si estás embarazada o tienes problemas cardíacos, de tensión o respiratorios.",
      "Tu progreso y tu idioma se guardan solo en este navegador."
    ]
  },
  ar: {
    eyebrow: "يوغا · سنسكريتية · براناياما", title: "بطاقات تعليمية للسنسكريتية في اليوغا",
    sub1: "جذور الكلمات، والأسماء الكاملة للوضعيات، وتحية الشمس، مع النطق والكتابة الديفاناغارية.",
    sub2: "Adho + Mukha + Svana + Asana = وضعية الكلب المتجه للأسفل.",
    tabs: { roots: "الجذور", poses: "أسماء الوضعيات", sun: "تحية الشمس" },
    lang: "اللغة", dirSan: "من السنسكريتية إلى المعنى", dirEng: "من المعنى إلى السنسكريتية",
    shuffle: "خلط", inOrder: "بالترتيب", hideKnown: "إخفاء ما أعرفه", all: "الكل",
    card: "البطاقة {i} من {n}", known: "{k} من {n} معروفة", knownBadge: "معروفة", hint: "انقر أو اضغط المسافة لقلب البطاقة",
    learning: "ما زلت أتعلم", know: "أعرف هذه", keys: ["قلب", "تنقّل", "معروفة", "أتعلم"],
    doneTitle: "تعرف كل ما هنا", doneText: "لقد علّمت كل بطاقات هذه المجموعة كمعروفة.", doneBtn: "ادرس هذه المجموعة مرة أخرى",
    showList: "عرض الملخص الكامل", hideList: "إخفاء الملخص",
    showSeq: "عرض التسلسل كاملاً", hideSeq: "إخفاء التسلسل", tapStep: "انقر على خطوة للانتقال إلى بطاقتها",
    step: "الخطوة {s} من {n}", start: "البداية",
    foundIn: "يرد في", how: "طريقة الأداء", howMove: "طريقة الحركة", words: "كلمة بكلمة", hook: "طريقة للتذكّر", hooks: "طرق للتذكّر",
    colSanskrit: "السنسكريتية", colSay: "النطق", colMeaning: "المعنى", colBreath: "التنفس",
    breath: { "Inhale": "شهيق", "Exhale": "زفير", "Breathe": "تنفّس", "Exhale, then 5 breaths": "زفير، ثم ٥ أنفاس" },
    footer: [
      "دليل النطق مكتوب بأسلوب الإملاء الإنجليزي، والأحرف الكبيرة تدل على المقطع المشدّد. أما الكتابة الديفاناغارية فتُظهر الصوت الدقيق.",
      "تختلف تحية الشمس من مدرسة إلى أخرى، وهاتان نسختان شائعتان.",
      "مارس تمارين التنفس القوية (كابالابهاتي، بهاستريكا) وحبس النَّفَس مع معلّم، وتجنّبها أثناء الحمل أو مع أمراض القلب أو ضغط الدم أو الجهاز التنفسي.",
      "يُحفظ تقدّمك واختيارك للغة في هذا المتصفح فقط."
    ]
  },
  ne: {
    eyebrow: "योग · संस्कृत · प्राणायाम", title: "योगका लागि संस्कृत फ्ल्यासकार्ड",
    sub1: "मूल शब्द, आसनका पूरा नाम र सूर्य नमस्कार, उच्चारण र देवनागरीसहित।",
    sub2: "Adho + Mukha + Svana + Asana = तल हेर्ने कुकुर आसन।",
    tabs: { roots: "मूल शब्द", poses: "आसनका नाम", sun: "सूर्य नमस्कार" },
    lang: "भाषा", dirSan: "संस्कृत → अर्थ", dirEng: "अर्थ → संस्कृत",
    shuffle: "फेरबदल", inOrder: "क्रमैसँग", hideKnown: "थाहा भएका लुकाउनुहोस्", all: "सबै",
    card: "कार्ड {i} / {n}", known: "{n} मध्ये {k} थाहा छ", knownBadge: "थाहा छ", hint: "पल्टाउन ट्याप गर्नुहोस् वा स्पेस थिच्नुहोस्",
    learning: "अझै सिक्दैछु", know: "मलाई थाहा छ", keys: ["पल्टाउने", "सार्ने", "थाहा छ", "सिक्दै"],
    doneTitle: "यहाँ सबै थाहा भयो", doneText: "तपाईंले यस समूहका सबै कार्ड थाहा भएको भनी चिन्ह लगाउनुभयो।", doneBtn: "यो समूह फेरि पढ्नुहोस्",
    showList: "पूरा सारांश देखाउनुहोस्", hideList: "सारांश लुकाउनुहोस्",
    showSeq: "पूरा क्रम देखाउनुहोस्", hideSeq: "क्रम लुकाउनुहोस्", tapStep: "कार्डमा जान कुनै चरणमा ट्याप गर्नुहोस्",
    step: "चरण {s} / {n}", start: "सुरु",
    foundIn: "यहाँ पाइन्छ", how: "कसरी गर्ने", howMove: "कसरी चल्ने", words: "शब्दशः", hook: "सम्झने उपाय", hooks: "सम्झने उपायहरू",
    colSanskrit: "संस्कृत", colSay: "उच्चारण", colMeaning: "अर्थ", colBreath: "श्वास",
    breath: { "Inhale": "सास लिनुहोस्", "Exhale": "सास छोड्नुहोस्", "Breathe": "सास फेर्नुहोस्", "Exhale, then 5 breaths": "सास छोड्नुहोस्, त्यसपछि ५ पटक सास" },
    footer: [
      "उच्चारण निर्देशन अङ्ग्रेजी शैलीको हिज्जेमा छ; ठूला अक्षरले जोड दिइने अक्षर देखाउँछन्। देवनागरीले ठ्याक्कै आवाज देखाउँछ।",
      "सूर्य नमस्कार विद्यालयअनुसार फरक हुन्छ; यहाँ दुई प्रचलित रूप छन्।",
      "बलियो श्वास अभ्यास (कपालभाति, भस्त्रिका) र सास रोक्ने अभ्यास शिक्षकसँग गर्नुहोस्, र गर्भावस्था वा मुटु, रक्तचाप वा श्वासप्रश्वासको समस्या भए नगर्नुहोस्।",
      "तपाईंको प्रगति र भाषा छनोट यही ब्राउजरमा मात्र सुरक्षित हुन्छ।"
    ]
  }
};

/* Muscles each Sun Salutation pose stretches and strengthens: pose -> lang -> [stretches, strengthens] */
const MUSCLES = {
 "Pranamasana": {
  "en": [
   "",
   "Feet, legs and core: the muscles that hold you upright. Pressing the palms engages the chest and arms."
  ],
  "fr": [
   "",
   "Pieds, jambes et sangle abdominale : les muscles qui vous tiennent droit. Presser les paumes engage les pectoraux et les bras."
  ],
  "de": [
   "",
   "Füße, Beine und Rumpf: die Muskeln, die dich aufrecht halten. Das Zusammendrücken der Handflächen aktiviert Brust und Arme."
  ],
  "es": [
   "",
   "Pies, piernas y core: los músculos que te mantienen erguido. Presionar las palmas activa el pecho y los brazos."
  ],
  "ar": [
   "",
   "القدمان والساقان وعضلات الجذع: العضلات التي تُبقيك منتصباً. ضغط الكفّين يشغّل عضلات الصدر والذراعين."
  ],
  "ne": [
   "",
   "खुट्टा, तिघ्रा र पेट-कम्मरका मांसपेशी: तपाईंलाई सिधा राख्ने मांसपेशी। हत्केला थिच्दा छाती र पाखुराका मांसपेशी सक्रिय हुन्छन्।"
  ]
 },
 "Samasthiti": {
  "en": [
   "",
   "Arches of the feet, legs, glutes and core: the muscles that keep you upright and balanced."
  ],
  "fr": [
   "",
   "Voûte plantaire, jambes, fessiers et sangle abdominale : les muscles de l’équilibre et de la posture droite."
  ],
  "de": [
   "",
   "Fußgewölbe, Beine, Gesäß und Rumpf: die Muskeln für einen aufrechten, ausbalancierten Stand."
  ],
  "es": [
   "",
   "Arco del pie, piernas, glúteos y core: los músculos que te mantienen erguido y en equilibrio."
  ],
  "ar": [
   "",
   "قوس القدم والساقان والأرداف وعضلات الجذع: عضلات الوقوف المستقيم والتوازن."
  ],
  "ne": [
   "",
   "पैतालाको खाल्डो, खुट्टा, नितम्ब र पेट-कम्मरका मांसपेशी: सिधा र सन्तुलित उभिन चाहिने मांसपेशी।"
  ]
 },
 "Hasta Uttanasana": {
  "en": [
   "Abdominals, chest, front of the shoulders, hip flexors and the sides of the back (lats).",
   "Back extensors (the muscles along the spine), shoulders and glutes."
  ],
  "fr": [
   "Abdominaux, pectoraux, avant des épaules, fléchisseurs de la hanche et côtés du dos (grands dorsaux).",
   "Érecteurs du rachis (muscles le long de la colonne), épaules et fessiers."
  ],
  "de": [
   "Bauchmuskeln, Brust, vordere Schultern, Hüftbeuger und Rückenseiten (Latissimus).",
   "Rückenstrecker (Muskeln entlang der Wirbelsäule), Schultern und Gesäß."
  ],
  "es": [
   "Abdominales, pecho, parte delantera de los hombros, flexores de la cadera y costados de la espalda (dorsales).",
   "Erectores de la columna (músculos a lo largo de la columna), hombros y glúteos."
  ],
  "ar": [
   "عضلات البطن والصدر ومقدمة الكتفين والعضلات المثنية للورك وجانبا الظهر (العضلة الظهرية العريضة).",
   "العضلات الناصبة للفقار (على طول العمود الفقري) والكتفان والأرداف."
  ],
  "ne": [
   "पेट, छाती, काँधको अगाडिको भाग, कम्मर खुम्च्याउने मांसपेशी (हिप फ्लेक्सर) र ढाडका छेउ (ल्याट्स)।",
   "मेरुदण्डसँगका मांसपेशी, काँध र नितम्ब।"
  ]
 },
 "Urdhva Hastasana": {
  "en": [
   "Sides of the body and back (lats), shoulders and chest.",
   "Shoulders, upper back and core."
  ],
  "fr": [
   "Côtés du corps et du dos (grands dorsaux), épaules et pectoraux.",
   "Épaules, haut du dos et sangle abdominale."
  ],
  "de": [
   "Körper- und Rückenseiten (Latissimus), Schultern und Brust.",
   "Schultern, oberer Rücken und Rumpf."
  ],
  "es": [
   "Costados del cuerpo y de la espalda (dorsales), hombros y pecho.",
   "Hombros, parte alta de la espalda y core."
  ],
  "ar": [
   "جانبا الجسم والظهر (العضلة الظهرية العريضة) والكتفان والصدر.",
   "الكتفان وأعلى الظهر وعضلات الجذع."
  ],
  "ne": [
   "शरीर र ढाडका छेउ (ल्याट्स), काँध र छाती।",
   "काँध, माथिल्लो ढाड र पेट-कम्मरका मांसपेशी।"
  ]
 },
 "Uttanasana": {
  "en": [
   "Hamstrings, calves and lower back.",
   "Quadriceps (lift the kneecaps) and, gently, the abdominals."
  ],
  "fr": [
   "Ischio-jambiers, mollets et bas du dos.",
   "Quadriceps (en remontant les rotules) et abdominaux, en douceur."
  ],
  "de": [
   "Hintere Oberschenkel (Ischiocrurale), Waden und unterer Rücken.",
   "Quadrizeps (Kniescheiben hochziehen) und sanft die Bauchmuskeln."
  ],
  "es": [
   "Isquiotibiales, gemelos y zona lumbar.",
   "Cuádriceps (subiendo las rótulas) y abdominales, suavemente."
  ],
  "ar": [
   "أوتار الركبة (العضلات الخلفية للفخذ) وعضلات الساق وأسفل الظهر.",
   "العضلة الرباعية (مع شدّ الرضفتين للأعلى) وعضلات البطن برفق."
  ],
  "ne": [
   "तिघ्राको पछाडिका मांसपेशी (ह्यामस्ट्रिङ), पिँडौला र तल्लो ढाड।",
   "तिघ्राको अगाडिका मांसपेशी (घुँडाको चक्की माथि तान्दा) र हल्का रूपमा पेटका मांसपेशी।"
  ]
 },
 "Ashwa Sanchalanasana": {
  "en": [
   "Hip flexors (psoas) and quadriceps of the back leg, the groin, and the chest.",
   "Glutes and quadriceps of the front leg, and the back extensors."
  ],
  "fr": [
   "Fléchisseurs de la hanche (psoas) et quadriceps de la jambe arrière, aine et poitrine.",
   "Fessiers et quadriceps de la jambe avant, et érecteurs du rachis."
  ],
  "de": [
   "Hüftbeuger (Psoas) und Quadrizeps des hinteren Beins, Leiste und Brust.",
   "Gesäß und Quadrizeps des vorderen Beins sowie Rückenstrecker."
  ],
  "es": [
   "Flexores de la cadera (psoas) y cuádriceps de la pierna trasera, ingle y pecho.",
   "Glúteos y cuádriceps de la pierna delantera, y erectores de la columna."
  ],
  "ar": [
   "العضلات المثنية للورك (البسواس) والعضلة الرباعية في الساق الخلفية، والأربية والصدر.",
   "الأرداف والعضلة الرباعية في الساق الأمامية، والعضلات الناصبة للفقار."
  ],
  "ne": [
   "पछाडिको खुट्टाको हिप फ्लेक्सर (सोआस) र तिघ्राको अगाडिका मांसपेशी, काछ र छाती।",
   "अगाडिको खुट्टाको नितम्ब र तिघ्राका मांसपेशी, र मेरुदण्डसँगका मांसपेशी।"
  ]
 },
 "Dandasana": {
  "en": [
   "",
   "Core (abdominals and obliques), shoulders, chest, triceps, quadriceps and glutes."
  ],
  "fr": [
   "",
   "Sangle abdominale (abdominaux et obliques), épaules, pectoraux, triceps, quadriceps et fessiers."
  ],
  "de": [
   "",
   "Rumpf (gerade und schräge Bauchmuskeln), Schultern, Brust, Trizeps, Quadrizeps und Gesäß."
  ],
  "es": [
   "",
   "Core (abdominales y oblicuos), hombros, pecho, tríceps, cuádriceps y glúteos."
  ],
  "ar": [
   "",
   "عضلات الجذع (البطن والعضلات المائلة) والكتفان والصدر والعضلة ثلاثية الرؤوس والعضلة الرباعية والأرداف."
  ],
  "ne": [
   "",
   "पेट-कम्मर (पेट र छेउका मांसपेशी), काँध, छाती, ट्राइसेप्स, तिघ्रा र नितम्ब।"
  ]
 },
 "Ashtanga Namaskara": {
  "en": [
   "Upper back and chest, gently.",
   "Triceps, chest, shoulders and core, which control the lowering."
  ],
  "fr": [
   "Haut du dos et poitrine, en douceur.",
   "Triceps, pectoraux, épaules et sangle abdominale, qui contrôlent la descente."
  ],
  "de": [
   "Sanft oberer Rücken und Brust.",
   "Trizeps, Brust, Schultern und Rumpf, die das Absenken kontrollieren."
  ],
  "es": [
   "Parte alta de la espalda y pecho, suavemente.",
   "Tríceps, pecho, hombros y core, que controlan la bajada."
  ],
  "ar": [
   "أعلى الظهر والصدر برفق.",
   "العضلة ثلاثية الرؤوس والصدر والكتفان وعضلات الجذع، التي تتحكم في النزول."
  ],
  "ne": [
   "माथिल्लो ढाड र छाती, हल्का रूपमा।",
   "ट्राइसेप्स, छाती, काँध र पेट-कम्मर, जसले तल झर्दा नियन्त्रण गर्छन्।"
  ]
 },
 "Bhujangasana": {
  "en": [
   "Abdominals, chest, front of the shoulders and hip flexors.",
   "Back extensors, the muscles between the shoulder blades (rhomboids) and glutes."
  ],
  "fr": [
   "Abdominaux, pectoraux, avant des épaules et fléchisseurs de la hanche.",
   "Érecteurs du rachis, muscles entre les omoplates (rhomboïdes) et fessiers."
  ],
  "de": [
   "Bauchmuskeln, Brust, vordere Schultern und Hüftbeuger.",
   "Rückenstrecker, Muskeln zwischen den Schulterblättern (Rautenmuskeln) und Gesäß."
  ],
  "es": [
   "Abdominales, pecho, parte delantera de los hombros y flexores de la cadera.",
   "Erectores de la columna, músculos entre los omóplatos (romboides) y glúteos."
  ],
  "ar": [
   "عضلات البطن والصدر ومقدمة الكتفين والعضلات المثنية للورك.",
   "العضلات الناصبة للفقار، والعضلات بين لوحي الكتف (المعينية)، والأرداف."
  ],
  "ne": [
   "पेट, छाती, काँधको अगाडिको भाग र हिप फ्लेक्सर।",
   "मेरुदण्डसँगका मांसपेशी, काँधका हड्डीबीचका मांसपेशी (रम्बोइड्स) र नितम्ब।"
  ]
 },
 "Adho Mukha Svanasana": {
  "en": [
   "Hamstrings, calves, Achilles tendons, lats and shoulders.",
   "Shoulders, arms, upper back and quadriceps."
  ],
  "fr": [
   "Ischio-jambiers, mollets, tendons d’Achille, grands dorsaux et épaules.",
   "Épaules, bras, haut du dos et quadriceps."
  ],
  "de": [
   "Hintere Oberschenkel, Waden, Achillessehnen, Latissimus und Schultern.",
   "Schultern, Arme, oberer Rücken und Quadrizeps."
  ],
  "es": [
   "Isquiotibiales, gemelos, tendones de Aquiles, dorsales y hombros.",
   "Hombros, brazos, parte alta de la espalda y cuádriceps."
  ],
  "ar": [
   "أوتار الركبة وعضلات الساق ووترا العرقوب (أخيل) والعضلة الظهرية العريضة والكتفان.",
   "الكتفان والذراعان وأعلى الظهر والعضلة الرباعية."
  ],
  "ne": [
   "ह्यामस्ट्रिङ, पिँडौला, कुर्कुच्चाको नसा (एकिलिस), ल्याट्स र काँध।",
   "काँध, पाखुरा, माथिल्लो ढाड र तिघ्राको अगाडिका मांसपेशी।"
  ]
 },
 "Ardha Uttanasana": {
  "en": [
   "Hamstrings and calves.",
   "Back extensors along the whole spine, and the core."
  ],
  "fr": [
   "Ischio-jambiers et mollets.",
   "Érecteurs du rachis sur toute la colonne, et sangle abdominale."
  ],
  "de": [
   "Hintere Oberschenkel und Waden.",
   "Rückenstrecker entlang der ganzen Wirbelsäule und Rumpf."
  ],
  "es": [
   "Isquiotibiales y gemelos.",
   "Erectores de toda la columna y core."
  ],
  "ar": [
   "أوتار الركبة وعضلات الساق.",
   "العضلات الناصبة للفقار على طول العمود الفقري، وعضلات الجذع."
  ],
  "ne": [
   "ह्यामस्ट्रिङ र पिँडौला।",
   "पूरै मेरुदण्डसँगका मांसपेशी र पेट-कम्मर।"
  ]
 },
 "Chaturanga Dandasana": {
  "en": [
   "",
   "Triceps, chest, front of the shoulders, serratus anterior (side of the ribs), core and quadriceps."
  ],
  "fr": [
   "",
   "Triceps, pectoraux, avant des épaules, dentelé antérieur (côtés des côtes), sangle abdominale et quadriceps."
  ],
  "de": [
   "",
   "Trizeps, Brust, vordere Schultern, vorderer Sägemuskel (seitliche Rippen), Rumpf und Quadrizeps."
  ],
  "es": [
   "",
   "Tríceps, pecho, parte delantera de los hombros, serrato anterior (costado de las costillas), core y cuádriceps."
  ],
  "ar": [
   "",
   "العضلة ثلاثية الرؤوس والصدر ومقدمة الكتفين والعضلة المنشارية الأمامية (جانب الأضلاع) وعضلات الجذع والعضلة الرباعية."
  ],
  "ne": [
   "",
   "ट्राइसेप्स, छाती, काँधको अगाडिको भाग, करङछेउको मांसपेशी (सेराटस), पेट-कम्मर र तिघ्रा।"
  ]
 },
 "Urdhva Mukha Svanasana": {
  "en": [
   "Abdominals, chest, front of the shoulders, hip flexors and the tops of the feet.",
   "Triceps, shoulders, back extensors, glutes and quadriceps."
  ],
  "fr": [
   "Abdominaux, pectoraux, avant des épaules, fléchisseurs de la hanche et dessus des pieds.",
   "Triceps, épaules, érecteurs du rachis, fessiers et quadriceps."
  ],
  "de": [
   "Bauchmuskeln, Brust, vordere Schultern, Hüftbeuger und Fußrücken.",
   "Trizeps, Schultern, Rückenstrecker, Gesäß und Quadrizeps."
  ],
  "es": [
   "Abdominales, pecho, parte delantera de los hombros, flexores de la cadera y empeines.",
   "Tríceps, hombros, erectores de la columna, glúteos y cuádriceps."
  ],
  "ar": [
   "عضلات البطن والصدر ومقدمة الكتفين والعضلات المثنية للورك وظهر القدمين.",
   "العضلة ثلاثية الرؤوس والكتفان والعضلات الناصبة للفقار والأرداف والعضلة الرباعية."
  ],
  "ne": [
   "पेट, छाती, काँधको अगाडिको भाग, हिप फ्लेक्सर र खुट्टाको माथिल्लो भाग।",
   "ट्राइसेप्स, काँध, मेरुदण्डसँगका मांसपेशी, नितम्ब र तिघ्रा।"
  ]
 }
};
const MUSCLE_ALIAS = {"Padahastasana": "Uttanasana", "Parvatasana": "Adho Mukha Svanasana", "Tadasana": "Samasthiti"};
const MUSCLE_UI = {"en": {"muscles": "Muscles worked", "stretches": "Stretches", "strengthens": "Strengthens", "end": "Finish (not counted)"}, "fr": {"muscles": "Muscles sollicités", "stretches": "Étire", "strengthens": "Renforce", "end": "Fin (non comptée)"}, "de": {"muscles": "Beanspruchte Muskeln", "stretches": "Dehnt", "strengthens": "Kräftigt", "end": "Ende (nicht gezählt)"}, "es": {"muscles": "Músculos trabajados", "stretches": "Estira", "strengthens": "Fortalece", "end": "Final (no se cuenta)"}, "ar": {"muscles": "العضلات المستهدفة", "stretches": "يمدّد", "strengthens": "يقوّي", "end": "النهاية (لا تُعدّ)"}, "ne": {"muscles": "काम गर्ने मांसपेशी", "stretches": "तन्काउँछ", "strengthens": "बलियो बनाउँछ", "end": "अन्त्य (गनिँदैन)"}};
/* Traditional Ashtanga vinyasa counts for Sun Salutation A */
const ASHTANGA_COUNT = {"1": "Ekam", "2": "Dve", "3": "Trini", "4": "Catvari", "5": "Pañca", "6": "Ṣaṭ", "7": "Sapta", "8": "Aṣṭau", "9": "Nava"};

/* The 12 traditional Surya Namaskar mantras, one per Classical step: [roman, Devanagari, meanings en/fr/de/es/ar/ne] */
const SUN_MANTRAS = [["Om Mitraya Namaha", "ॐ मित्राय नमः", ["Salutations to the friend of all", "Salut à l’ami de tous", "Gruß dem Freund aller", "Saludos al amigo de todos", "التحية لصديق الجميع", "सबैका मित्रलाई नमस्कार"]], ["Om Ravaye Namaha", "ॐ रवये नमः", ["Salutations to the shining one", "Salut au rayonnant", "Gruß dem Strahlenden", "Saludos al resplandeciente", "التحية للمُشرِق", "चम्किलोलाई नमस्कार"]], ["Om Suryaya Namaha", "ॐ सूर्याय नमः", ["Salutations to the one who stirs all to action", "Salut à celui qui éveille l’activité", "Gruß dem, der zum Handeln erweckt", "Saludos al que despierta la actividad", "التحية لمن يوقظ النشاط", "कर्ममा प्रेरित गर्नेलाई नमस्कार"]], ["Om Bhanave Namaha", "ॐ भानवे नमः", ["Salutations to the one who illumines", "Salut à celui qui illumine", "Gruß dem Leuchtenden", "Saludos al que ilumina", "التحية لمن يُنير", "उज्यालो दिनेलाई नमस्कार"]], ["Om Khagaya Namaha", "ॐ खगाय नमः", ["Salutations to the one who moves through the sky", "Salut à celui qui parcourt le ciel", "Gruß dem, der durch den Himmel zieht", "Saludos al que recorre el cielo", "التحية لمن يجوب السماء", "आकाशमा विचरण गर्नेलाई नमस्कार"]], ["Om Pushne Namaha", "ॐ पूष्णे नमः", ["Salutations to the giver of strength", "Salut à celui qui donne la force", "Gruß dem Spender der Kraft", "Saludos al que da fuerza", "التحية لواهب القوة", "शक्ति दिनेलाई नमस्कार"]], ["Om Hiranyagarbhaya Namaha", "ॐ हिरण्यगर्भाय नमः", ["Salutations to the golden cosmic self", "Salut à la matrice d’or", "Gruß dem goldenen Keim", "Saludos al germen dorado", "التحية للرحم الذهبي", "सुनौलो गर्भलाई नमस्कार"]], ["Om Marichaye Namaha", "ॐ मरीचये नमः", ["Salutations to the lord of the dawn", "Salut au seigneur de l’aube", "Gruß dem Herrn der Morgenröte", "Saludos al señor del alba", "التحية لسيّد الفجر", "बिहानीका स्वामीलाई नमस्कार"]], ["Om Adityaya Namaha", "ॐ आदित्याय नमः", ["Salutations to the son of Aditi", "Salut au fils d’Aditi", "Gruß dem Sohn der Aditi", "Saludos al hijo de Aditi", "التحية لابن أديتي", "अदितिका पुत्रलाई नमस्कार"]], ["Om Savitre Namaha", "ॐ सवित्रे नमः", ["Salutations to the giver of life", "Salut à celui qui donne la vie", "Gruß dem Lebensspender", "Saludos al que da la vida", "التحية لواهب الحياة", "जीवन दिनेलाई नमस्कार"]], ["Om Arkaya Namaha", "ॐ अर्काय नमः", ["Salutations to the one worthy of praise", "Salut à celui qui est digne de louange", "Gruß dem Preiswürdigen", "Saludos al digno de alabanza", "التحية لمن يستحق الثناء", "प्रशंसायोग्यलाई नमस्कार"]], ["Om Bhaskaraya Namaha", "ॐ भास्कराय नमः", ["Salutations to the giver of light", "Salut à celui qui donne la lumière", "Gruß dem Lichtbringer", "Saludos al que da la luz", "التحية لواهب النور", "प्रकाश दिनेलाई नमस्कार"]]];
const COUNT_DEV = {"1": "एकम्", "2": "द्वे", "3": "त्रीणि", "4": "चत्वारि", "5": "पञ्च", "6": "षट्", "7": "सप्त", "8": "अष्टौ", "9": "नव"};
const CHANT_UI = {"en": {"mantra": "Chant", "count": "Count (chanted)"}, "fr": {"mantra": "Mantra chanté", "count": "Compte (chanté)"}, "de": {"mantra": "Mantra", "count": "Zählung (gesungen)"}, "es": {"mantra": "Canto", "count": "Cuenta (cantada)"}, "ar": {"mantra": "الترتيل", "count": "العدّ (يُرتَّل)"}, "ne": {"mantra": "मन्त्र", "count": "गन्ती (उच्चारण)"}};

/* Stick-figure drawings (side view) and which poses use them */
const FIGURES = {"stand": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"60,19 60,44\"/><polyline points=\"60,44 60,58 60,72 65,72\"/><polyline points=\"60,24 63,35 63,46\"/><circle cx=\"60\" cy=\"13\" r=\"5.5\" class=\"fg-head\"/></svg>", "prayer": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"60,19 60,44\"/><polyline points=\"60,44 60,58 60,72 65,72\"/><polyline points=\"60,25 66,35 69,27\"/><circle cx=\"60\" cy=\"13\" r=\"5.5\" class=\"fg-head\"/></svg>", "arms_back": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"60,44 59,32 57,21\"/><polyline points=\"58,24 51,12 44,3\"/><polyline points=\"60,44 61,58 61,72 66,72\"/><circle cx=\"55\" cy=\"14\" r=\"5.5\" class=\"fg-head\"/></svg>", "arms_up": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"60,20 60,44\"/><polyline points=\"61,24 64,13 65,2\"/><polyline points=\"60,44 60,58 60,72 65,72\"/><circle cx=\"60\" cy=\"14\" r=\"5.5\" class=\"fg-head\"/></svg>", "fold": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"57,36 59,54 60,72 65,72\"/><polyline points=\"57,36 66,42 71,55\"/><polyline points=\"70,53 72,72\"/><circle cx=\"72\" cy=\"62\" r=\"5.5\" class=\"fg-head\"/></svg>", "half_lift": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"58,40 59,56 60,72 65,72\"/><polyline points=\"58,40 81,39\"/><polyline points=\"79,41 68,58\"/><circle cx=\"87\" cy=\"38\" r=\"5.5\" class=\"fg-head\"/></svg>", "lunge": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"58,52 76,54 77,72 82,72\"/><polyline points=\"58,52 38,70 24,71\"/><polyline points=\"58,52 61,39 63,28\"/><polyline points=\"62,31 70,50 74,72\"/><circle cx=\"64\" cy=\"21\" r=\"5.5\" class=\"fg-head\"/></svg>", "plank": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"20,72 55,58 83,46\"/><polyline points=\"82,47 82,72\"/><circle cx=\"89\" cy=\"41\" r=\"5.5\" class=\"fg-head\"/></svg>", "eight": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"22,70 40,72\"/><polyline points=\"40,72 52,58\"/><polyline points=\"52,58 76,69\"/><polyline points=\"74,69 66,60 76,72\"/><circle cx=\"85\" cy=\"67\" r=\"5.5\" class=\"fg-head\"/></svg>", "cobra": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"18,72 55,70\"/><polyline points=\"55,70 68,63 76,48\"/><polyline points=\"75,50 70,61 75,72\"/><circle cx=\"80\" cy=\"40\" r=\"5.5\" class=\"fg-head\"/></svg>", "down_dog": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"24,72 30,72 58,30\"/><polyline points=\"58,30 78,54 88,72\"/><circle cx=\"81\" cy=\"63\" r=\"5.5\" class=\"fg-head\"/></svg>", "chaturanga": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"20,72 54,63 81,56\"/><polyline points=\"80,72 74,63 81,56\"/><circle cx=\"88\" cy=\"52\" r=\"5.5\" class=\"fg-head\"/></svg>", "up_dog": "<svg class=\"figure\" viewBox=\"0 0 120 80\" aria-hidden=\"true\"><line x1=\"8\" y1=\"73.5\" x2=\"112\" y2=\"73.5\" class=\"fg-ground\"/><polyline points=\"18,72 55,63\"/><polyline points=\"55,63 70,53 78,40\"/><polyline points=\"77,43 77,72\"/><circle cx=\"81\" cy=\"33\" r=\"5.5\" class=\"fg-head\"/></svg>"};
const FIG_FOR = {"sun": {"Pranamasana": "prayer", "Hasta Uttanasana": "arms_back", "Padahastasana": "fold", "Ashwa Sanchalanasana": "lunge", "Dandasana": "plank", "Ashtanga Namaskara": "eight", "Bhujangasana": "cobra", "Parvatasana": "down_dog", "Tadasana": "stand", "Samasthiti": "stand", "Urdhva Hastasana": "arms_up", "Uttanasana": "fold", "Ardha Uttanasana": "half_lift", "Chaturanga Dandasana": "chaturanga", "Urdhva Mukha Svanasana": "up_dog", "Adho Mukha Svanasana": "down_dog"}, "poses": {"Tadasana": "stand", "Uttanasana": "fold", "Ardha Uttanasana": "half_lift", "Chaturanga Dandasana": "chaturanga", "Urdhva Mukha Svanasana": "up_dog", "Adho Mukha Svanasana": "down_dog", "Bhujangasana": "cobra"}};
/* Other names the same pose goes by in different schools */
const ALT_NAMES = {"Hasta Uttanasana": ["Hasta Utthanasana", "Ardha Chakrasana"], "Padahastasana": ["Hasta Padasana", "Uttanasana"], "Uttanasana": ["Padahastasana"], "Urdhva Hastasana": ["Urdhva Vrksasana"], "Ashwa Sanchalanasana": ["Anjaneyasana"], "Dandasana": ["Phalakasana", "Kumbhakasana"], "Parvatasana": ["Adho Mukha Svanasana"], "Adho Mukha Svanasana": ["Parvatasana"], "Tadasana": ["Samasthiti"], "Samasthiti": ["Tadasana"], "Pranamasana": ["Namaskarasana"], "Chaturanga Dandasana": ["Chaturanga"]};
const ALSO_UI = {"en": "Also called", "fr": "Aussi appelé", "de": "Auch genannt", "es": "También llamado", "ar": "يُسمّى أيضاً", "ne": "अर्को नाम"};

/* Cheat sheet text in every language */
const SHEET_UI = {
 "en": {
  "tab": "Cheat sheet",
  "lead": "Learn the roots and you can decode almost any pose or breath name.",
  "tipsTitle": "Pronunciation tips",
  "tips": [
   "Capital letters mark the stressed syllable.",
   "th, dh, bh, kh are a t, d, b or k with a puff of breath, never the English “th”: utthita is oo-TEE-tah.",
   "The s in sirsa, salamba and sava is closer to “sh”, and asana is AH-sah-nah, not a-SAH-nah."
  ],
  "decode": "Try decoding",
  "decodeName": "Revolved Half Moon",
  "print": "Print or save as PDF"
 },
 "fr": {
  "tab": "Aide-mémoire",
  "lead": "Apprenez les racines et vous pourrez décoder presque tous les noms de postures et de respirations.",
  "tipsTitle": "Conseils de prononciation",
  "tips": [
   "Les majuscules indiquent la syllabe accentuée (orthographe à l’anglaise).",
   "th, dh, bh, kh sont un t, d, b ou k suivi d’un souffle, jamais le « th » anglais : utthita se dit oo-TEE-tah.",
   "Le s de sirsa, salamba et sava se rapproche de « ch », et asana se dit AH-sah-nah, pas a-SAH-nah."
  ],
  "decode": "Essayez de décoder",
  "decodeName": "Demi-lune en torsion",
  "print": "Imprimer ou enregistrer en PDF"
 },
 "de": {
  "tab": "Spickzettel",
  "lead": "Wer die Wurzeln kennt, kann fast jeden Haltungs- und Atemnamen entschlüsseln.",
  "tipsTitle": "Aussprachetipps",
  "tips": [
   "Großbuchstaben zeigen die betonte Silbe (englische Schreibweise).",
   "th, dh, bh, kh sind t, d, b oder k mit einem Hauch, nie das englische „th“: utthita klingt wie oo-TEE-tah.",
   "Das s in sirsa, salamba und sava klingt eher wie „sch“, und asana spricht man AH-sah-nah, nicht a-SAH-nah."
  ],
  "decode": "Zum Entschlüsseln",
  "decodeName": "Gedrehter Halbmond",
  "print": "Drucken oder als PDF speichern"
 },
 "es": {
  "tab": "Chuleta",
  "lead": "Aprende las raíces y podrás descifrar casi cualquier nombre de postura o respiración.",
  "tipsTitle": "Consejos de pronunciación",
  "tips": [
   "Las mayúsculas marcan la sílaba tónica (ortografía al estilo inglés).",
   "th, dh, bh, kh son una t, d, b o k con un soplo de aire, nunca la «th» inglesa: utthita se dice oo-TEE-tah.",
   "La s de sirsa, salamba y sava se acerca a «sh», y asana se dice AH-sah-nah, no a-SAH-nah."
  ],
  "decode": "Prueba a descifrar",
  "decodeName": "Media luna en torsión",
  "print": "Imprimir o guardar como PDF"
 },
 "ar": {
  "tab": "الملخص",
  "lead": "تعلّم الجذور وستتمكّن من فكّ معنى أي اسم لوضعية أو تمرين تنفس تقريباً.",
  "tipsTitle": "نصائح للنطق",
  "tips": [
   "الأحرف الكبيرة تدل على المقطع المشدّد (بأسلوب الإملاء الإنجليزي).",
   "th وdh وbh وkh هي t وd وb وk مع نفخة هواء، وليست صوت «ث»: تُنطق utthita «أو-تي-تا».",
   "حرف s في sirsa وsalamba وsava أقرب إلى «ش»، وتُنطق asana «آ-سا-نا» بالتشديد على المقطع الأول."
  ],
  "decode": "جرّب فكّ الاسم",
  "decodeName": "وضعية نصف القمر الملتفّ",
  "print": "طباعة أو حفظ بصيغة PDF"
 },
 "ne": {
  "tab": "सारांश",
  "lead": "मूल शब्द सिक्नुहोस्, अनि लगभग हरेक आसन वा श्वास अभ्यासको नाम बुझ्न सक्नुहुन्छ।",
  "tipsTitle": "उच्चारणका सुझाव",
  "tips": [
   "ठूला अक्षरले जोड दिइने अक्षर देखाउँछन् (अङ्ग्रेजी शैलीको हिज्जे)।",
   "th, dh, bh, kh भनेका थ, ध, भ, ख हुन्, अङ्ग्रेजीको “th” होइन: utthita = उत्थित।",
   "sirsa, salamba र sava को s ‘श’ जस्तो सुनिन्छ; asana को उच्चारण ‘आसन’ हो।"
  ],
  "decode": "अर्थ खोल्ने अभ्यास",
  "decodeName": "घुमाइएको अर्ध चन्द्र आसन",
  "print": "प्रिन्ट वा PDF मा सेभ गर्नुहोस्"
 }
};

/* Category names: English -> [fr, de, es, ar, ne] */
const CAT_TR = {
  "Directions": ["Directions", "Richtungen", "Direcciones", "الاتجاهات", "दिशा"],
  "Body parts": ["Parties du corps", "Körperteile", "Partes del cuerpo", "أجزاء الجسم", "शरीरका अङ्ग"],
  "Numbers & shapes": ["Nombres et formes", "Zahlen und Formen", "Números y formas", "الأعداد والأشكال", "सङ्ख्या र आकार"],
  "Animals": ["Animaux", "Tiere", "Animales", "الحيوانات", "जनावर"],
  "Objects & nature": ["Objets et nature", "Gegenstände und Natur", "Objetos y naturaleza", "الأشياء والطبيعة", "वस्तु र प्रकृति"],
  "People & myth": ["Personnages et mythes", "Figuren und Mythen", "Personajes y mitos", "الشخصيات والأساطير", "पात्र र पौराणिक कथा"],
  "Qualities & actions": ["Qualités et actions", "Eigenschaften und Handlungen", "Cualidades y acciones", "الصفات والأفعال", "गुण र क्रिया"],
  "Pranayama terms": ["Termes de pranayama", "Pranayama-Begriffe", "Términos de pranayama", "مصطلحات البراناياما", "प्राणायामका शब्द"],
  "Breathing practices": ["Techniques de respiration", "Atemübungen", "Técnicas de respiración", "تمارين التنفس", "श्वास अभ्यास"],
  "Standing": ["Debout", "Im Stehen", "De pie", "وقوفاً", "उभिएर"],
  "Seated": ["Assis", "Im Sitzen", "Sentado", "جلوساً", "बसेर"],
  "Backbends": ["Flexions arrière", "Rückbeugen", "Extensiones hacia atrás", "الانحناءات الخلفية", "पछाडि झुक्ने"],
  "Inversions & arm balances": ["Inversions et équilibres sur les bras", "Umkehrhaltungen und Armbalancen", "Inversiones y equilibrios de brazos", "الوضعيات المقلوبة والتوازن على الذراعين", "उल्टो र हातमा सन्तुलन"],
  "Reclining & restorative": ["Allongé et restauratif", "Liegend und regenerativ", "Reclinadas y restaurativas", "الاستلقاء والاسترخاء", "पल्टिएर र विश्रामदायी"],
  "Classical (12 steps)": ["Classique (12 étapes)", "Klassisch (12 Schritte)", "Clásico (12 pasos)", "الكلاسيكي (١٢ خطوة)", "परम्परागत (१२ चरण)"],
  "Sun Salutation A (Ashtanga)": ["Salutation au soleil A (Ashtanga)", "Sonnengruß A (Ashtanga)", "Saludo al Sol A (Ashtanga)", "تحية الشمس A (أشتانغا)", "सूर्य नमस्कार A (अष्टाङ्ग)"]
};
const L_INDEX = { fr: 0, de: 1, es: 2, ar: 3, ne: 4 };
const catName = (c, l) => l === "en" ? c : (CAT_TR[c] ? CAT_TR[c][L_INDEX[l]] : c);

/* Words used in breakdowns that are not root cards: word -> [en, fr, de, es, ar, ne] */
const EXTRA_WORDS = {
  "ut": ["intense", "intense", "intensiv", "intenso", "شديد", "तीव्र"],
  "tan": ["stretch", "étirer", "dehnen", "estirar", "تمدّد", "तन्काउनु"],
  "pranama": ["bowing, salutation", "salutation", "Verbeugung, Gruß", "reverencia, saludo", "انحناء، تحية", "प्रणाम, अभिवादन"],
  "ashva": ["horse", "cheval", "Pferd", "caballo", "حصان", "घोडा"],
  "sanchalana": ["riding, movement", "chevauchée, mouvement", "Reiten, Bewegung", "montar, movimiento", "ركوب، حركة", "सवारी, चाल"],
  "ashta": ["eight", "huit", "acht", "ocho", "ثمانية", "आठ"],
  "namaskara": ["salute", "salut", "Gruß", "saludo", "تحية", "नमस्कार"],
  "parvata": ["mountain", "montagne", "Berg", "montaña", "جبل", "पर्वत"],
  "sthiti": ["standing still", "position stable", "Stillstehen", "quietud", "الثبات", "स्थिर रहनु"]
};

/* Root "found in" lists without English, used for every other language */
const FOUND_NEUTRAL = {
  "asana": "Tadasana, Balasana, Savasana…",
  "pranayama": "prana + ayama",
  "puraka": "Puraka → Kumbhaka → Rechaka",
  "rechaka": "Puraka → Kumbhaka → Rechaka",
  "kumbhaka": "Antara Kumbhaka, Bahya Kumbhaka",
  "antara": "Antara Kumbhaka",
  "bahya": "Bahya Kumbhaka"
};

/* How to do each breathing practice: root -> [fr, de, es, ar, ne] */
const BREATH_HOW = {
  "Ujjayi": [
    "Inspirez et expirez par le nez en resserrant légèrement le fond de la gorge, avec un doux bruit d’océan. Ralentit et stabilise le souffle ; utilisé tout au long d’une pratique vinyasa.",
    "Durch die Nase ein- und ausatmen und dabei den hinteren Rachen leicht verengen, sodass ein sanftes Meeresrauschen entsteht. Verlangsamt und beruhigt den Atem; wird im ganzen Vinyasa-Fluss genutzt.",
    "Inhala y exhala por la nariz estrechando ligeramente el fondo de la garganta, con un suave sonido de océano. Ralentiza y estabiliza la respiración; se usa durante toda la práctica de vinyasa.",
    "تنفّس شهيقاً وزفيراً من الأنف مع تضييق خفيف في مؤخرة الحلق، فيصدر صوت هادئ يشبه صوت المحيط. يبطئ النَّفَس ويثبّته، ويُستخدم طوال ممارسة الفينياسا.",
    "पछाडिको घाँटी अलिकति साँघुरो पारेर नाकबाट सास लिनुहोस् र छोड्नुहोस्, जसले समुद्रजस्तो मधुरो आवाज निकाल्छ। यसले श्वासलाई ढिलो र स्थिर बनाउँछ; विन्यास अभ्यासभरि प्रयोग गरिन्छ।"],
  "Nadi Shodhana": [
    "Respiration en narines alternées. Bouchez la narine droite et inspirez par la gauche ; bouchez la gauche et expirez par la droite ; inspirez par la droite ; changez et expirez par la gauche. Cela fait un cycle. Calme et équilibre.",
    "Wechselatmung. Rechtes Nasenloch schließen und links einatmen; links schließen und rechts ausatmen; rechts einatmen; wechseln und links ausatmen. Das ist eine Runde. Beruhigend und ausgleichend.",
    "Respiración alterna. Tapa la fosa nasal derecha e inhala por la izquierda; tapa la izquierda y exhala por la derecha; inhala por la derecha; cambia y exhala por la izquierda. Eso es una ronda. Calma y equilibra.",
    "التنفس بالتناوب بين فتحتي الأنف. أغلق فتحة الأنف اليمنى واستنشق من اليسرى، ثم أغلق اليسرى وازفر من اليمنى، ثم استنشق من اليمنى، وبدّل وازفر من اليسرى. هذه دورة واحدة. مهدّئ ومُوازِن.",
    "पालैपालो नासिकाबाट श्वास। दायाँ नासिका बन्द गरी देब्रेबाट सास लिनुहोस्; देब्रे बन्द गरी दायाँबाट छोड्नुहोस्; दायाँबाट सास लिनुहोस्; फेरि बदलेर देब्रेबाट छोड्नुहोस्। यो एक चक्र हो। शान्त र सन्तुलित बनाउँछ।"],
  "Anuloma Viloma": [
    "Autre nom de la respiration en narines alternées, souvent enseignée sans rétention du souffle.",
    "Ein anderer Name für die Wechselatmung, oft ohne Atemanhalten gelehrt.",
    "Otro nombre de la respiración alterna, que a menudo se enseña sin retener el aliento.",
    "اسم آخر للتنفس بالتناوب بين فتحتي الأنف، ويُعلَّم غالباً من دون حبس النَّفَس.",
    "पालैपालो नासिका श्वासकै अर्को नाम, प्रायः सास नरोकी सिकाइन्छ।"],
  "Kapalabhati": [
    "Expirations courtes et vives par le nez, en rentrant le ventre d’un coup sec ; l’inspiration se fait toute seule. Énergisant et réchauffant.",
    "Kurze, kräftige Ausatmungen durch die Nase, indem der Bauch ruckartig nach innen gezogen wird; die Einatmung geschieht von selbst. Belebend und wärmend.",
    "Exhalaciones cortas y enérgicas por la nariz, metiendo el abdomen de golpe; la inhalación ocurre sola. Energizante y calorífica.",
    "زفرات قصيرة وحادة من الأنف بشدّ البطن إلى الداخل بسرعة، ويحدث الشهيق تلقائياً. منشّط ومُدفئ.",
    "पेटलाई झट्का दिँदै भित्र तानेर नाकबाट छोटो र बलियो सास छोड्नुहोस्; सास लिने काम आफैँ हुन्छ। स्फूर्ति र तातोपन दिन्छ।"],
  "Bhastrika": [
    "Inspirations et expirations fortes et égales par le nez, comme le soufflet d’un forgeron. Très énergisant.",
    "Kräftige, gleichmäßige Ein- und Ausatmungen durch die Nase, wie der Blasebalg eines Schmieds. Sehr belebend.",
    "Inhalaciones y exhalaciones fuertes e iguales por la nariz, como el fuelle de un herrero. Muy energizante.",
    "شهيق وزفير قويّان ومتساويان من الأنف، مثل منفاخ الحدّاد. منشّط جداً.",
    "लोहारको भाथीजस्तै नाकबाट बलियो र बराबर सास लिनुहोस् र छोड्नुहोस्। धेरै स्फूर्तिदायी।"],
  "Bhramari": [
    "Inspirez par le nez, puis bourdonnez comme une abeille sur une longue expiration lente, lèvres fermées, souvent en bouchant doucement les oreilles. Apaisant ; le bourdonnement fait vibrer la gorge, où passe le nerf vague.",
    "Durch die Nase einatmen, dann bei langer, langsamer Ausatmung mit geschlossenen Lippen wie eine Biene summen, oft mit sanft verschlossenen Ohren. Beruhigend; das Summen lässt den Hals vibrieren, wo der Vagusnerv verläuft.",
    "Inhala por la nariz y zumba como una abeja durante una exhalación larga y lenta con los labios cerrados, a menudo tapando suavemente los oídos. Calmante; el zumbido hace vibrar la garganta, por donde pasa el nervio vago.",
    "استنشق من الأنف، ثم دندن كالنحلة مع زفير طويل وبطيء والشفتان مغلقتان، وغالباً مع تغطية الأذنين برفق. مهدّئ؛ فالدندنة تهزّ الحلق حيث يمر العصب المبهم.",
    "नाकबाट सास लिनुहोस्, त्यसपछि ओठ बन्द गरी लामो र ढिलो सास छोड्दै मौरीजस्तै गुनगुनाउनुहोस्, प्रायः कान बिस्तारै छोपेर। शान्त पार्छ; गुनगुनाहटले घाँटीमा कम्पन ल्याउँछ, जहाँबाट भेगस नसा जान्छ।"],
  "Sitali": [
    "Roulez la langue en tube, inspirez lentement à travers, puis fermez la bouche et expirez par le nez. Rafraîchissant et apaisant.",
    "Die Zunge zu einem Röhrchen rollen, langsam hindurch einatmen, dann den Mund schließen und durch die Nase ausatmen. Kühlend und beruhigend.",
    "Enrolla la lengua en forma de tubo, inhala despacio a través de ella, luego cierra la boca y exhala por la nariz. Refrescante y calmante.",
    "لُفّ اللسان على شكل أنبوب واستنشق ببطء من خلاله، ثم أغلق فمك وازفر من الأنف. مبرّد ومهدّئ.",
    "जिब्रोलाई नलीजस्तो बनाएर त्यसबाट बिस्तारै सास लिनुहोस्, त्यसपछि मुख बन्द गरी नाकबाट सास छोड्नुहोस्। शीतल र शान्त पार्छ।"],
  "Sitkari": [
    "Dents légèrement serrées, lèvres entrouvertes ; inspirez entre les dents avec un léger sifflement, puis expirez par le nez. La respiration rafraîchissante pour ceux qui ne peuvent pas rouler la langue.",
    "Zähne leicht aufeinander, Lippen geöffnet; mit leisem Zischen durch die Zähne einatmen, dann durch die Nase ausatmen. Die kühlende Atmung für alle, die die Zunge nicht rollen können.",
    "Dientes ligeramente juntos y labios separados; inhala entre los dientes con un suave siseo y exhala por la nariz. La respiración refrescante para quien no puede enrollar la lengua.",
    "أطبق أسنانك برفق وافتح شفتيك، واستنشق من بين الأسنان مع صوت هسهسة خفيف، ثم ازفر من الأنف. هو التنفس المبرّد لمن لا يستطيع لفّ لسانه.",
    "दाँत हल्का जोडेर ओठ खोल्नुहोस्; दाँतबीचबाट हल्का सी-सी आवाजसहित सास लिनुहोस्, त्यसपछि नाकबाट छोड्नुहोस्। जिब्रो बटार्न नसक्नेहरूका लागि शीतल श्वास।"],
  "Dirgha Pranayama": [
    "Respiration en trois parties. Inspirez dans le ventre, puis les côtes, puis le haut de la poitrine ; expirez dans l’ordre inverse. Apprend à utiliser pleinement le diaphragme ; une bonne première pratique.",
    "Dreistufige Atmung. In den Bauch, dann in die Rippen, dann in die obere Brust einatmen; in umgekehrter Reihenfolge ausatmen. Lehrt die volle Nutzung des Zwerchfells; eine gute erste Übung.",
    "Respiración en tres partes. Inhala hacia el abdomen, luego las costillas y luego la parte alta del pecho; exhala en orden inverso. Enseña a usar todo el diafragma; una buena primera práctica.",
    "التنفس ثلاثي الأجزاء. استنشق إلى البطن ثم الأضلاع ثم أعلى الصدر، وازفر بالترتيب المعاكس. يعلّم الاستخدام الكامل للحجاب الحاجز، وهو تمرين أول جيد.",
    "तीन भागको श्वास। पहिले पेट, त्यसपछि करङ, अनि छातीको माथिल्लो भागसम्म सास भर्नुहोस्; उल्टो क्रममा छोड्नुहोस्। डायाफ्रामको पूर्ण प्रयोग सिकाउँछ; सुरुका लागि राम्रो अभ्यास।"],
  "Surya Bhedana": [
    "Inspirez par la narine droite, expirez par la gauche, et recommencez. Traditionnellement réchauffant et énergisant.",
    "Durch das rechte Nasenloch einatmen, durch das linke ausatmen, und wiederholen. Traditionell wärmend und belebend.",
    "Inhala por la fosa nasal derecha, exhala por la izquierda y repite. Tradicionalmente da calor y energía.",
    "استنشق من فتحة الأنف اليمنى وازفر من اليسرى، وكرّر. يُعدّ تقليدياً مُدفئاً ومنشّطاً.",
    "दायाँ नासिकाबाट सास लिनुहोस्, देब्रेबाट छोड्नुहोस्, र दोहोर्याउनुहोस्। परम्परागत रूपमा तातोपन र स्फूर्ति दिन्छ।"],
  "Chandra Bhedana": [
    "Inspirez par la narine gauche, expirez par la droite, et recommencez. Traditionnellement rafraîchissant et apaisant.",
    "Durch das linke Nasenloch einatmen, durch das rechte ausatmen, und wiederholen. Traditionell kühlend und beruhigend.",
    "Inhala por la fosa nasal izquierda, exhala por la derecha y repite. Tradicionalmente refresca y calma.",
    "استنشق من فتحة الأنف اليسرى وازفر من اليمنى، وكرّر. يُعدّ تقليدياً مبرّداً ومهدّئاً.",
    "देब्रे नासिकाबाट सास लिनुहोस्, दायाँबाट छोड्नुहोस्, र दोहोर्याउनुहोस्। परम्परागत रूपमा शीतल र शान्त पार्छ।"],
  "Sama Vritti": [
    "Inspirez et expirez sur le même compte, par exemple 4 et 4. En ajoutant des pauses égales après chacune, on obtient la « respiration carrée ». Stabilise et concentre.",
    "Gleich lang ein- und ausatmen, zum Beispiel 4 ein und 4 aus. Mit gleich langen Pausen danach entsteht die „Box-Atmung“. Stabilisierend und fokussierend.",
    "Inhala y exhala contando lo mismo, por ejemplo 4 y 4. Si añades pausas iguales después de cada una, obtienes la «respiración cuadrada». Estabiliza y concentra.",
    "اجعل الشهيق والزفير بالعدد نفسه، مثلاً ٤ و٤. وإذا أضفت توقفاً متساوياً بعد كل منهما صار «التنفس المربّع». يثبّت ويركّز.",
    "सास लिने र छोड्ने समय बराबर राख्नुहोस्, जस्तै ४ गन्दै लिने र ४ गन्दै छोड्ने। प्रत्येकपछि बराबर रोकाइ थपे “बक्स श्वास” बन्छ। स्थिर र एकाग्र बनाउँछ।"],
  "Visama Vritti": [
    "Inspirez et expirez sur des comptes différents, le plus souvent avec une expiration plus longue (par exemple 4 à l’inspiration, 6 à 8 à l’expiration) pour amener le corps vers le repos.",
    "Unterschiedlich lang ein- und ausatmen, meist mit längerer Ausatmung (zum Beispiel 4 ein, 6 bis 8 aus), um den Körper in Ruhe zu bringen.",
    "Inhala y exhala con cuentas distintas, casi siempre con una exhalación más larga (por ejemplo 4 al inhalar, 6 a 8 al exhalar) para llevar el cuerpo al descanso.",
    "اجعل الشهيق والزفير بأعداد مختلفة، وغالباً بزفير أطول (مثلاً ٤ للشهيق و٦ إلى ٨ للزفير) لنقل الجسم نحو الراحة.",
    "सास लिने र छोड्ने समय फरक राख्नुहोस्, प्रायः छोड्ने सास लामो (जस्तै ४ गन्दै लिने, ६ देखि ८ गन्दै छोड्ने) ताकि शरीर आरामतर्फ जाओस्।"]
};

const BREATH_WARN = {
  "Kapalabhati": [
    "À éviter pendant la grossesse, ou en cas d’hypertension, de problèmes cardiaques, d’opération abdominale récente ou de hernie.",
    "Nicht in der Schwangerschaft oder bei Bluthochdruck, Herzproblemen, kürzlicher Bauchoperation oder Bruch.",
    "Evítala durante el embarazo o si tienes hipertensión, problemas cardíacos, una cirugía abdominal reciente o una hernia.",
    "تجنّبه أثناء الحمل، أو في حال ارتفاع ضغط الدم أو أمراض القلب أو جراحة حديثة في البطن أو الفتق.",
    "गर्भावस्थामा, वा उच्च रक्तचाप, मुटुको समस्या, हालै पेटको शल्यक्रिया वा हर्निया भएमा नगर्नुहोस्।"],
  "Bhastrika": [
    "Mêmes précautions que Kapalabhati ; arrêtez si vous avez des vertiges.",
    "Gleiche Vorsicht wie bei Kapalabhati; bei Schwindel aufhören.",
    "Las mismas precauciones que Kapalabhati; para si te mareas.",
    "الاحتياطات نفسها كما في كابالابهاتي، وتوقّف إذا شعرت بالدوار.",
    "कपालभातिकै सावधानी; रिंगटा लागेमा रोक्नुहोस्।"]
};

/* How to move in each Sun Salutation step: "sequence:step" -> [fr, de, es, ar, ne] */
const SUN_HOW = {
  "Classical (12 steps):1": ["Tenez-vous droit, pieds joints. Joignez les paumes devant le cœur.", "Aufrecht stehen, Füße zusammen. Handflächen vor dem Herzen aneinanderlegen.", "De pie, erguido, con los pies juntos. Junta las palmas frente al corazón.", "قف مستقيماً والقدمان متلاصقتان، واضمم كفّيك أمام القلب.", "खुट्टा जोडेर सिधा उभिनुहोस्। हत्केला मुटुको अगाडि जोड्नुहोस्।"],
  "Classical (12 steps):2": ["Levez les bras au-dessus de la tête et ouvrez la poitrine dans une légère flexion arrière.", "Die Arme über den Kopf heben und die Brust in eine sanfte Rückbeuge öffnen.", "Sube los brazos por encima de la cabeza y eleva el pecho en una suave extensión hacia atrás.", "ارفع ذراعيك فوق رأسك وارفع صدرك في انحناء خلفي خفيف.", "हात टाउकोमाथि उठाउनुहोस् र छाती उचालेर हल्का पछाडि झुक्नुहोस्।"],
  "Classical (12 steps):3": ["Penchez-vous en avant depuis les hanches et posez les mains à côté des pieds. Pliez les genoux autant que nécessaire.", "Aus der Hüfte nach vorne beugen und die Hände neben die Füße bringen. Die Knie so weit wie nötig beugen.", "Flexiona hacia delante desde las caderas y lleva las manos junto a los pies. Dobla las rodillas lo que necesites.", "انحنِ إلى الأمام من الوركين وضع يديك بجانب قدميك، واثنِ ركبتيك قدر حاجتك.", "कम्मरबाट अगाडि झुकेर हात खुट्टाको छेउमा राख्नुहोस्। आवश्यक भए घुँडा खुम्च्याउनुहोस्।"],
  "Classical (12 steps):4": ["Reculez la jambe droite et posez le genou au sol. Gardez le genou avant au-dessus de la cheville, levez la poitrine et regardez devant.", "Das rechte Bein nach hinten setzen und das Knie ablegen. Das vordere Knie über dem Knöchel halten, die Brust heben und nach vorne schauen.", "Lleva la pierna derecha atrás y apoya la rodilla. Mantén la rodilla delantera sobre el tobillo, eleva el pecho y mira al frente.", "أرجع ساقك اليمنى إلى الخلف وأنزل الركبة إلى الأرض. أبقِ الركبة الأمامية فوق الكاحل، وارفع صدرك وانظر إلى الأمام.", "दायाँ खुट्टा पछाडि सारेर घुँडा भुइँमा राख्नुहोस्। अगाडिको घुँडा गोलीगाँठोमाथि राख्नुहोस्, छाती उचाल्नुहोस् र अगाडि हेर्नुहोस्।"],
  "Classical (12 steps):5": ["Reculez la jambe gauche pour rejoindre la droite. Gardez une ligne droite de la tête aux talons.", "Das linke Bein nach hinten zum rechten setzen. Eine gerade Linie vom Kopf bis zu den Fersen halten.", "Lleva la pierna izquierda atrás junto a la derecha. Mantén una línea recta de la cabeza a los talones.", "أرجع ساقك اليسرى لتلتقي باليمنى، وحافظ على خط مستقيم من الرأس إلى الكعبين.", "देब्रे खुट्टा पनि पछाडि लगेर दायाँसँग मिलाउनुहोस्। टाउकोदेखि कुर्कुच्चासम्म सिधा रेखा राख्नुहोस्।"],
  "Classical (12 steps):6": ["Posez les genoux, puis la poitrine et le menton, hanches légèrement relevées. Orteils, genoux, mains, poitrine et menton touchent le sol : huit points.", "Knie ablegen, dann Brust und Kinn, das Becken leicht angehoben. Zehen, Knie, Hände, Brust und Kinn berühren den Boden: acht Punkte.", "Baja las rodillas, luego el pecho y la barbilla, con las caderas un poco elevadas. Dedos de los pies, rodillas, manos, pecho y barbilla tocan el suelo: ocho puntos.", "أنزل ركبتيك، ثم صدرك وذقنك مع رفع الوركين قليلاً. تلامس الأرضَ أصابعُ القدمين والركبتان واليدان والصدر والذقن: ثماني نقاط.", "पहिले घुँडा, त्यसपछि छाती र चिउँडो भुइँमा राख्नुहोस्, कम्मर अलिकति माथि राखेर। औंला, घुँडा, हात, छाती र चिउँडो भुइँमा छुन्छन्: आठ बिन्दु।"],
  "Classical (12 steps):7": ["Glissez vers l’avant et levez la poitrine. Gardez les coudes pliés près du corps, les épaules loin des oreilles.", "Nach vorne gleiten und die Brust heben. Ellbogen gebeugt und nah am Körper, Schultern weg von den Ohren.", "Deslízate hacia delante y eleva el pecho. Codos doblados y cerca del cuerpo, hombros lejos de las orejas.", "انزلق إلى الأمام وارفع صدرك، مع إبقاء المرفقين مثنيين وقريبين من الجسم والكتفين بعيدين عن الأذنين.", "अगाडि सरेर छाती उचाल्नुहोस्। कुहिना खुम्च्याएर शरीरनजिक राख्नुहोस्, काँध कानबाट टाढा।"],
  "Classical (12 steps):8": ["Retournez les orteils et montez les hanches vers le haut et l’arrière en V inversé. Les talons descendent vers le sol.", "Zehen aufstellen und das Becken nach oben und hinten in ein umgekehrtes V schieben. Die Fersen streben zum Boden.", "Apoya los dedos de los pies y eleva las caderas hacia arriba y atrás en una V invertida. Los talones van hacia el suelo.", "اثنِ أصابع قدميك وارفع الوركين إلى الأعلى والخلف على شكل حرف V مقلوب، مع مدّ الكعبين نحو الأرض.", "खुट्टाका औंला टेकाएर कम्मर माथि र पछाडि उठाई उल्टो V आकार बनाउनुहोस्। कुर्कुच्चा भुइँतिर तान्नुहोस्।"],
  "Classical (12 steps):9": ["Avancez le pied droit entre les mains, genou gauche au sol. Levez la poitrine.", "Den rechten Fuß zwischen die Hände setzen, linkes Knie am Boden. Die Brust heben.", "Lleva el pie derecho adelante entre las manos, rodilla izquierda abajo. Eleva el pecho.", "قدّم قدمك اليمنى بين يديك والركبة اليسرى على الأرض، وارفع صدرك.", "दायाँ खुट्टा हातबीच अगाडि ल्याउनुहोस्, देब्रे घुँडा भुइँमा। छाती उचाल्नुहोस्।"],
  "Classical (12 steps):10": ["Avancez le pied gauche pour rejoindre le droit et penchez-vous sur les jambes.", "Den linken Fuß zum rechten nach vorne setzen und über die Beine beugen.", "Lleva el pie izquierdo adelante junto al derecho y flexiona sobre las piernas.", "قدّم قدمك اليسرى لتلتقي باليمنى وانحنِ فوق ساقيك.", "देब्रे खुट्टा अगाडि ल्याएर दायाँसँग मिलाउनुहोस् र खुट्टामाथि झुक्नुहोस्।"],
  "Classical (12 steps):11": ["Remontez, dos long, bras au-dessus de la tête, dans une légère flexion arrière.", "Mit langer Wirbelsäule aufrichten, Arme über den Kopf, in eine sanfte Rückbeuge.", "Sube con la columna larga, brazos por encima de la cabeza, en una suave extensión hacia atrás.", "انهض بعمود فقري ممدود والذراعان فوق الرأس، في انحناء خلفي خفيف.", "ढाड लामो राखेर उठ्नुहोस्, हात टाउकोमाथि, हल्का पछाडि झुक्दै।"],
  "Classical (12 steps):12": ["Redressez-vous et baissez les bras le long du corps, en posture de la montagne. Recommencez de l’autre côté, avec la jambe gauche aux étapes 4 et 9.", "Aufrichten und die Arme seitlich senken, in der Berghaltung. Auf der anderen Seite wiederholen, mit dem linken Bein in Schritt 4 und 9.", "Endereza el cuerpo y baja los brazos a los lados, en la postura de la montaña. Repite del otro lado, con la pierna izquierda en los pasos 4 y 9.", "استقم وأنزل ذراعيك إلى جانبيك في وضعية الجبل. كرّر على الجانب الآخر باستخدام الساق اليسرى في الخطوتين ٤ و٩.", "सिधा उभिनुहोस् र हात छेउमा झार्नुहोस्, पहाड आसनमा। अर्को पट्टि दोहोर्याउनुहोस्, चरण ४ र ९ मा देब्रे खुट्टा प्रयोग गरेर।"],
  "Sun Salutation A (Ashtanga):0": ["Debout, pieds joints, bras le long du corps, poids réparti sur les deux pieds.", "Mit geschlossenen Füßen stehen, Arme seitlich, Gewicht gleichmäßig auf beiden Füßen.", "De pie con los pies juntos, brazos a los lados y el peso repartido en ambos pies.", "قف والقدمان متلاصقتان والذراعان إلى جانبيك، ووزّع وزنك بالتساوي على القدمين.", "खुट्टा जोडेर, हात छेउमा राखेर, दुवै खुट्टामा बराबर भार दिएर उभिनुहोस्।"],
  "Sun Salutation A (Ashtanga):1": ["Levez les bras au-dessus de la tête, paumes jointes, et regardez vos pouces.", "Die Arme über den Kopf heben, Handflächen zusammen, und zu den Daumen schauen.", "Sube los brazos por encima de la cabeza, palmas juntas, y mira los pulgares.", "ارفع ذراعيك فوق رأسك والكفّان متلاصقتان، وانظر إلى إبهاميك.", "हत्केला जोडेर हात टाउकोमाथि उठाउनुहोस् र बूढी औंलातिर हेर्नुहोस्।"],
  "Sun Salutation A (Ashtanga):2": ["Penchez-vous en avant et posez les mains à côté des pieds.", "Nach vorne beugen und die Hände neben die Füße bringen.", "Flexiona hacia delante y lleva las manos junto a los pies.", "انحنِ إلى الأمام وضع يديك بجانب قدميك.", "अगाडि झुकेर हात खुट्टाको छेउमा राख्नुहोस्।"],
  "Sun Salutation A (Ashtanga):3": ["Relevez la poitrine à mi-hauteur, dos plat, bouts des doigts au sol ou sur les tibias.", "Die Brust mit flachem Rücken halb anheben, Fingerspitzen am Boden oder an den Schienbeinen.", "Eleva el pecho a media altura con la espalda plana, yemas de los dedos en el suelo o en las espinillas.", "ارفع صدرك إلى منتصف المسافة بظهر مستقيم، وأطراف الأصابع على الأرض أو على الساقين.", "ढाड सिधा राखेर छाती आधा उचाल्नुहोस्, औंलाका टुप्पा भुइँमा वा नलीहाडमा।"],
  "Sun Salutation A (Ashtanga):4": ["Reculez en marchant ou en sautant et descendez en planche basse, coudes serrés contre les côtes. Genoux au sol, c’est très bien.", "Nach hinten steigen oder springen und in ein tiefes Brett absenken, Ellbogen an den Rippen. Knie am Boden ist in Ordnung.", "Da un paso o salta atrás y baja a una plancha baja, con los codos pegados a las costillas. Puedes apoyar las rodillas.", "ارجع بخطوة أو قفزة وانزل إلى وضعية اللوح المنخفض والمرفقان ملاصقان للأضلاع. لا بأس بإنزال الركبتين.", "पछाडि सरेर वा उफ्रेर तल्लो प्लाङ्कमा झर्नुहोस्, कुहिना करङसँग टाँसिएको। घुँडा भुइँमा राख्न पनि हुन्छ।"],
  "Sun Salutation A (Ashtanga):5": ["Basculez sur le dessus des pieds, tendez les bras et levez la poitrine, cuisses décollées du sol. Le cobra convient aussi.", "Über die Zehen rollen, die Arme strecken und die Brust heben, Oberschenkel vom Boden. Die Kobra geht auch.", "Rueda sobre los dedos de los pies, estira los brazos y eleva el pecho, con los muslos despegados del suelo. También vale la cobra.", "تدحرج فوق أصابع قدميك، وافرد ذراعيك وارفع صدرك مع إبعاد الفخذين عن الأرض. يمكنك أداء وضعية الكوبرا بدلاً منها.", "खुट्टाका औंलामाथि घुम्दै हात सिधा पारी छाती उचाल्नुहोस्, तिघ्रा भुइँबाट माथि। सर्प आसन पनि हुन्छ।"],
  "Sun Salutation A (Ashtanga):6": ["Rebasculez sur les orteils et montez les hanches en V inversé. Restez cinq respirations.", "Zurück über die Zehen rollen und das Becken in ein umgekehrtes V heben. Fünf Atemzüge bleiben.", "Rueda de vuelta sobre los dedos y eleva las caderas en una V invertida. Quédate cinco respiraciones.", "تدحرج عائداً فوق أصابع قدميك وارفع الوركين على شكل V مقلوب، وابقَ خمسة أنفاس.", "फेरि औंलामाथि फर्केर कम्मर उठाई उल्टो V बनाउनुहोस्। पाँच सासभर रहनुहोस्।"],
  "Sun Salutation A (Ashtanga):7": ["Ramenez les pieds vers les mains en marchant ou en sautant et relevez-vous à mi-hauteur, dos plat.", "Die Füße zu den Händen steigen oder springen und mit flachem Rücken halb aufrichten.", "Lleva los pies a las manos caminando o saltando y elévate a media altura con la espalda plana.", "انقل قدميك إلى يديك بخطوة أو قفزة وارتفع إلى المنتصف بظهر مستقيم.", "हिँडेर वा उफ्रेर खुट्टा हातसम्म ल्याउनुहोस् र ढाड सिधा राखी आधा उठ्नुहोस्।"],
  "Sun Salutation A (Ashtanga):8": ["Penchez-vous complètement.", "Ganz nach unten beugen.", "Flexiona por completo hacia abajo.", "انحنِ إلى الأسفل تماماً.", "पूरै तल झुक्नुहोस्।"],
  "Sun Salutation A (Ashtanga):9": ["Remontez complètement, bras au-dessus de la tête, paumes jointes.", "Ganz aufrichten, Arme über den Kopf, Handflächen zusammen.", "Sube del todo, brazos por encima de la cabeza, palmas juntas.", "انهض تماماً والذراعان فوق الرأس والكفّان متلاصقتان.", "पूरै उठ्नुहोस्, हात टाउकोमाथि, हत्केला जोडेर।"],
  "Sun Salutation A (Ashtanga):10": ["Baissez les bras et revenez debout.", "Arme senken und zurück in den Stand.", "Baja los brazos y vuelve a estar de pie.", "أنزل ذراعيك وعُد إلى الوقوف.", "हात तल झारेर उभिने अवस्थामा फर्कनुहोस्।"]
};

/* Memory tricks for each whole sequence: [fr, de, es, ar, ne] (English is in SEQ_MNEMONIC) */
const SEQ_MN_TR = {
  "Classical (12 steps)": [
    "Les étapes 9 à 11 refont les étapes 4, 3 et 2 à l’envers. Au milieu (5 à 8) : planche, huit points, cobra, chien. On commence en prière et on finit debout en montagne. Règle du souffle : on s’ouvre ou on monte = inspiration, on se penche ou on descend = expiration.",
    "Schritte 9–11 gehen die Schritte 4, 3 und 2 rückwärts. In der Mitte (5–8): Brett, acht Punkte, Kobra, Hund. Du beginnst im Gebet und endest stehend im Berg. Atemregel: heben oder öffnen = einatmen, beugen oder senken = ausatmen.",
    "Los pasos 9 a 11 repiten los pasos 4, 3 y 2 al revés. En el centro (5 a 8): plancha, ocho puntos, cobra, perro. Empiezas en oración y terminas de pie en la montaña. Regla de la respiración: subir o abrir = inhalar; flexionar o bajar = exhalar.",
    "الخطوات ٩–١١ تعيد الخطوات ٤ و٣ و٢ بالعكس، وفي الوسط (٥–٨): اللوح، النقاط الثماني، الكوبرا، الكلب. تبدأ بالتحية وتنتهي واقفاً في وضعية الجبل. قاعدة التنفس: الرفع أو الانفتاح = شهيق، والانحناء أو النزول = زفير.",
    "चरण ९–११ ले चरण ४, ३ र २ लाई उल्टो क्रममा दोहोर्याउँछन्। बीचमा (५–८): प्लाङ्क, आठ बिन्दु, सर्प, कुकुर। प्रणामबाट सुरु गरेर पहाड आसनमा उभिएर सकिन्छ। श्वासको नियम: उठ्दा वा खुल्दा = सास लिने, झुक्दा वा झर्दा = सास छोड्ने।"],
  "Sun Salutation A (Ashtanga)": [
    "« Lever, plier, mi-hauteur, bas, haut, bas », puis on rembobine : mi-hauteur, plier, lever, debout. Même règle du souffle : monter = inspirer, descendre = expirer.",
    "„Strecken, Beugen, Halb, Tief, Hoch, Runter“, dann zurückspulen: Halb, Beugen, Strecken, Stehen. Gleiche Atemregel: heben = einatmen, senken = ausatmen.",
    "«Arriba, flexión, media, baja, arriba, abajo», y luego rebobina: media, flexión, arriba, de pie. Misma regla: subir = inhalar, bajar = exhalar.",
    "«رفع، انحناء، نصف، منخفض، أعلى، أسفل»، ثم أعِد بالعكس: نصف، انحناء، رفع، وقوف. القاعدة نفسها: الرفع = شهيق، والنزول = زفير.",
    "“उठाउ, झुक, आधा, तल, माथि, तल”, त्यसपछि उल्टो: आधा, झुक, उठाउ, उभिनु। उही नियम: उठ्दा सास लिने, झर्दा सास छोड्ने।"]
};

/* Memory hooks that work outside English: root -> [fr, de, es, ar, ne]. Hooks that rely on English sound-alikes appear only in English. */
const MN_TR = {
  "parivrtta": ["Pari = autour (comme « périmètre ») + vrtta = tourné → tourné tout autour.", "Pari = rundherum (wie „Peripherie“) + vrtta = gedreht → ganz herumgedreht.", "Pari = alrededor (como «perímetro») + vrtta = girado → girado del todo.", "باري = حول + فريتّا = مُدار ← مُدار بالكامل.", "परि = वरिपरि (जस्तै परिक्रमा) + वृत्त = घुमेको → पूरै घुमाइएको।"],
  "uttana": ["Ut = intense + tan = étirer → un étirement intense.", "Ut = intensiv + tan = dehnen → eine intensive Dehnung.", "Ut = intenso + tan = estirar → un estiramiento intenso.", "أُت = شديد + تان = تمدّد ← تمدّد شديد.", "उत् = तीव्र + तन = तन्काउनु → तीव्र तन्काइ।"],
  "janu": ["Janu ressemble au latin genu, qui a donné « genou ». (vrai lien)", "Janu ist verwandt mit „Knie“ und dem lateinischen genu. (echte Verwandtschaft)", "Janu se parece al latín genu, de donde viene «genuflexión». (vínculo real)", "جانو قريبة من الكلمة اللاتينية genu بمعنى الركبة. (صلة حقيقية)", "संस्कृतमा जानु भनेको घुँडा; ‘जानुशीर्ष’ = घुँडामा टाउको।"],
  "pada": ["Pada ressemble à « pédale » et « pied ». (vrai lien)", "Pada ist verwandt mit „Pedal“ und „Fuß“. (echte Verwandtschaft)", "Pada se parece a «pedal» y «pie». (vínculo real)", "بادا = قدم؛ تذكّر «البدّال» الذي تدوسه بقدمك.", "पाद = खुट्टा; नेपालीमा पनि ‘पाउ’ भनिन्छ। (वास्तविक सम्बन्ध)"],
  "dvi": ["Dvi ressemble à « deux » et « duo ». (vrai lien)", "Dvi ist verwandt mit „zwei“. (echte Verwandtschaft)", "Dvi se parece a «dos» y «dúo». (vínculo real)", "دفي = اثنان، مثل «الدويتو» لشخصين.", "द्वि = दुई, जस्तै ‘द्विपक्षीय’। (वास्तविक सम्बन्ध)"],
  "tri": ["Tri = trois, comme « triangle ». (vrai lien)", "Tri = drei, wie „Triangel“. (echte Verwandtschaft)", "Tri = tres, como «triángulo». (vínculo real)", "تري = ثلاثة، مثل «التريو» لثلاثة أشخاص.", "त्रि = तीन, जस्तै ‘त्रिकोण’ र ‘त्रिशूल’। (वास्तविक सम्बन्ध)"],
  "chatur": ["Chatur ressemble à « quatre ». (vrai lien)", "Chatur ist verwandt mit „Quartett“ und lateinisch quattuor. (echte Verwandtschaft)", "Chatur se parece a «cuatro». (vínculo real)", "تشاتور = أربعة؛ وهي قريبة من اللاتينية quattuor.", "चतुर् = चार, जस्तै ‘चतुर्भुज’। (वास्तविक सम्बन्ध)"],
  "go": ["Go vient de la même racine que le latin bos, d’où « bovin ». (vrai lien)", "Go ist verwandt mit lateinisch bos (Rind). (echte Verwandtschaft)", "Go viene de la misma raíz que el latín bos, de donde «bovino». (vínculo real)", "غو = بقرة؛ تذكّر «غوموكاسانا»: وجه البقرة.", "गो = गाई, जस्तै ‘गोठ’ र ‘गोरु’। (वास्तविक सम्बन्ध)"],
  "nava": ["Nava ressemble à « navire » et « naviguer ». (vrai lien)", "Nava ist verwandt mit „Navigation“ und lateinisch navis. (echte Verwandtschaft)", "Nava se parece a «nave» y «navegar». (vínculo real)", "نافا = قارب؛ قريبة من اللاتينية navis التي تعني السفينة.", "नाव = डुङ्गा; नेपालीमा पनि ‘नाउ’ भनिन्छ। (वास्तविक सम्बन्ध)"],
  "chakra": ["Chakra partage sa racine avec « cycle » → roue. (vrai lien)", "Chakra ist verwandt mit „Zyklus“ → Rad. (echte Verwandtschaft)", "Chakra comparte raíz con «ciclo» → rueda. (vínculo real)", "تشاكرا = عجلة، وهي من أصل كلمة «سايكل» أي الدورة.", "चक्र = पाङ्ग्रा, जस्तै ‘चक्का’। (वास्तविक सम्बन्ध)"],
  "raja": ["Raja ressemble à « roi », « royal », latin rex. (vrai lien)", "Raja ist verwandt mit lateinisch rex und „Reich“. (echte Verwandtschaft)", "Raja se parece a «rey», «real», latín rex. (vínculo real)", "راجا = ملك؛ تشبه الكلمة اللاتينية rex. (صلة حقيقية)", "राज = राजा, जस्तै ‘राजदरबार’। (वास्तविक सम्बन्ध)"],
  "bandha": ["Bandha ressemble à « bande » et « bander » : un lien. (vrai lien)", "Bandha ist verwandt mit „Band“ und „binden“. (echte Verwandtschaft)", "Bandha se parece a «banda» y «vendar»: algo que ata. (vínculo real)", "باندا = ربط؛ مثل «الباند» أي الشريط الذي يربط.", "बन्ध = बाँध्नु, जस्तै ‘बन्धन’। (वास्तविक सम्बन्ध)"],
  "sama": ["Sama partage sa racine avec le grec homos (« homogène ») → égal. (vrai lien)", "Sama ist verwandt mit „zusammen“ und „sammeln“ → gleich. (echte Verwandtschaft)", "Sama comparte raíz con el griego homos («homogéneo») → igual. (vínculo real)", "سما = متساوٍ؛ تذكّر كلمة «سَواء».", "सम = बराबर, जस्तै ‘समान’ र ‘समतल’। (वास्तविक सम्बन्ध)"],
  "Matsyendra": ["Matsya (poisson) + Indra (seigneur) → seigneur des poissons.", "Matsya (Fisch) + Indra (Herr) → Herr der Fische.", "Matsya (pez) + Indra (señor) → señor de los peces.", "ماتسيا (سمكة) + إندرا (سيّد) ← سيّد الأسماك.", "मत्स्य (माछा) + इन्द्र (स्वामी) → माछाहरूका स्वामी।"],
  "Nataraja": ["Nata (danseur) + raja (roi) → roi de la danse.", "Nata (Tänzer) + raja (König) → König des Tanzes.", "Nata (bailarín) + raja (rey) → rey de la danza.", "ناتا (راقص) + راجا (ملك) ← ملك الرقص.", "नट (नर्तक) + राज (राजा) → नृत्यका राजा।"],
  "Hanuman": ["Hanuman a sauté la mer jusqu’à Lanka → sa posture est le grand écart de ce saut.", "Hanuman sprang übers Meer nach Lanka → seine Haltung ist der Spagat dieses Sprungs.", "Hanuman saltó el mar hasta Lanka → su postura es el espagat de ese salto.", "قفز هانومان فوق البحر إلى لانكا ← ووضعيته هي فتح الساقين كقفزته.", "हनुमानले समुद्र नाघेर लङ्का पुगे → उनको आसन त्यही फड्कोको स्प्लिट हो।"],
  "asana": ["Asana = « assise » : les premières postures étaient des sièges pour méditer.", "Asana = „Sitz“: Die ersten Asanas waren Sitzhaltungen für die Meditation.", "Asana = «asiento»: las primeras posturas eran asientos para meditar.", "آسانا = «جلسة»: كانت أولى الوضعيات جلسات للتأمل.", "आसन = बस्ने तरिका: पहिलेका आसन ध्यानका लागि बस्ने तरिका थिए।"],
  "pranayama": ["Prana (souffle) + ayama (étirer) → étirer le souffle.", "Prana (Atem) + ayama (ausdehnen) → den Atem ausdehnen.", "Prana (aliento) + ayama (extender) → extender la respiración.", "برانا (نَفَس) + آياما (إطالة) ← إطالة النَّفَس.", "प्राण (श्वास) + आयाम (विस्तार) → श्वासको विस्तार।"],
  "kumbhaka": ["Kumbha = pot : un pot retient l’eau comme vous retenez le souffle.", "Kumbha = Topf: Ein Topf hält Wasser, so wie du den Atem hältst.", "Kumbha = vasija: una vasija retiene el agua como tú retienes el aliento.", "كومبها = جرّة: الجرّة تحبس الماء كما تحبس أنت النَّفَس.", "कुम्भ = घैंटो: घैंटोले पानी थामेजस्तै तपाईं सास थाम्नुहुन्छ।"],
  "Kapalabhati": ["Kapala (crâne) + bhati (brillant) : un souffle qui illumine la tête.", "Kapala (Schädel) + bhati (leuchtend): ein Atem, der den Kopf erhellt.", "Kapala (cráneo) + bhati (brillante): una respiración que ilumina la cabeza.", "كابالا (جمجمة) + بهاتي (مضيء): نَفَس يضيء الرأس.", "कपाल (खोपडी) + भाति (चम्किलो): टाउको उज्यालो पार्ने श्वास।"],
  "Surya Bhedana": ["Le SOLEIL est à DROITE : on inspire par la narine droite.", "Die SONNE ist RECHTS: rechts einatmen.", "El SOL está a la DERECHA: inhala por la fosa derecha.", "الشمس على اليمين: استنشق من فتحة الأنف اليمنى.", "सूर्य = दायाँ: दायाँ नासिकाबाट सास लिनुहोस्।"],
  "Chandra Bhedana": ["La LUNE est à GAUCHE : on inspire par la narine gauche.", "Der MOND ist LINKS: links einatmen.", "La LUNA está a la IZQUIERDA: inhala por la fosa izquierda.", "القمر على اليسار: استنشق من فتحة الأنف اليسرى.", "चन्द्र = देब्रे: देब्रे नासिकाबाट सास लिनुहोस्।"],
  "Sama Vritti": ["Même compte à l’inspiration, même compte à l’expiration.", "Gleich lang ein, gleich lang aus.", "Mismo conteo al inhalar y al exhalar.", "العدد نفسه للشهيق والزفير.", "जति गन्दै लिने, उति नै गन्दै छोड्ने।"],
  "Visama Vritti": ["Vi-sama = PAS pareil : une expiration plus longue.", "Vi-sama = NICHT gleich: eine längere Ausatmung.", "Vi-sama = NO igual: una exhalación más larga.", "في-سما = غير متساوٍ: زفير أطول.", "वि-षम = बराबर नभएको: लामो सास छोड्ने।"],
  "namaskar": ["Comme « namasté » : une salutation.", "Wie „Namaste“: ein Gruß.", "Como «namasté»: un saludo.", "مثل «ناماستي»: تحية.", "नमस्ते जस्तै: अभिवादन।"],
  "simha": ["Simha ressemble à Simba, le lion.", "Simha klingt wie Simba, der Löwe.", "Simha suena como Simba, el león.", "سِمها تشبه «سيمبا»، الأسد.", "सिंह: नेपालीमा पनि उही शब्द!"],
  "kaka": ["« Kâ-kâ » : le cri du corbeau.", "„Kaa-kaa!“: der Ruf der Krähe.", "Kaka imita el graznido del cuervo.", "«كاك كاك»: نعيق الغراب.", "“काँ काँ”: कागको आवाज।"],
  "marjari": ["« Miaou-jari » → chat.", "„Miau-jari“ → Katze.", "«Miau-jari» → gato.", "«مياو-جاري» ← قطة.", "“म्याउँ-जारी” → बिरालो।"],
  "Bhramari": ["« Brrr-mmm » : le bourdonnement de l’abeille.", "„Brrr-mmm“: das Summen der Biene.", "«Brrr-mmm»: el zumbido de la abeja.", "«بررر-مممم»: طنين النحلة.", "“भ्रम्म्म”: मौरीको गुनगुनाहट।"],
  "Sitkari": ["« Sss » : le sifflement entre les dents.", "„Sss“: das Zischen durch die Zähne.", "«Sss»: el siseo entre los dientes.", "«سسس»: الهسهسة بين الأسنان.", "“सी-सी”: दाँतबीचको आवाज।"]
};


/* ---------- Pranayama tab: extra translations ---------- */
const PRANA_UI = {"en": {"tab": "Pranayama", "nadiCat": "Nadis & energy", "bandhaCat": "Bandhas (locks)", "what": "What it is", "title": "How the breath moves", "nadisTitle": "The three main nadis", "bandhasTitle": "The three bandhas (locks)", "ida": "left · moon · cooling", "pingala": "right · sun · warming", "sushumna": "centre · along the spine", "jal": "throat · chin lock", "udd": "belly · abdominal lock", "mula": "pelvic floor · root lock", "note": "Nadis and bandhas come from yogic tradition. Nadis describe how energy and breath are felt to move; they are not anatomical structures like nerves.", "mantraOrder": "Remember the mantra order", "syllables": "Chant just the first syllables:"}, "fr": {"tab": "Pranayama", "nadiCat": "Nadis et énergie", "bandhaCat": "Bandhas (verrous)", "what": "Ce que c’est", "title": "Le chemin du souffle", "nadisTitle": "Les trois nadis principales", "bandhasTitle": "Les trois bandhas (verrous)", "ida": "gauche · lune · rafraîchit", "pingala": "droite · soleil · réchauffe", "sushumna": "centre · le long de la colonne", "jal": "gorge · verrou du menton", "udd": "ventre · verrou abdominal", "mula": "périnée · verrou racine", "note": "Les nadis et les bandhas viennent de la tradition yogique. Les nadis décrivent la façon dont l’énergie et le souffle sont ressentis ; ce ne sont pas des structures anatomiques comme les nerfs.", "mantraOrder": "Retenir l’ordre des mantras", "syllables": "Chantez seulement les premières syllabes :"}, "de": {"tab": "Pranayama", "nadiCat": "Nadis und Energie", "bandhaCat": "Bandhas (Verschlüsse)", "what": "Was es ist", "title": "Wie der Atem fließt", "nadisTitle": "Die drei Haupt-Nadis", "bandhasTitle": "Die drei Bandhas (Verschlüsse)", "ida": "links · Mond · kühlend", "pingala": "rechts · Sonne · wärmend", "sushumna": "Mitte · entlang der Wirbelsäule", "jal": "Kehle · Kinnverschluss", "udd": "Bauch · Bauchverschluss", "mula": "Beckenboden · Wurzelverschluss", "note": "Nadis und Bandhas stammen aus der Yoga-Tradition. Nadis beschreiben, wie Energie und Atem empfunden werden; sie sind keine anatomischen Strukturen wie Nerven.", "mantraOrder": "Reihenfolge der Mantras merken", "syllables": "Sing nur die ersten Silben:"}, "es": {"tab": "Pranayama", "nadiCat": "Nadis y energía", "bandhaCat": "Bandhas (cierres)", "what": "Qué es", "title": "Cómo se mueve la respiración", "nadisTitle": "Las tres nadis principales", "bandhasTitle": "Los tres bandhas (cierres)", "ida": "izquierda · luna · refresca", "pingala": "derecha · sol · calienta", "sushumna": "centro · a lo largo de la columna", "jal": "garganta · cierre de la barbilla", "udd": "abdomen · cierre abdominal", "mula": "suelo pélvico · cierre de la raíz", "note": "Las nadis y los bandhas proceden de la tradición yóguica. Las nadis describen cómo se sienten moverse la energía y la respiración; no son estructuras anatómicas como los nervios.", "mantraOrder": "Recordar el orden de los mantras", "syllables": "Canta solo las primeras sílabas:"}, "ar": {"tab": "براناياما", "nadiCat": "النادي والطاقة", "bandhaCat": "البانداس (الأقفال)", "what": "ما هو", "title": "كيف يتحرك النَّفَس", "nadisTitle": "النادي الثلاث الرئيسية", "bandhasTitle": "البانداس الثلاثة (الأقفال)", "ida": "اليسار · القمر · مبرّدة", "pingala": "اليمين · الشمس · مدفئة", "sushumna": "الوسط · على طول العمود الفقري", "jal": "الحلق · قفل الذقن", "udd": "البطن · قفل البطن", "mula": "قاع الحوض · قفل الجذر", "note": "تأتي النادي والبانداس من تقاليد اليوغا. تصف النادي كيف يُحَسّ بحركة الطاقة والنَّفَس، وليست تراكيب تشريحية مثل الأعصاب.", "mantraOrder": "لتذكّر ترتيب المانترا", "syllables": "رتّل المقاطع الأولى فقط:"}, "ne": {"tab": "प्राणायाम", "nadiCat": "नाडी र ऊर्जा", "bandhaCat": "बन्ध (ताल्चा)", "what": "यो के हो", "title": "श्वास कसरी चल्छ", "nadisTitle": "तीन मुख्य नाडी", "bandhasTitle": "तीन बन्ध (ताल्चा)", "ida": "देब्रे · चन्द्र · शीतल", "pingala": "दायाँ · सूर्य · तातो", "sushumna": "बीच · मेरुदण्डको बाटो", "jal": "घाँटी · चिउँडो बन्ध", "udd": "पेट · पेटको बन्ध", "mula": "श्रोणि तल · मूल बन्ध", "note": "नाडी र बन्ध योग परम्पराबाट आएका हुन्। नाडीले ऊर्जा र श्वासको अनुभूति कसरी चल्छ भनेर बताउँछ; यी स्नायुजस्ता शारीरिक संरचना होइनन्।", "mantraOrder": "मन्त्रको क्रम सम्झन", "syllables": "पहिलो अक्षर मात्र उच्चारण गर्नुहोस्:"}};
Object.assign(BREATH_HOW, {"Ida": ["Dans la tradition du yoga, le canal d’énergie qui monte le long du côté gauche de la colonne et aboutit à la narine gauche. Associé à la lune, à la fraîcheur, au repos et au calme.", "In der Yoga-Tradition der Energiekanal, der links der Wirbelsäule aufsteigt und am linken Nasenloch endet. Verbunden mit dem Mond, Kühle, Ruhe und Gelassenheit.", "En la tradición del yoga, el canal de energía que sube por el lado izquierdo de la columna y termina en la fosa nasal izquierda. Asociado con la luna, el frescor, el descanso y la calma.", "في تقاليد اليوغا، قناة الطاقة التي تصعد على الجانب الأيسر من العمود الفقري وتنتهي عند فتحة الأنف اليسرى. ترتبط بالقمر والبرودة والراحة والهدوء.", "योग परम्परामा, मेरुदण्डको देब्रेपट्टि माथि गएर देब्रे नासिकामा पुग्ने ऊर्जा नाडी। चन्द्रमा, शीतलता, विश्राम र शान्तिसँग जोडिएको।"], "Pingala": ["Dans la tradition du yoga, le canal d’énergie qui monte le long du côté droit de la colonne et aboutit à la narine droite. Associé au soleil, à la chaleur, à l’énergie et à l’action.", "In der Yoga-Tradition der Energiekanal, der rechts der Wirbelsäule aufsteigt und am rechten Nasenloch endet. Verbunden mit der Sonne, Wärme, Energie und Tatkraft.", "En la tradición del yoga, el canal de energía que sube por el lado derecho de la columna y termina en la fosa nasal derecha. Asociado con el sol, el calor, la energía y la acción.", "في تقاليد اليوغا، قناة الطاقة التي تصعد على الجانب الأيمن من العمود الفقري وتنتهي عند فتحة الأنف اليمنى. ترتبط بالشمس والدفء والطاقة والفعل.", "योग परम्परामा, मेरुदण्डको दायाँपट्टि माथि गएर दायाँ नासिकामा पुग्ने ऊर्जा नाडी। सूर्य, तातोपन, ऊर्जा र कर्मसँग जोडिएको।"], "Sushumna": ["Dans la tradition du yoga, le canal principal qui monte droit au centre de la colonne, de sa base au sommet du crâne. Ida et Pingala s’enroulent autour ; quand ils sont équilibrés, le souffle et l’esprit se stabilisent.", "In der Yoga-Tradition der Hauptkanal, der gerade durch die Mitte der Wirbelsäule vom Steiß bis zum Scheitel verläuft. Ida und Pingala winden sich um ihn; sind sie im Gleichgewicht, werden Atem und Geist ruhig.", "En la tradición del yoga, el canal principal que sube recto por el centro de la columna, desde la base hasta la coronilla. Ida y Pingala se enroscan a su alrededor; cuando están equilibrados, la respiración y la mente se serenan.", "في تقاليد اليوغا، القناة الرئيسية التي تصعد مستقيمة في وسط العمود الفقري من قاعدته حتى قمة الرأس. تلتف حولها إيدا وبينغالا، وعندما تتوازنان يستقر النَّفَس والذهن.", "योग परम्परामा, मेरुदण्डको बीचबाट फेददेखि टाउकोको टुप्पासम्म सिधा जाने मुख्य नाडी। इडा र पिङ्गला यसको वरिपरि घुम्छन्; ती सन्तुलित हुँदा श्वास र मन स्थिर हुन्छन्।"], "Mula Bandha": ["Remontez et resserrez doucement le périnée, les muscles qui servent à retenir l’urine. Maintenez légèrement en respirant normalement, puis relâchez.", "Den Beckenboden sanft anheben und nach innen ziehen – die Muskeln, mit denen man den Harnfluss stoppt. Leicht halten, normal weiteratmen, dann lösen.", "Eleva y contrae suavemente el suelo pélvico, los músculos que usarías para detener la orina. Mantén con suavidad mientras respiras con normalidad y luego suelta.", "ارفع عضلات قاع الحوض واسحبها إلى الداخل برفق، وهي العضلات التي تستخدمها لإيقاف تدفّق البول. حافظ عليها بخفّة مع تنفّس طبيعي، ثم أرخِها.", "श्रोणिको तल्लो भागका मांसपेशी (पिसाब रोक्दा प्रयोग हुने) बिस्तारै माथि र भित्र तान्नुहोस्। सामान्य सास फेर्दै हल्का थाम्नुहोस्, त्यसपछि छोड्नुहोस्।"], "Uddiyana Bandha": ["À jeun, expirez complètement et restez poumons vides. Rentrez le ventre et remontez-le sous les côtes. Relâchez le ventre avant d’inspirer à nouveau.", "Mit leerem Magen vollständig ausatmen und den Atem draußen halten. Den Bauch nach innen und unter die Rippen nach oben ziehen. Den Bauch lösen, bevor du wieder einatmest.", "Con el estómago vacío, exhala por completo y retén el aire fuera. Mete el abdomen hacia dentro y hacia arriba bajo las costillas. Suelta el abdomen antes de volver a inhalar.", "على معدة فارغة، ازفر بالكامل واحبس النَّفَس خارجاً. اسحب البطن إلى الداخل وإلى الأعلى تحت الأضلاع. أرخِ البطن قبل أن تستنشق مجدداً.", "खाली पेटमा पूरै सास छोडेर बाहिरै रोक्नुहोस्। पेटलाई भित्र र करङमुनि माथि तान्नुहोस्। फेरि सास लिनुअघि पेट खुकुलो पार्नुहोस्।"], "Jalandhara Bandha": ["Assis bien droit, allongez la nuque et descendez le menton vers le haut du sternum. Se pratique pendant la rétention ; relevez la tête avant de respirer à nouveau.", "Aufrecht sitzen, den Nacken lang machen und das Kinn zum oberen Brustbein senken. Wird beim Atemanhalten genutzt; den Kopf heben, bevor du wieder atmest.", "Siéntate erguido, alarga la nuca y baja la barbilla hacia la parte alta del esternón. Se usa al retener el aliento; levanta la cabeza antes de volver a respirar.", "اجلس مستقيماً، وأطل مؤخرة الرقبة، وأنزل ذقنك نحو أعلى عظمة الصدر. يُستخدم أثناء حبس النَّفَس، فارفع رأسك قبل أن تتنفّس مجدداً.", "सिधा बस्नुहोस्, घाँटीको पछाडिको भाग लामो पारेर चिउँडो छातीको हड्डीको माथिल्लो भागतिर झार्नुहोस्। सास रोक्दा प्रयोग गरिन्छ; फेरि सास लिनुअघि टाउको उठाउनुहोस्।"], "Maha Bandha": ["Après une expiration complète, restez poumons vides et appliquez ensemble le verrou du menton, du ventre et de la racine. Relâchez-les dans l’ordre inverse, relevez la tête, puis inspirez. À apprendre avec un enseignant.", "Nach vollständiger Ausatmung den Atem draußen halten und Kinn-, Bauch- und Wurzelverschluss zusammen setzen. In umgekehrter Reihenfolge lösen, den Kopf heben, dann einatmen. Mit einer Lehrkraft lernen.", "Tras una exhalación completa, retén el aire fuera y aplica juntos el cierre de la barbilla, del abdomen y de la raíz. Suéltalos en orden inverso, levanta la cabeza y luego inhala. Apréndelo con un profesor.", "بعد زفير كامل، احبس النَّفَس خارجاً وطبّق قفل الذقن وقفل البطن وقفل الجذر معاً. أرخِها بالترتيب المعاكس، وارفع رأسك، ثم استنشق. تعلّمه مع معلّم.", "पूरै सास छोडेपछि बाहिरै रोक्नुहोस् र चिउँडो, पेट र मूल बन्ध सँगै लगाउनुहोस्। उल्टो क्रममा खोल्नुहोस्, टाउको उठाउनुहोस्, अनि सास लिनुहोस्। शिक्षकसँग सिक्नुहोस्।"]});
BREATH_WARN["Uddiyana Bandha"] = ["À éviter pendant la grossesse ou les règles, ou en cas d’hypertension, de problèmes cardiaques, de hernie ou d’ulcère.", "Nicht in der Schwangerschaft, während der Menstruation oder bei Bluthochdruck, Herzproblemen, Bruch oder Geschwüren.", "Evítalo durante el embarazo o la menstruación, o si tienes hipertensión, problemas cardíacos, hernia o úlceras.", "تجنّبه أثناء الحمل أو الدورة الشهرية، أو في حال ارتفاع ضغط الدم أو أمراض القلب أو الفتق أو القرحة.", "गर्भावस्था, महिनावारी, वा उच्च रक्तचाप, मुटुको समस्या, हर्निया वा अल्सर भएमा नगर्नुहोस्।"];
BREATH_WARN["Maha Bandha"] = BREATH_WARN["Uddiyana Bandha"];
Object.assign(MN_TR, {"Ida": ["Ida = gauche = lune : le canal frais et calme.", "Ida = links = Mond: der kühle, ruhige Kanal.", "Ida = izquierda = luna: el canal fresco y tranquilo.", "إيدا = اليسار = القمر: القناة الباردة الهادئة.", "इडा = देब्रे = चन्द्र: शीतल र शान्त नाडी।"], "Pingala": ["Pingala = droite = soleil : le canal chaud et dynamique.", "Pingala = rechts = Sonne: der warme, belebende Kanal.", "Pingala = derecha = sol: el canal cálido y energizante.", "بينغالا = اليمين = الشمس: القناة الدافئة المنشّطة.", "पिङ्गला = दायाँ = सूर्य: तातो र स्फूर्तिदायी नाडी।"], "Sushumna": ["Sushumna = le centre : le canal tranquille au milieu de la colonne.", "Sushumna = die Mitte: der stille Kanal mitten in der Wirbelsäule.", "Sushumna = el centro: el canal tranquilo en medio de la columna.", "سوشومنا = الوسط: القناة الهادئة في منتصف العمود الفقري.", "सुषुम्ना = बीच: मेरुदण्डको बीचको शान्त नाडी।"], "Mula Bandha": ["Mula = racine : le verrou à la racine du corps.", "Mula = Wurzel: der Verschluss an der Wurzel des Körpers.", "Mula = raíz: el cierre en la raíz del cuerpo.", "مولا = الجذر: القفل عند جذر الجسم.", "मूल = जरा: शरीरको जरामा लगाइने बन्ध।"], "Uddiyana Bandha": ["Uddiyana = s’envoler : le ventre s’envole sous les côtes.", "Uddiyana = emporfliegen: der Bauch fliegt unter die Rippen.", "Uddiyana = volar hacia arriba: el abdomen vuela bajo las costillas.", "أوديانا = الطيران للأعلى: يطير البطن إلى ما تحت الأضلاع.", "उड्डीयान = माथि उड्नु: पेट करङमुनि माथि उड्छ।"], "Jalandhara Bandha": ["Le menton descend vers la poitrine : c’est le verrou de la gorge.", "Das Kinn sinkt zur Brust: der Verschluss an der Kehle.", "La barbilla baja hacia el pecho: el cierre de la garganta.", "ينزل الذقن نحو الصدر: إنه قفل الحلق.", "चिउँडो छातीतिर झर्छ: घाँटीको बन्ध।"], "Maha Bandha": ["Maha = grand : les trois verrous ensemble, menton, ventre et racine.", "Maha = groß: alle drei Verschlüsse zusammen – Kinn, Bauch und Wurzel.", "Maha = grande: los tres cierres juntos: barbilla, abdomen y raíz.", "ماها = عظيم: الأقفال الثلاثة معاً، الذقن والبطن والجذر.", "महा = ठूलो: तीनै बन्ध सँगै, चिउँडो, पेट र मूल।"]});
for (const [k, adds] of Object.entries({"Nadi Shodhana": [" Dans la tradition du yoga, elle équilibre Ida et Pingala.", " In der Yoga-Tradition gleicht sie Ida und Pingala aus.", " En la tradición del yoga, equilibra Ida y Pingala.", " وفي تقاليد اليوغا، يوازن بين إيدا وبينغالا.", " योग परम्परामा यसले इडा र पिङ्गलालाई सन्तुलनमा ल्याउँछ।"], "Surya Bhedana": [" Il agit sur Pingala, le canal droit et solaire.", " Sie wirkt über Pingala, den rechten, solaren Kanal.", " Actúa a través de Pingala, el canal derecho y solar.", " ويعمل عبر بينغالا، القناة اليمنى الشمسية.", " यसले पिङ्गला (दायाँ, सूर्य नाडी) मार्फत काम गर्छ।"], "Chandra Bhedana": [" Il agit sur Ida, le canal gauche et lunaire.", " Sie wirkt über Ida, den linken, lunaren Kanal.", " Actúa a través de Ida, el canal izquierdo y lunar.", " ويعمل عبر إيدا، القناة اليسرى القمرية.", " यसले इडा (देब्रे, चन्द्र नाडी) मार्फत काम गर्छ।"]})) BREATH_HOW[k] = BREATH_HOW[k].map((t, i) => t + adds[i]);
CAT_TR["Nadis & energy"] = LANGS.slice(1).map(l => PRANA_UI[l].nadiCat);
CAT_TR["Bandhas (locks)"] = LANGS.slice(1).map(l => PRANA_UI[l].bandhaCat);
const MANTRA_ACROSTIC = "My Radiant Sun Beams Kindly, Pouring Heavenly Morning Amber So Amazingly Bright.";
const MANTRA_SYLLABLES = "Mi · Ra · Su · Bha · Kha · Pu · Hi · Ma · A · Sa · A · Bha";

/* ---------- Normalise all data ---------- */
const TR = (map, key, en) => { const t = map[key] || ["", ""]; return { de: t[0], es: t[1] }; };
const PRANA_CATS = new Set(["Breathing practices", "Pranayama terms", "Nadis & energy", "Bandhas (locks)"]);
const ROOT_CARDS = RAW.map(([cat, root, dev, say, en, fr, ar, ne, found, warn]) => ({
  tab: PRANA_CATS.has(cat) ? "prana" : "roots", cat, root, dev, say, m: { en, fr, ar, ne, ...TR(TR_ROOTS, root) }, found, warn,
  kind: (cat === "Breathing practices" || cat === "Bandhas (locks)") ? "how" : cat === "Nadis & energy" ? "what" : "foundIn", id: cat + ":" + root
}));
const ROOT_BY_KEY = {};
ROOT_CARDS.forEach(d => { ROOT_BY_KEY[d.root.toLowerCase()] = d; });
const POSE_CARDS = POSES.map(([cat, root, dev, say, en, fr, ar, ne, words]) => ({
  tab: "poses", cat, root, dev, say, m: { en, fr, ar, ne, ...TR(TR_POSES, root) }, words, id: "pose:" + root
}));
const POSE_WORDS = {};
POSES.forEach(p => { POSE_WORDS[p[1]] = p[8]; });
const SUN_CARDS = SUN.map(([cat, step, root, dev, say, en, fr, ar, ne, breath, found]) => ({
  tab: "sun", cat, step, root, dev, say, m: { en, fr, ar, ne, ...TR(TR_SUN[root] ? TR_SUN : TR_POSES, root) }, breath, found,
  words: SUN_WORDS[root] || POSE_WORDS[root] || "", id: "sun:" + cat + ":" + step,
  end: cat === "Sun Salutation A (Ashtanga)" && step === 10,
  count: cat === "Sun Salutation A (Ashtanga)" && step !== 10 ? (ASHTANGA_COUNT[step] || "") : ""
}));

const TABS = {
  roots: { cards: ROOT_CARDS.filter(d => d.tab === "roots"), all: true, newCats: new Set() },
  prana: { cards: ROOT_CARDS.filter(d => d.tab === "prana"), all: true, newCats: new Set(["Nadis & energy", "Bandhas (locks)"]) },
  poses: { cards: POSE_CARDS, all: true, newCats: new Set() },
  sun:   { cards: SUN_CARDS, all: false, newCats: new Set() }
};
for (const t of Object.values(TABS)) t.cats = (t.all ? ["All"] : []).concat([...new Set(t.cards.map(d => d.cat))]);

const STORE_KEY = "yoga-roots-known-v1";
const LANG_KEY = "yoga-roots-lang-v1";
const store = {
  load() { try { return new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]")); } catch (e) { return new Set(); } },
  save(set) { try { localStorage.setItem(STORE_KEY, JSON.stringify([...set])); } catch (e) {} },
  lang() { try { const l = localStorage.getItem(LANG_KEY); return LANGS.includes(l) ? l : "en"; } catch (e) { return "en"; } },
  setLang(l) { try { localStorage.setItem(LANG_KEY, l); } catch (e) {} }
};

const state = {
  tab: "roots", cat: { roots: "All", poses: "All", sun: "Classical (12 steps)", prana: "All" }, sheetSection: "roots",
  dir: "san", lang: store.lang(), hideKnown: false, deck: [], i: 0,
  known: store.load(), flipped: false, overviewOpen: true
};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const u = () => UI[state.lang];
const fmt = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
const li = () => L_INDEX[state.lang];
const tabCards = () => TABS[state.tab].cards.filter(d => state.cat[state.tab] === "All" || d.cat === state.cat[state.tab]);
const breathClass = b => /^exhale/i.test(b) ? "breath ex" : "breath";
const breathText = b => u().breath[b] || b;
const ltr = s => `<span class="ltr">${esc(s)}</span>`;

/* Text in the selected language */
function meaningOf(d) { return d.m[state.lang]; }
function foundText(d) {
  const l = state.lang;
  if (d.tab === "sun") return l === "en" ? d.found : SUN_HOW[d.cat + ":" + d.step][li()];
  if (d.kind === "how" || d.kind === "what") return l === "en" ? d.found : BREATH_HOW[d.root][li()];
  if (l === "en") return d.found;
  return FOUND_NEUTRAL[d.root] || d.found.replace(/\s*\([^)]*\)/g, "");
}
function musclesFor(d) {
  const key = MUSCLE_ALIAS[d.root] || d.root;
  return MUSCLES[key] ? MUSCLES[key][state.lang] : null;
}
function musclesHTML(d, compact) {
  const m = musclesFor(d);
  if (!m) return "";
  const L = MUSCLE_UI[state.lang];
  const parts = [];
  if (m[0]) parts.push(`<div class="mus-row"><span class="mus-tag st">${esc(L.stretches)}</span>${esc(m[0])}</div>`);
  if (m[1]) parts.push(`<div class="mus-row"><span class="mus-tag sg">${esc(L.strengthens)}</span>${esc(m[1])}</div>`);
  return compact ? parts.join("") : `<div class="muscles"><b>${esc(L.muscles)}</b>${parts.join("")}</div>`;
}
function chantFor(d) {
  if (d.tab !== "sun") return null;
  const L = LANGS.indexOf(state.lang);
  if (d.cat === "Classical (12 steps)" && SUN_MANTRAS[d.step - 1]) {
    const m = SUN_MANTRAS[d.step - 1];
    return { kind: CHANT_UI[state.lang].mantra, roman: m[0], dev: m[1], meaning: m[2][L] };
  }
  if (d.count) return { kind: CHANT_UI[state.lang].count, roman: d.count, dev: COUNT_DEV[d.step], meaning: String(d.step) };
  return null;
}
function chantHTML(d, big) {
  const c = chantFor(d);
  if (!c) return "";
  return `<div class="chant${big ? " big-chant" : ""}"><span class="chant-kind">${esc(c.kind)}</span><span class="chant-roman ltr">${esc(c.roman)}</span><span class="chant-dev" lang="sa">${esc(c.dev)}</span><span class="chant-mean">${esc(c.meaning)}</span></div>`;
}
/* Seated figure (side view) with optional highlight dots for the locks, and a nadi map */
function seatedSVG(spots, breath) {
  const pts = { jal: [63, 22], udd: [64, 40], mula: [61, 51] };
  const chinDown = spots.includes("jal");
  const head = chinDown ? '<circle cx="63" cy="15" r="5.5" class="fg-head"/>' : '<circle cx="60" cy="13" r="5.5" class="fg-head"/>';
  const dots = spots.map(k => `<circle cx="${pts[k][0]}" cy="${pts[k][1]}" r="4.2" class="fg-spot"/>`).join("");
  const waves = breath ? '<path d="M70 12q4 2 0 4M75 10q6 4 0 8" class="fg-breath"/>' : "";
  return `<svg class="figure" viewBox="0 0 120 80" aria-hidden="true"><line x1="20" y1="65.5" x2="100" y2="65.5" class="fg-ground"/><polyline points="60,19 60,51"/><polyline points="60,51 82,58 52,63"/><polyline points="60,26 71,42 80,56"/>${head}${waves}${dots}</svg>`;
}
function nadiSVG(focus) {
  const wave = sign => { let d = ""; for (let i = 0; i <= 40; i++) { const y = 148 - i * 3.1; const x = 60 + sign * 15 * Math.sin(i / 40 * Math.PI * 4); d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return d; };
  const cls = k => focus && focus !== k ? "nd dim" : "nd";
  return `<svg class="figure nadi-map" viewBox="0 0 120 160" aria-hidden="true">
    <circle cx="60" cy="16" r="10" class="fg-head"/>
    <path d="${wave(-1)} L52 20" class="${cls("ida")} nd-ida"/>
    <path d="${wave(1)} L68 20" class="${cls("pingala")} nd-pingala"/>
    <path d="M60 150 L60 6" class="${cls("sushumna")} nd-sushumna"/>
    <circle cx="52" cy="20" r="2.6" class="${cls("ida")} nd-ida-dot"/><circle cx="68" cy="20" r="2.6" class="${cls("pingala")} nd-pingala-dot"/></svg>`;
}
function figureFor(d) {
  if (d.tab === "prana") {
    if (d.cat === "Nadis & energy") return nadiSVG(d.root.toLowerCase());
    if (d.cat === "Bandhas (locks)") return seatedSVG({ "Mula Bandha": ["mula"], "Uddiyana Bandha": ["udd"], "Jalandhara Bandha": ["jal"], "Maha Bandha": ["jal", "udd", "mula"] }[d.root] || [], false);
    if (d.cat === "Breathing practices") return seatedSVG([], true);
    return "";
  }
  const map = FIG_FOR[d.tab];
  const key = map && map[d.root];
  return key ? FIGURES[key] : "";
}
function altHTML(d) {
  if (d.tab !== "sun" && d.tab !== "poses") return "";
  const alts = ALT_NAMES[d.root];
  if (!alts) return "";
  return `<div class="alt-names"><span>${esc(ALSO_UI[state.lang])}</span> <span class="ltr">${esc(alts.join(" · "))}</span></div>`;
}
const stepMark = d => (d.step === 0 || d.end) ? "•" : d.step;

function warnText(d) {
  if (!d.warn) return "";
  return state.lang === "en" ? d.warn : BREATH_WARN[d.root][li()];
}
function hookFor(root) {
  const l = state.lang;
  if (l === "en") return MNEMONICS[root] || "";
  return MN_TR[root] ? MN_TR[root][li()] : "";
}
function wordMeaning(w) {
  const r = ROOT_BY_KEY[w.toLowerCase()];
  if (r) return r.m[state.lang];
  const x = EXTRA_WORDS[w.toLowerCase()];
  return x ? x[LANGS.indexOf(state.lang)] : "";
}
function wordsText(words) {
  return words.split(" + ").map(part => {
    const w = part.replace(/\s*\(.*\)$/, "").trim();
    const m = wordMeaning(w);
    return m ? `${w} (${m})` : w;
  }).join(" + ");
}
function wordsHooks(words) {
  const items = [];
  words.split(" + ").forEach(part => {
    const w = part.replace(/\s*\(.*\)$/, "").trim();
    const r = ROOT_BY_KEY[w.toLowerCase()];
    if (!r || r.root === "asana") return;
    const h = hookFor(r.root);
    if (h) items.push(`<li><span class="w ltr">${esc(r.root)}</span>: ${esc(h)}</li>`);
  });
  return items;
}

/* ---------- Static interface text ---------- */
/* ---------- Light / dark switch ---------- */
const THEME_KEY = "yoga-roots-theme-v1";
const THEME_UI = {
  en: { dark: "Dark mode", light: "Light mode" },
  fr: { dark: "Mode sombre", light: "Mode clair" },
  de: { dark: "Dunkelmodus", light: "Hellmodus" },
  es: { dark: "Modo oscuro", light: "Modo claro" },
  ar: { dark: "الوضع الداكن", light: "الوضع الفاتح" },
  ne: { dark: "अँध्यारो मोड", light: "उज्यालो मोड" }
};
function isDark() { return document.documentElement.dataset.theme === "dark"; }
function labelTheme() {
  const t = THEME_UI[state.lang] || THEME_UI.en;
  const next = isDark() ? t.light : t.dark;   // the button names what it switches to
  $("themeLabel").textContent = next;
  $("themeToggle").setAttribute("aria-label", next);
  $("themeToggle").title = next;
}
function initTheme() {
  $("themeToggle").onclick = () => {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    labelTheme();
  };
  // Until someone presses the button, follow the phone or computer setting
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
    let saved = null; try { saved = localStorage.getItem(THEME_KEY); } catch (err) {}
    if (!saved) { document.documentElement.dataset.theme = e.matches ? "dark" : "light"; labelTheme(); }
  });
}

function applyUI() {
  const t = u();
  document.documentElement.lang = state.lang;
  document.body.dataset.lang = state.lang;
  document.body.dir = state.lang === "ar" ? "rtl" : "ltr";
  $("tEyebrow").textContent = t.eyebrow;
  $("tTitle").textContent = t.title;
  document.title = t.title;
  $("tSub1").textContent = t.sub1;
  $("tSub2").innerHTML = `<span class="ltr">Adho + Mukha + Svana + Asana</span> = ${esc(t.sub2.split("= ")[1])}`;
  document.querySelectorAll(".tab").forEach(b => b.querySelector(".tab-label").textContent = b.dataset.tab === "sheet" ? SHEET_UI[state.lang].tab : b.dataset.tab === "prana" ? PRANA_UI[state.lang].tab : t.tabs[b.dataset.tab]);
  $("tLang").textContent = t.lang;
  $("dirSan").textContent = t.dirSan;
  $("dirEng").textContent = t.dirEng;
  $("shuffle").textContent = t.shuffle;
  $("inOrder").textContent = t.inOrder;
  $("tHideKnown").textContent = t.hideKnown;
  $("footer").innerHTML = t.footer.map(esc).join("<br>");
  document.querySelectorAll("#langSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === state.lang));
  labelTheme();
}

function buildLangSeg() {
  $("langSeg").innerHTML = LANGS.map(l => `<button data-lang="${l}" lang="${l}">${LANG_BUTTON[l]}</button>`).join("");
  document.querySelectorAll("#langSeg button").forEach(b => {
    b.onclick = () => { state.lang = b.dataset.lang; store.setLang(state.lang); refreshAll(); };
  });
}

/* ---------- Card stage ---------- */
function stageHTML() {
  const t = u();
  return `
    <div class="scene">
      <div class="card" id="card" tabindex="0" role="button" aria-label="Flashcard">
        <div class="face front"><span class="cat" id="fCat"></span><span class="known-badge" id="kb1"></span><div id="frontBody"></div><span class="hint" id="tHint"></span></div>
        <div class="face back"><span class="cat" id="bCat"></span><span class="known-badge" id="kb2"></span><div id="backBody"></div></div>
      </div>
    </div>
    <div class="controls">
      <button class="btn know" id="know"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg><span id="knowLbl"></span></button>
      <button class="btn learning" id="learning"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/></svg><span id="learningLbl"></span></button>
      <span class="controls-spacer"></span>
      <button class="btn icon" id="prev" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>
      <button class="btn icon" id="next" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button>
    </div>
    <div class="keys" id="tKeys"></div>`;
}

function wireStage() {
  $("card").onclick = () => setFlip(!state.flipped);
  $("prev").onclick = () => move(-1);
  $("next").onclick = () => move(1);
  $("know").onclick = () => mark(true);
  $("learning").onclick = () => mark(false);
  let sx = null;
  $("card").addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  $("card").addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) { e.preventDefault(); move(dx < 0 ? 1 : -1); }
    sx = null;
  });
}

function meaningHTML(d) {
  const l = state.lang;
  return `<div class="meaning" lang="${l}"${l === "ar" ? ' dir="rtl"' : ""}>${esc(meaningOf(d))}</div>`;
}

function buildDeck(shuffle) {
  let deck = tabCards();
  if (state.hideKnown) deck = deck.filter(d => !state.known.has(d.id));
  if (shuffle) {
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  }
  state.deck = deck;
  state.i = 0;
  render();
}

function setFlip(v) { state.flipped = v; const c = $("card"); if (c) c.classList.toggle("flipped", v); }

function render() {
  const t = u();
  const total = tabCards();
  const knownHere = total.filter(d => state.known.has(d.id)).length;
  $("bar").style.width = total.length ? (knownHere / total.length * 100) + "%" : "0%";
  $("knownCount").textContent = fmt(t.known, { k: knownHere, n: total.length });

  if (!state.deck.length) {
    $("count").textContent = "";
    $("stage").innerHTML = `<div class="done"><h2>${esc(t.doneTitle)}</h2><p>${esc(t.doneText)}</p><button class="btn" id="resetSet">${esc(t.doneBtn)}</button></div>`;
    $("resetSet").onclick = () => { total.forEach(d => state.known.delete(d.id)); store.save(state.known); buildDeck(false); };
    return;
  }
  if (!$("card")) { $("stage").innerHTML = stageHTML(); wireStage(); }
  $("tHint").textContent = t.hint;
  $("kb1").textContent = $("kb2").textContent = t.knownBadge;
  $("learningLbl").textContent = t.learning;
  $("knowLbl").textContent = t.know;
  $("tKeys").innerHTML = `<kbd>Space</kbd> ${esc(t.keys[0])} · <kbd>←</kbd> <kbd>→</kbd> ${esc(t.keys[1])} · <kbd>K</kbd> ${esc(t.keys[2])} · <kbd>L</kbd> ${esc(t.keys[3])}`;

  const d = state.deck[state.i];
  $("count").textContent = fmt(t.card, { i: state.i + 1, n: state.deck.length });
  setFlip(false);
  let label = catName(d.cat, state.lang);
  if (d.tab === "sun") {
    const n = SUN_CARDS.filter(x => x.cat === d.cat && x.step > 0 && !x.end).length;
    label += " · " + (d.step === 0 ? t.start : d.end ? MUSCLE_UI[state.lang].end : fmt(t.step, { s: d.step, n })) + (d.count ? " · " + d.count : "");
  }
  $("fCat").textContent = $("bCat").textContent = label;
  $("card").classList.toggle("is-known", state.known.has(d.id));
  $("know").classList.toggle("on", state.known.has(d.id));

  const breath = d.breath ? `<div><span class="${breathClass(d.breath)}">${esc(breathText(d.breath))}</span></div>` : "";
  const fig = figureFor(d) ? `<div class="fig-wrap">${figureFor(d)}</div>` : "";
  const sanskrit = `<div class="big ltr">${esc(d.root)}</div><div class="deva" lang="sa">${esc(d.dev)}</div><div class="say ltr">${esc(d.say)}</div>`;

  // Detail block: found in / how to do it / word by word
  let detail = "";
  if (d.tab === "roots" || d.tab === "prana") {
    detail = `<div class="found"><b>${esc(d.kind === "how" ? t.how : d.kind === "what" ? PRANA_UI[state.lang].what : t.foundIn)}</b>${esc(foundText(d))}${d.warn ? `<span class="warn">${esc(warnText(d))}</span>` : ""}</div>`;
    const h = hookFor(d.root);
    if (h) detail += `<div class="hooks"><b>${esc(t.hook)}</b>${esc(h)}</div>`;
  } else if (d.tab === "poses") {
    detail = `<div class="found"><b>${esc(t.words)}</b><span class="ltr-words">${esc(wordsText(d.words))}</span></div>`;
    const hs = wordsHooks(d.words);
    if (hs.length) detail += `<div class="hooks"><b>${esc(t.hooks)}</b><ul>${hs.join("")}</ul></div>`;
  } else {
    detail = chantHTML(d, false) + `<div class="found"><b>${esc(t.howMove)}</b>${esc(foundText(d))}</div>` + musclesHTML(d);
    if (d.words) detail += `<div class="found"><b>${esc(t.words)}</b>${esc(wordsText(d.words))}</div>`;
    const sh = d.words ? wordsHooks(d.words) : [];
    if (sh.length) detail += `<div class="hooks"><b>${esc(t.hooks)}</b><ul>${sh.join("")}</ul></div>`;
  }

  if (state.dir === "san") {
    $("frontBody").innerHTML = fig + sanskrit + altHTML(d) + breath + chantHTML(d, true);
    $("backBody").innerHTML = meaningHTML(d) + `<div class="root-small">${ltr(d.root)} · <span class="d">${esc(d.dev)}</span> · ${ltr(d.say)}</div>` + breath + detail;
  } else {
    $("frontBody").innerHTML = fig + meaningHTML(d) + breath + chantHTML(d, true);
    $("backBody").innerHTML = sanskrit + altHTML(d) + breath + detail;
  }
}

function move(step) {
  if (!state.deck.length) return;
  state.i = (state.i + step + state.deck.length) % state.deck.length;
  render();
}

function mark(isKnown) {
  const d = state.deck[state.i];
  if (!d) return;
  if (isKnown) state.known.add(d.id); else state.known.delete(d.id);
  store.save(state.known);
  if (state.hideKnown && isKnown) {
    state.deck.splice(state.i, 1);
    if (state.i >= state.deck.length) state.i = 0;
    render();
  } else {
    move(1);
  }
}

/* ---------- Sun Salutation overview (one card with every step) ---------- */
function buildPranaOverview() {
  const P = PRANA_UI[state.lang];
  const t = u();
  $("overviewWrap").innerHTML = `
    <button class="ghost overview-toggle" id="ovToggle" aria-expanded="${state.overviewOpen}">${esc((state.overviewOpen ? "− " : "+ ") + P.title)}</button>
    ${state.overviewOpen ? `
    <div class="overview prana-map">
      <div class="overview-head"><h2>${esc(P.title)}</h2></div>
      <div class="map-grid">
        <div class="map-col">
          <div class="map-fig tall">${nadiSVG("")}</div>
          <div><h3>${esc(P.nadisTitle)}</h3>
            <ul class="legend">
              <li><span class="sw sw-ida"></span><b class="ltr">Ida</b> ${esc(P.ida)}</li>
              <li><span class="sw sw-pingala"></span><b class="ltr">Pingala</b> ${esc(P.pingala)}</li>
              <li><span class="sw sw-sushumna"></span><b class="ltr">Sushumna</b> ${esc(P.sushumna)}</li>
            </ul></div>
        </div>
        <div class="map-col">
          <div class="map-fig">${seatedSVG(["jal", "udd", "mula"], false)}</div>
          <div><h3>${esc(P.bandhasTitle)}</h3>
            <ul class="legend">
              <li><span class="sw sw-spot"></span><b class="ltr">Jalandhara</b> ${esc(P.jal)}</li>
              <li><span class="sw sw-spot"></span><b class="ltr">Uddiyana</b> ${esc(P.udd)}</li>
              <li><span class="sw sw-spot"></span><b class="ltr">Mula</b> ${esc(P.mula)}</li>
            </ul></div>
        </div>
      </div>
      <p class="map-note">${esc(P.note)}</p>
    </div>` : ""}`;
  $("ovToggle").onclick = () => { state.overviewOpen = !state.overviewOpen; buildPranaOverview(); };
}

function buildOverview() {
  const wrap = $("overviewWrap");
  if (state.tab === "prana") { buildPranaOverview(); return; }
  if (state.tab !== "sun") { wrap.innerHTML = ""; return; }
  const t = u();
  const seq = state.cat.sun;
  const steps = SUN_CARDS.filter(d => d.cat === seq);
  const l = state.lang;
  const trick = l === "en" ? SEQ_MNEMONIC[seq] : SEQ_MN_TR[seq][li()];
  wrap.innerHTML = `
    <button class="ghost overview-toggle" id="ovToggle" aria-expanded="${state.overviewOpen}">${esc(state.overviewOpen ? t.hideSeq : t.showSeq)}</button>
    ${state.overviewOpen ? `
    <div class="overview">
      <div class="overview-head"><h2>${esc(catName(seq, l))}</h2><span class="note">${esc(t.tapStep)}</span></div>
      <div class="seq-trick"><b>${esc(t.hook)}</b>${esc(trick)}</div>
      ${seq === "Classical (12 steps)" ? `<div class="seq-trick mantra-trick"><b>${esc(PRANA_UI[l].mantraOrder)}</b>${esc(PRANA_UI[l].syllables)} <span class="ltr syl">${esc(MANTRA_SYLLABLES)}</span>${l === "en" ? `<br>${esc(MANTRA_ACROSTIC)}` : ""}</div>` : ""}
      <ol class="steps">
        ${steps.map(d => `
          <li data-id="${esc(d.id)}">
            <span class="n">${stepMark(d)}</span>
            <span class="ov-main">${figureFor(d) ? `<span class="ov-fig">${figureFor(d)}</span>` : ""}<span><span class="nm ltr">${esc(d.root)}</span>${chantFor(d) ? `<span class="cnt ltr">${esc(chantFor(d).roman)}</span>` : ""}<span class="en" lang="${l}">${esc(meaningOf(d))}</span></span></span>
            <span class="${breathClass(d.breath)}">${esc(breathText(d.breath))}</span>
          </li>`).join("")}
      </ol>
    </div>` : ""}`;
  $("ovToggle").onclick = () => { state.overviewOpen = !state.overviewOpen; buildOverview(); };
  wrap.querySelectorAll(".steps li").forEach(item => item.onclick = () => {
    const idx = state.deck.findIndex(d => d.id === item.dataset.id);
    if (idx >= 0) { state.i = idx; render(); $("stage").scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
}

/* ---------- Chips, tabs, controls ---------- */
/* Category chips are drawn as round "stories": a ring, an initial, and a label underneath */
function storyChip(label, initial, pressed, isNew) {
  const b = document.createElement("button");
  b.className = "chip story" + (isNew ? " new" : "");
  b.setAttribute("aria-pressed", pressed);
  b.innerHTML = `<span class="story-ring"><span class="story-face">${esc(initial)}</span></span><span class="story-label">${esc(label)}</span>`;
  return b;
}
const initialOf = s => (s.trim().replace(/^ال/, "").match(/[\p{L}\p{N}][\p{M}]*/u) || ["•"])[0];

function buildChips() {
  if (state.tab === "sheet") {
    $("chips").innerHTML = "";
    ["roots", "poses", "sun", "prana"].forEach(sec => {
      const secName = sec === "prana" ? PRANA_UI[state.lang].tab : u().tabs[sec];
      const b = storyChip(secName, initialOf(secName), sec === state.sheetSection, false);
      b.onclick = () => { state.sheetSection = sec; buildChips(); buildSheet(); };
      $("chips").appendChild(b);
    });
    return;
  }
  const t = TABS[state.tab];
  $("chips").innerHTML = "";
  t.cats.forEach(c => {
    const label = c === "All" ? `${u().all} · ${t.cards.length}` : catName(c, state.lang);
    const b = storyChip(label, c === "All" ? "ॐ" : initialOf(catName(c, state.lang)), c === state.cat[state.tab], t.newCats.has(c));
    b.dataset.new = { en: "new", fr: "nouveau", de: "neu", es: "nuevo", ar: "جديد", ne: "नयाँ" }[state.lang];
    b.onclick = () => {
      state.cat[state.tab] = c;
      $("chips").querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
      buildDeck(false); buildOverview();
    };
    $("chips").appendChild(b);
  });
}

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".tab").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === tab));
  const isSheet = tab === "sheet";
  $("studyArea").hidden = isSheet;
  $("sheet").hidden = !isSheet;
  buildChips();
  if (isSheet) { buildSheet(); return; }
  buildDeck(false); buildOverview();
}
document.querySelectorAll(".tab").forEach(b => b.onclick = () => setTab(b.dataset.tab));

function refreshAll() {
  applyUI();
  $("stage").innerHTML = "";
  buildChips();
  if (state.tab === "sheet") { buildSheet(); return; }
  render(); buildOverview();
}

$("dirSan").onclick = () => { state.dir = "san"; $("dirSan").setAttribute("aria-pressed", true); $("dirEng").setAttribute("aria-pressed", false); render(); };
$("dirEng").onclick = () => { state.dir = "eng"; $("dirEng").setAttribute("aria-pressed", true); $("dirSan").setAttribute("aria-pressed", false); render(); };
$("shuffle").onclick = () => buildDeck(true);
$("inOrder").onclick = () => buildDeck(false);
$("hideKnown").onchange = e => { state.hideKnown = e.target.checked; buildDeck(false); };

document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || !$("card")) return;
  if (e.key === " " || e.key === "Enter") { if (e.target.closest && e.target.closest("button")) return; e.preventDefault(); setFlip(!state.flipped); }
  else if (e.key === "ArrowRight") move(state.lang === "ar" ? -1 : 1);
  else if (e.key === "ArrowLeft") move(state.lang === "ar" ? 1 : -1);
  else if (e.key.toLowerCase() === "k") mark(true);
  else if (e.key.toLowerCase() === "l") mark(false);
});

/* ---------- Cheat sheet tab: readable tables in the selected language ---------- */
function buildSheet() {
  const t = u();
  const sh = SHEET_UI[state.lang];
  const l = state.lang;
  const sec = state.sheetSection;
  const tb = TABS[sec];
  const groups = tb.cats.filter(c => c !== "All");
  const isSun = sec === "sun";
  const lastHeadFor = g => sec === "poses" ? t.words : (isSun ? t.howMove : ((g === "Breathing practices" || g === "Bandhas (locks)") ? t.how : g === "Nadis & energy" ? PRANA_UI[l].what : t.foundIn));
  const decodeParts = ["parivrtta", "ardha", "chandra", "asana"].map(w => `${w} (${wordMeaning(w)})`).join(" + ");

  const tables = groups.map(g => {
    const rows = tb.cards.filter(d => d.cat === g);
    const last = lastHeadFor(g);
    if (isSun) {
      return `
      <h3>${esc(catName(g, l))}</h3>
      <div class="tbl"><table class="sheet-table sun-table">
        <thead><tr><th>#</th><th>${esc(t.colSanskrit)}</th><th>${esc(t.colMeaning)} · ${esc(t.colBreath)}</th><th>${esc(last)} · ${esc(MUSCLE_UI[l].muscles)}</th></tr></thead>
        <tbody>${rows.map(d => `
          <tr>
            <td data-label="#">${stepMark(d)}</td>
            <td class="r">${figureFor(d) ? `<span class="sheet-fig">${figureFor(d)}</span>` : ""}<span class="ltr">${esc(d.root)}</span><span class="d" lang="sa">${esc(d.dev)}</span><span class="say-sm ltr">${esc(d.say)}</span>${ALT_NAMES[d.root] ? `<span class="sheet-alt">${esc(ALSO_UI[l])}: <span class="ltr">${esc(ALT_NAMES[d.root].join(" · "))}</span></span>` : ""}${chantFor(d) ? `<span class="sheet-chant"><span class="ltr">${esc(chantFor(d).roman)}</span><span lang="sa">${esc(chantFor(d).dev)}</span><span>${esc(chantFor(d).meaning)}</span></span>` : ""}</td>
            <td data-label="${esc(t.colMeaning)}" lang="${l}">${esc(meaningOf(d))}<div><span class="${breathClass(d.breath)}">${esc(breathText(d.breath))}</span></div></td>
            <td data-label="${esc(last)}">${esc(foundText(d))}<div class="mus-cell">${musclesHTML(d, true)}</div></td>
          </tr>`).join("")}
        </tbody>
      </table></div>`;
    }
    return `
      <h3>${esc(catName(g, l))}</h3>
      <div class="tbl"><table class="sheet-table">
        <thead><tr><th>${esc(t.colSanskrit)}</th><th>${esc(t.colSay)}</th><th>${esc(t.colMeaning)}</th><th>${esc(last)}</th></tr></thead>
        <tbody>${rows.map(d => `
          <tr>
            <td class="r"><span class="ltr">${esc(d.root)}</span><span class="d" lang="sa">${esc(d.dev)}</span></td>
            <td class="s" data-label="${esc(t.colSay)}"><span class="ltr">${esc(d.say)}</span></td>
            <td data-label="${esc(t.colMeaning)}" lang="${l}">${esc(meaningOf(d))}</td>
            <td data-label="${esc(last)}">${esc(sec === "poses" ? wordsText(d.words) : foundText(d))}${d.warn ? `<br><span class="warn">${esc(warnText(d))}</span>` : ""}</td>
          </tr>`).join("")}
        </tbody>
      </table></div>`;
  }).join("");

  $("sheet").innerHTML = `
    <div class="sheet-wrap sheet">
      <div class="sheet-head">
        <h2>${esc(sec === "prana" ? PRANA_UI[l].tab : t.tabs[sec])}</h2>
        <button class="ghost sheet-print" id="printSheet">${esc(sh.print)}</button>
      </div>
      <p class="sheet-lead">${esc(sh.lead)}</p>
      <div class="sheet-tips"><b>${esc(sh.tipsTitle)}</b><ul>${sh.tips.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      ${tables}
      ${sec === "roots" ? `<div class="sheet-decode"><b>${esc(sh.decode)}</b><span class="ltr">Parivrtta Ardha Chandrasana</span> = ${esc(decodeParts)} = ${esc(sh.decodeName)}</div>` : ""}
      ${isSun ? `<div class="sheet-decode"><b>${esc(t.hook)}</b>${esc(l === "en" ? SEQ_MNEMONIC["Classical (12 steps)"] : SEQ_MN_TR["Classical (12 steps)"][li()])}<br><br>${esc(l === "en" ? SEQ_MNEMONIC["Sun Salutation A (Ashtanga)"] : SEQ_MN_TR["Sun Salutation A (Ashtanga)"][li()])}</div>` : ""}
    </div>`;
  $("printSheet").onclick = () => window.print();
}

buildLangSeg();
initTheme();
applyUI();
setTab("roots");
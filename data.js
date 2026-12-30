const split=s=>s.split('|'), rooms=split('Engineering Lab|Discovery Room|Art Atelier|Fashion Studio|Library|Dojo|Creative Kitchen|Hall of Achievements|Garden of Dreams|Nerdy Girl Club|Letter Room|Secret Chamber|Wardrobe|My Story|My Different Selves|My Universe|Skill Tree|Collection Book|Settings|My Creations')
const desc=[
'L3 Computer Science · Akli Mohand Oulhadj University of Bouira, Algeria. I want to pursue a master’s in AI.\nC · Python · Java · JavaScript · PHP · SQL · HTML · CSS\nVisual Studio Code · Antigravity · Figma · Canva · CapCut\nLearning app and advanced web development, robotics, electronics, UI/UX and graphic design.',
'From artificial intelligence and advanced mathematics to quantum physics, robotics and electronics. What could I invent by combining these interests?',
'AyaArt on Instagram and TikTok · Pencil and anime drawings, painting, beautiful handwriting and calligraphy. I love sharing the process through tutorials and aesthetic videos with Figma, Canva and CapCut.',
'I’m developing a clothing brand and learning sewing and crochet. This is where I collect silhouettes, outfits and makeup ideas.',
'I speak English, French, Tamazight and Arabic. I’m learning Spanish and teaching English to primary school pupils in person.\nAFAQ Scientific Club · Electronics Fundamentals Workshop, Chill and Chat in English, academic collaboration and university group presentations.',
'Seven years of karate, multiple competitions and victories, and progress toward brown belt. I enjoy the gym too. Discipline means showing up for the next practice.',
'I love making layer cakes. A place for flavors, sketches and the next celebration.',
'Every skill deserves a little ceremony. Here are some of the things I’m proud of.',
'What I hope to grow, one small step at a time.',
'Welcome to the Nerdy Girl Club. Where curiosity is celebrated, intelligence is beautiful, and there is always something new to learn.',
'AyaArt · Instagram and TikTok. Contact details can be added here.',
'My private desk · Saved in this browser, without encryption.',
'Choose a look for Pixel Aya. Visit more rooms to discover new outfits.',
'I’m an engineer in the making, an artist by passion and a creator by nature. I want to build things that help people, keep learning and make space for every side of myself.',
'One girl. Infinite possibilities.','Choose a little world to step inside.','My curiosity has no final destination.','Collecting knowledge like little treasures.','Changes stay in this browser. Export a full backup before moving the folder.','With great talent comes great creations.']
const looks=split('Pink study|Scientist|Artist|Fashion|Teacher|Karate|Baker|Entrepreneur|Dreamer|Study|Wizard|Superhero|Sleepy|Cozy sweater|Programmer|Celebration')
const tools=['Projects','Research interests','Artworks|Videos|Process|Future creations','Mood board|Outfits|Makeup|Sewing|Crochet|Designs|Brand plans|Ideas','Teaching|Resources|Lessons|Teaching achievements','Competitions|Training','Cakes|Recipes|Baking ideas|Future cakes','Achievements','Dreams','Planner|Notebooks|Books|Knowledge|Sessions','Contacts','Journal|Vision board|Goals|Roadmap|Tasks|Inventions|Books|Private awards|Research', '', 'Timeline','','','Skills','','','Projects|Artworks|Videos|Designs|Cakes']
const privateKeys=split(tools[11]+'|'+tools[9]+'|Brand plans|Ideas')
const fields={
 Projects:'Status|Technologies|GitHub',Skills:'State|Related skills|Resources|Checklist',Timeline:'Status',Contacts:'Address',Planner:'Subject|Type|Priority|Deadline|Status',Books:'Author|Rating|Progress|Reading goal|Quotation|Status',Notebooks:'Subject',Journal:'Mood',Goals:'Priority|Deadline|Progress|Checklist|Status',Roadmap:'Subject|Resources|Checklist|Progress|Status',Tasks:'Project|Priority|Deadline|Checklist|Status',Inventions:'Stage|Applications|Research links',Research:'Questions|Hypothesis|Observations|Experiments|References|Findings|Open questions',Dreams:'Progress|Status',Sessions:'Subject|Minutes',Achievements:'Badge','Private awards':'Badge',Sewing:'Status|Checklist',Crochet:'Status|Checklist',Recipes:'Ingredients|Steps'}
const options={Status:'To do|In progress|Completed|Future|Unspecified',State:'Unspecified|Interested|Currently learning|Practicing|Confident|Advanced',Priority:'Normal|High|Low',Mood:'Calm|Happy|Curious|Tired|Sad|Excited',Type:'Assignment|Exam|Subject|Learning goal'}
const profile={Name:'Aya Mahamdi',Age:"",Location:'Algeria',Introduction:'I’m Aya Mahamdi, a computer science student, artist and lifelong learner.',Subtitle:'The Art of Wanting to Learn Everything',Motto:'With great talent comes great creations.',Signature:'Beauty & Brains',Tagline:'Romanticizing Nerding',Education:'Baccalaureate · Technical Mathematics, chemistry-related specialization. L3 Computer Science at the University of Bouira.'}
function defaults(){
let lists={};tools.filter(Boolean).flatMap(split).forEach(k=>lists[k]=[])
function seed(k,s,extra={}){lists[k]=split(s).map(Title=>({Title,...extra}))}
seed('Projects','Linux Processes and Threads|University Absence Tracker|Hotel Reservation System|Business Websites|Future Creations')
lists.Projects.forEach((r,i)=>Object.assign(r,{Notes:['Independent operating systems project · 5–6 days. A concurrent coach ticket reservation simulator for three agencies.','A personal webpage for tracking university TD and TP absences.','Managing hotel reservations.','Webpages created for businesses.','Upcoming applications, inventions and discoveries.'][i],Status:i===0?'Completed':i===4?'Future':'Unspecified',...(i?{}:{linux:true,Technologies:'C · POSIX threads · GCC · Linux'})}))
seed('Contacts','Email|GitHub|Instagram|TikTok|LinkedIn|Other')
seed('Achievements','Baccalaureate|Computer science studies|Four languages|Seven years of karate|Karate competition victories|Electronics Fundamentals Workshop certificate|Independent Linux project|Artistic development|Teaching English|Selling handmade jewelry as a child')
seed('Skills','Computer science|Programming|Artificial intelligence|Mathematics|Scientific exploration|Robotics|Electronics|Web development|Application development|UI/UX|Graphic design|Art|Languages|Teaching|Entrepreneurship|Fashion|Athletics|Personal development',{State:'Unspecified'})
seed('Dreams','Master’s in artificial intelligence|Advanced mathematics|Quantum physics|Scientific discoveries|Technological inventions|Applications and websites|Launch my clothing brand|Financial independence|Travel the world|Help people in need|Become independent, accomplished and kind|Lifelong learning|Create meaningful things',{Status:'Future'})
seed('Timeline','Childhood creativity|Selling handmade jewelry|Karate journey|Baccalaureate|Computer science at Bouira|AFAQ Scientific Club|English teaching|AyaArt|Independent technical projects|Developing a clothing brand')
lists.Timeline.push(...[0,3,4,6,8,10].map(i=>({...lists.Dreams[i]})))
return {version:1,profile:{...profile},desc:[...desc],lists,lang:0,theme:0,visited:[],found:[],look:0,acc:[],mode:0,times:[25,5,15],avatars:{}}}
const translations={}
function localize(keys,fr,ar){keys.forEach((k,i)=>translations[k]=[split(fr)[i],split(ar)[i]])}
localize(rooms,"Laboratoire informatique|Salle des découvertes|Atelier d’art|Studio de mode|Bibliothèque|Dojo|Cuisine créative|Galerie des réussites|Jardin des rêves|Club des étudiantes|Correspondance|Chambre secrète|Dressing|Mon histoire|Mes facettes|Mon univers|Arbre des compétences|Album de collection|Réglages|Mes créations","مختبر الهندسة|غرفة الاكتشاف|مرسم الفن|استوديو الأزياء|المكتبة|قاعة الكاراتيه|المطبخ الإبداعي|قاعة الإنجازات|حديقة الأحلام|نادي الدراسة|غرفة الرسائل|الغرفة السرية|خزانة الملابس|قصتي|جوانب شخصيتي|عالمي|شجرة المهارات|دفتر المقتنيات|الإعدادات|إبداعاتي")
localize(Object.values(profile).slice(3),"Je suis Aya Mahamdi, étudiante en informatique, artiste et éternelle apprentie.|L’art de vouloir tout apprendre|De grands talents naissent de grandes créations.|Beauté et intelligence|Le charme des études|Baccalauréat en mathématiques techniques, spécialité liée à la chimie, 15/20. L3 informatique à l’Université de Bouira.","أنا آية محامدي، طالبة إعلام آلي وفنانة أحب التعلّم مدى الحياة.|فن الرغبة في تعلّم كل شيء|من الموهبة العظيمة تولد إبداعات عظيمة.|الجمال والذكاء|سحر الدراسة|بكالوريا تقني رياضي، تخصص مرتبط بالكيمياء، بمعدل 15/20. السنة الثالثة إعلام آلي بجامعة البويرة.")
localize(desc,"L3 informatique à l’Université Akli Mohand Oulhadj de Bouira. Mon objectif est un master en IA. C, Python, Java, JavaScript, PHP, SQL, HTML et CSS. Je découvre aussi la robotique, l’électronique et le design.|Intelligence artificielle, mathématiques, physique quantique, robotique et électronique. Que pourrais-je inventer en les associant ?|AyaArt sur Instagram et TikTok. Dessin au crayon, mangas, peinture et calligraphie. Tutoriels et vidéos avec Figma, Canva et CapCut.|Je développe une marque de vêtements et j’apprends la couture et le crochet.|Je parle anglais, français, tamazight et arabe. J’apprends l’espagnol et j’enseigne l’anglais en présentiel au primaire. Club scientifique AFAQ, atelier d’électronique, Chill and Chat et exposés en groupe.|Sept ans de karaté, des compétitions et des victoires. Je progresse vers la ceinture marron et j’aime aussi la salle de sport.|J’adore préparer des gâteaux à étages.|Chaque compétence mérite une fête.|Mes ambitions, un petit pas à la fois.|Bienvenue au club. Ici, la curiosité est célébrée et il y a toujours quelque chose à apprendre.|AyaArt sur Instagram et TikTok. Ajoutez vos coordonnées ici.|Mon bureau privé, enregistré dans ce navigateur sans chiffrement.|Choisissez une tenue et explorez pour en débloquer d’autres.|Ingénieure en devenir, artiste par passion et créatrice par nature. Je veux aider les autres et continuer à apprendre.|Une fille. Une infinité de possibilités.|Choisissez un monde à explorer.|Ma curiosité ne connaît pas de limites.|Des connaissances comme de petits trésors.|Les modifications restent dans ce navigateur. Exportez une sauvegarde avant de déplacer le dossier.|De grands talents naissent de grandes créations.","السنة الثالثة إعلام آلي بجامعة أكلي محند أولحاج بالبويرة. أطمح إلى ماستر في الذكاء الاصطناعي. أتعلم تطوير التطبيقات والويب والروبوتات والإلكترونيات والتصميم.|الذكاء الاصطناعي والرياضيات وفيزياء الكم والروبوتات والإلكترونيات. ماذا يمكنني ابتكاره بالجمع بينها؟|AyaArt على إنستغرام وتيك توك. الرسم بالقلم والأنمي والتلوين والخط والشروحات المصورة.|أطوّر علامة ملابس وأتعلّم الخياطة والكروشيه.|أتحدث الإنجليزية والفرنسية والأمازيغية والعربية وأتعلم الإسبانية. أدرّس الإنجليزية حضورياً لتلاميذ الابتدائي. أشارك في النادي العلمي آفاق وورشة أساسيات الإلكترونيات وجلسات المحادثة والعروض الجماعية.|سبع سنوات من الكاراتيه ومشاركات وانتصارات في مسابقات وتقدم نحو الحزام البني. أحب قاعة الرياضة أيضاً.|أحب صنع الكعك متعدد الطبقات.|كل مهارة تستحق الاحتفال.|أحلامي تكبر خطوة بخطوة.|مرحباً في نادي الدراسة، حيث نحتفي بالفضول ونجد دائماً شيئاً جديداً نتعلمه.|AyaArt على إنستغرام وتيك توك. أضيفي بيانات التواصل هنا.|مكتبي الخاص محفوظ في هذا المتصفح دون تشفير.|اختاري إطلالة واكتشفي المزيد بزيارة الغرف.|مهندسة في طور التكوين وفنانة بالشغف ومبدعة بطبعي. أريد مساعدة الناس ومواصلة التعلم.|فتاة واحدة وإمكانات لا حدود لها.|اختاري عالماً لاستكشافه.|فضولي لا حدود له.|أجمع المعرفة مثل الكنوز الصغيرة.|التعديلات محفوظة في هذا المتصفح. صدّري نسخة احتياطية قبل نقل المجلد.|من الموهبة العظيمة تولد إبداعات عظيمة.")
for(let line of `Home|Accueil|الرئيسية
Universe|Univers|العالم
Creations|Créations|الإبداعات
Study Club|Club d’études|نادي الدراسة
Welcome to my universe|Bienvenue dans mon univers|مرحباً بكم في عالمي
Explore My Universe|Explorer mon univers|استكشاف عالمي
Open My Story|Lire mon histoire|قراءة قصتي
Little corners of my world|Les petits coins de mon univers|زوايا من عالمي
Enter AyaVerse|Entrer dans AyaVerse|دخول عالمي
Skip intro|Passer|تخطي
Theme|Thème|المظهر
Close|Fermer|إغلاق
Menu|Menu|القائمة
Edit|Modifier|تعديل
Add|Ajouter|إضافة
Delete|Supprimer|حذف
Save|Enregistrer|حفظ
Saved|Enregistré|تم الحفظ
Cancel|Annuler|إلغاء
Search|Rechercher|بحث
All|Tout|الكل
Projects|Projets|المشاريع
Artworks|Œuvres|الأعمال الفنية
Videos|Vidéos|الفيديوهات
Teaching|Enseignement|التدريس
Resources|Ressources|الموارد
Lessons|Leçons|الدروس
Cakes|Gâteaux|الكعك
Recipes|Recettes|الوصفات
Achievements|Réussites|الإنجازات
Dreams|Rêves|الأحلام
Timeline|Chronologie|المسار
Skills|Compétences|المهارات
Contacts|Contacts|التواصل
Journal|Journal|اليوميات
Vision board|Tableau de visualisation|لوحة الرؤية
Goals|Objectifs|الأهداف
Roadmap|Parcours|خطة التعلم
Tasks|Tâches|المهام
Inventions|Inventions|الاختراعات
Books|Livres|الكتب
Private awards|Distinctions privées|الجوائز الخاصة
Research|Recherche|البحث
Planner|Agenda|المفكرة
Notebooks|Carnets|الدفاتر
Knowledge|Connaissances|المعارف
Sessions|Séances|الجلسات
Short break|Pause courte|استراحة قصيرة
Long break|Pause longue|استراحة طويلة
Focus|Concentration|تركيز
Minutes|Minutes|دقائق
Start|Démarrer|ابدئي
Pause|Pause|إيقاف مؤقت
Resume|Reprendre|استئناف
Reset|Réinitialiser|إعادة ضبط
Current task|Tâche actuelle|المهمة الحالية
Subject|Matière|المادة
Today|Aujourd’hui|اليوم
Last 7 days|7 derniers jours|آخر سبعة أيام
Session complete|Séance terminée|انتهت الجلسة
Comeback|Reprise|العودة للدراسة
Title|Titre|العنوان
Date|Date|التاريخ
Category|Catégorie|الفئة
Tags|Étiquettes|الوسوم
Notes|Notes|ملاحظات
Status|Statut|الحالة
Priority|Priorité|الأولوية
Deadline|Échéance|الموعد النهائي
Progress|Progression|التقدم
Checklist|Liste|قائمة
To do|À faire|للتنفيذ
In progress|En cours|قيد الإنجاز
Completed|Terminé|مكتمل
Future|À venir|مستقبلي
Unspecified|Non précisé|غير محدد
Mood|Humeur|المزاج
Description|Description|الوصف
Profile|Profil|الملف الشخصي
Name|Nom|الاسم
Age|Âge|العمر
Location|Lieu|المكان
Backup|Sauvegarde|نسخ احتياطي
Full backup|Sauvegarde complète|نسخة كاملة
Restore|Restaurer|استعادة
Portfolio HTML|Portfolio HTML|ملف الأعمال
Presentation|Présentation|العرض
Exit presentation|Quitter la présentation|إنهاء العرض
Private|Privé|خاص
Public portfolio|Portfolio public|ملف عام
Empty collection|Collection vide|المجموعة فارغة
Replay intro|Revoir l’introduction|إعادة المقدمة
Copy|Copier|نسخ
Copied|Copié|تم النسخ
Move|Déplacer|نقل
Hide|Masquer|إخفاء`.split('\n')){let [k,...v]=split(line);translations[k]=v}
for(let line of `Research interests|Axes de recherche|اهتمامات البحث
Process|Processus|مراحل الإبداع
Future creations|Créations futures|إبداعات مستقبلية
Mood board|Inspirations|لوحة الإلهام
Outfits|Tenues|الإطلالات
Makeup|Maquillage|المكياج
Sewing|Couture|الخياطة
Crochet|Crochet|الكروشيه
Designs|Modèles|التصاميم
Brand plans|Projet de marque|خطط العلامة
Ideas|Idées|الأفكار
Teaching achievements|Réussites pédagogiques|إنجازات التدريس
Competitions|Compétitions|المنافسات
Training|Entraînement|التدريب
Baking ideas|Idées de pâtisserie|أفكار الخبز
Future cakes|Prochains gâteaux|كعكات مستقبلية
Source|Code source|المصدر
Screenshot|Capture|لقطة الشاشة
Report|Rapport|التقرير
Attachments|Pièces jointes|المرفقات
Technologies|Technologies|التقنيات
State|Niveau|المستوى
Interested|Intéressée|مهتمة
Currently learning|En apprentissage|قيد التعلم
Practicing|En pratique|أتمرن
Confident|À l’aise|واثقة
Advanced|Avancée|متقدمة
Related skills|Compétences associées|مهارات مرتبطة
Address|Adresse|العنوان
Author|Auteur|المؤلف
Rating|Note|التقييم
Reading goal|Objectif de lecture|هدف القراءة
Quotation|Citation|اقتباس
Project|Projet|المشروع
Stage|Étape|المرحلة
Applications|Applications|التطبيقات
Research links|Liens de recherche|روابط البحث
Questions|Questions|الأسئلة
Hypothesis|Hypothèse|الفرضية
Observations|Observations|الملاحظات
Experiments|Expériences|التجارب
References|Références|المراجع
Findings|Résultats|النتائج
Open questions|Questions ouvertes|الأسئلة المفتوحة
Badge|Insigne|الشارة
Ingredients|Ingrédients|المكونات
Steps|Étapes|الخطوات
Normal|Normale|عادية
High|Haute|عالية
Low|Basse|منخفضة
Calm|Calme|هادئة
Happy|Heureuse|سعيدة
Curious|Curieuse|فضولية
Tired|Fatiguée|متعبة
Sad|Triste|حزينة
Excited|Enthousiaste|متحمسة
Type|Type|النوع
Assignment|Devoir|واجب
Exam|Examen|امتحان
Learning goal|Objectif d’apprentissage|هدف التعلم
Introduction|Présentation|مقدمة
Subtitle|Sous-titre|العنوان الفرعي
Motto|Devise|الشعار
Signature|Signature|التوقيع
Tagline|Slogan|العبارة
Education|Formation|التعليم
Favorites|Favoris|المفضلة
Required|Champ obligatoire|حقل مطلوب
First focus|Première séance|أول جلسة
First book|Premier livre|أول كتاب
Goal reached|Objectif atteint|تحقق الهدف
Three study days|Trois jours d’étude|ثلاثة أيام دراسة
Explorer|Exploratrice|مستكشفة
Ten sessions|Dix séances|عشر جلسات
Invalid AyaVerse backup|Sauvegarde AyaVerse invalide|نسخة غير صالحة
Replace all current data?|Remplacer les données actuelles ?|استبدال جميع البيانات؟
Delete all saved changes and attachments?|Supprimer les modifications et les fichiers ?|حذف التعديلات والمرفقات؟
Look how far we’ve come!|Quel chemin parcouru !|انظري إلى كل ما أنجزناه!
Private data warning|Le JSON complet contient les notes privées et les fichiers. Le stockage et la présentation ne sont pas chiffrés. Vérifiez les fiches publiques avant partage.|تتضمن النسخة الكاملة الملاحظات الخاصة والمرفقات. التخزين والعرض غير مشفّرين. راجعي السجلات العامة قبل المشاركة.`.split('\n')){let [k,...v]=split(line);translations[k]=v}
translations['Private data warning'][4]='Full JSON includes private entries and attachments. Storage and presentation mode provide no encryption. Review public records before sharing.'

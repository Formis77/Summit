// CAE Lab – Writing: zadání (vlastní, ve formátu C1 Advanced) a databáze ohodnocených prací.
// Hodnocení podle Cambridge: 4 kritéria po 0–5 bodech (Content, Communicative Achievement,
// Organisation, Language) = max 20 bodů za jednu práci.
window.CAE_WRITING = {
version: 4,

types: {
essay: {name:"Essay", part:1,
  tips:["Úvod: uveď téma vlastními slovy a naznač, které dva body rozebereš.","Dva odstavce, každý pro jeden bod z poznámek – argument, vysvětlení, příklad.","Závěr: jasně řekni, který bod je podle tebe důležitější / účinnější, a proč. Bez toho ztrácíš body za Content.","Neutrální až formální styl, žádné zkratky (don't → do not)."],
  phrases:["It is often argued that …","One of the most compelling arguments for … is that …","This is particularly true when it comes to …","Admittedly, … ; nevertheless, …","Weighing up both options, I am convinced that …","All things considered, … would seem to be the more effective approach."]},
letter: {name:"Letter / Email", part:2,
  tips:["Zjisti, komu píšeš (redakce, ředitel, kamarád) – podle toho volíš formální nebo neformální styl.","Oslovení a závěr: Dear Sir or Madam … Yours faithfully / Dear Ms Novak … Yours sincerely / Hi Tom … Best wishes.","Hned v prvním odstavci řekni, proč píšeš.","Pokryj všechny body ze zadání, každý ve vlastním odstavci."],
  phrases:["I am writing with regard to …","I would like to draw your attention to …","I would be grateful if you could …","I look forward to hearing from you.","Anyway, enough about me – …","Let me know if there's anything else you'd like to know."]},
proposal: {name:"Proposal", part:2,
  tips:["Čtenář je nadřízený nebo instituce – formální styl.","Nadpis a nadpisy odstavců (Introduction, Current situation, Recommendations, Conclusion).","Navrhuj konkrétně a vysvětli přínos každého návrhu.","Píšeš o budoucnosti: would, could, I suggest that … / I propose that …"],
  phrases:["The aim of this proposal is to …","At present, …","It would be advisable to …","I would strongly recommend that the college invest in …","This would not only … but also …","Implementing these measures would undoubtedly …"]},
report: {name:"Report", part:2,
  tips:["Čtenář je nadřízený – formální, věcný styl.","Nadpis a nadpisy odstavců (Introduction, Findings, Recommendations).","Report popisuje, co se stalo nebo jak to je (minulost a přítomnost), a hodnotí to.","Konec vždy s doporučením."],
  phrases:["The purpose of this report is to …","The findings are based on …","The majority of those surveyed felt that …","A significant drawback was …","It is therefore recommended that …","In light of the above, …"]},
review: {name:"Review", part:2,
  tips:["Čtenáři jsou lidé, kteří se rozhodují, jestli film / místo / aplikaci zkusit – živý, zajímavý styl.","Chytlavý nadpis a úvod, který čtenáře vtáhne.","Popis + hodnocení: co je dobré, co méně, pro koho to je.","Závěr s jasným doporučením."],
  phrases:["If you're looking for …, look no further.","What really sets it apart is …","The only real letdown was …","It is well worth a visit, if only for …","While it may not appeal to everyone, …","All in all, I would wholeheartedly recommend …"]}
},

prompts: [
// ---------- Part 1: Essay ----------
{id:"E01",type:"essay",title:"Reducing traffic in cities",
task:"Your class has watched a documentary about traffic problems in large cities. You have made the notes below.\n\nWrite an essay discussing two of the methods in your notes. You should explain which method would be more effective in reducing traffic, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the documentary, but you should use your own words as far as possible.",
notes:{head:"Methods city councils could use to reduce traffic:",points:["higher parking charges","better public transport","car-free zones"],opinions:["People won't leave their cars at home unless the alternative is genuinely better.","Charging drivers more only punishes people who can't afford it.","Once streets are free of cars, people quickly realise what they were missing."]}},
{id:"E02",type:"essay",title:"Getting teenagers to read",
task:"Your class has attended a panel discussion on how to encourage teenagers to read more. You have made the notes below.\n\nWrite an essay discussing two of the ideas in your notes. You should explain which idea is more likely to succeed, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
notes:{head:"Ways of encouraging teenagers to read more:",points:["modern school libraries","reading apps and e-books","visits by authors"],opinions:["Teenagers live on their phones, so that's where books need to be.","A good library is a place, not just a collection of books.","Meeting a real writer can change the way a young person sees books for ever."]}},
{id:"E03",type:"essay",title:"Keeping traditions alive",
task:"Your class has watched a documentary about how local cultures and traditions can be preserved. You have made the notes below.\n\nWrite an essay discussing two of the ways in your notes. You should explain which way would be more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the documentary, but you should use your own words as far as possible.",
notes:{head:"Ways of preserving local traditions:",points:["funding for local festivals","teaching traditions at school","local museums"],opinions:["Traditions survive when people live them, not when they look at them behind glass.","Children are the only ones who can carry traditions into the future.","Festivals have become little more than tourist attractions."]}},
{id:"E04",type:"essay",title:"A healthier population",
task:"Your class has attended a lecture on what governments can do to improve public health. You have made the notes below.\n\nWrite an essay discussing two of the measures in your notes. You should explain which measure would be more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the lecture, but you should use your own words as far as possible.",
notes:{head:"Measures governments could take to improve health:",points:["taxing sugary food and drinks","free sports facilities","health education in schools"],opinions:["People only change their habits when it hits their wallet.","If exercise were free, far more people would do it.","Knowledge alone rarely changes behaviour."]}},
{id:"E05",type:"essay",title:"Ready for the world of work",
task:"Your class has had a discussion about how schools could better prepare young people for work. You have made the notes below.\n\nWrite an essay discussing two of the suggestions in your notes. You should explain which suggestion would be more beneficial for students, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
notes:{head:"How schools could prepare students for work:",points:["work experience placements","careers advice","practical skills courses"],opinions:["You only find out what a job is really like by doing it.","Most students have no idea what jobs even exist.","Schools teach plenty of theory but hardly any useful skills."]}},
{id:"E06",type:"essay",title:"Cutting down on waste",
task:"Your class has watched a documentary about the amount of waste people produce. You have made the notes below.\n\nWrite an essay discussing two of the measures in your notes. You should explain which measure would be more effective in reducing waste, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the documentary, but you should use your own words as far as possible.",
notes:{head:"Measures that could reduce waste:",points:["deposit schemes for bottles and cans","banning single-use plastics","repair cafés"],opinions:["Give people money back and they'll return anything.","Bans simply replace one kind of rubbish with another.","We throw things away because nobody knows how to fix them any more."]}},
{id:"E07",type:"essay",title:"Why young people should travel",
task:"Your class has attended a panel discussion on the benefits of travelling abroad when you are young. You have made the notes below.\n\nWrite an essay discussing two of the benefits in your notes. You should explain which benefit is more important, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
notes:{head:"Benefits of travelling abroad for young people:",points:["learning languages","becoming more independent","understanding other cultures"],opinions:["Two weeks abroad teaches you more than a year in a classroom.","Travelling forces you to solve your own problems.","You only really understand your own country once you've left it."]}},
{id:"E08",type:"essay",title:"Elderly people living alone",
task:"Your class has attended a lecture on how to support elderly people who live alone. You have made the notes below.\n\nWrite an essay discussing two of the options in your notes. You should explain which option would be more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the lecture, but you should use your own words as far as possible.",
notes:{head:"Ways of supporting elderly people who live alone:",points:["technology such as video calls and alarms","volunteers who visit regularly","shared housing with students"],opinions:["No app can replace a knock on the door.","Many older people are more tech-savvy than we think.","Young and old can help each other more than they realise."]}},
// ---------- Part 2: Letter / Email ----------
{id:"L01",type:"letter",title:"Save our sports centre",
task:"Your local council is planning to close the town's youth sports centre and use the land for a car park. You decide to write a letter to the editor of your local newspaper.\n\nIn your letter, you should explain what the centre means to young people in the town, describe what effects its closure would have, and suggest an alternative solution.\n\nWrite your letter."},
{id:"L02",type:"letter",title:"Advice for a new colleague",
task:"An English-speaking friend of yours is coming to live and work in your country for a year. They have emailed you asking for advice.\n\nWrite an email to your friend explaining what they should know about working life in your country, suggesting how they could meet people and make friends, and warning them about anything they should avoid.\n\nWrite your email."},
{id:"L03",type:"letter",title:"A disappointing course",
task:"You recently attended a two-week summer language course abroad. The course did not match the description in the advertisement in several ways.\n\nWrite a letter to the director of the language school explaining what was different from what had been advertised, describing how this affected you, and saying what you expect the school to do now.\n\nWrite your letter."},
{id:"L04",type:"letter",title:"A reference for a friend",
task:"A friend of yours has applied for a job as a leader at an international summer camp for teenagers. The camp director has asked you to write a reference.\n\nIn your reference, you should describe your friend's character and abilities, mention any relevant experience they have, and explain why they would be suitable for the job.\n\nWrite your reference."},
// ---------- Part 2: Proposal ----------
{id:"P01",type:"proposal",title:"Spending the student grant",
task:"Your college has received a grant to improve facilities for students. The principal has asked students to submit proposals for how the money should be spent.\n\nIn your proposal, you should briefly describe the current facilities, suggest which facilities should be improved or added, and explain how students would benefit.\n\nWrite your proposal."},
{id:"P02",type:"proposal",title:"Attracting young tourists",
task:"Your town's tourist office wants to attract more young visitors and has invited proposals from local residents.\n\nWrite a proposal explaining why young people do not currently visit the town, suggesting what could be done to attract them, and explaining how the town would benefit.\n\nWrite your proposal."},
{id:"P03",type:"proposal",title:"Staff wellbeing",
task:"You work part-time for a company which wants to improve the wellbeing of its staff. The manager has asked employees to send in proposals.\n\nIn your proposal, you should describe the main causes of stress for staff, suggest two or three practical changes, and explain how both staff and the company would benefit.\n\nWrite your proposal."},
{id:"P04",type:"proposal",title:"A greener school",
task:"Your school wants to become more environmentally friendly and has asked students for proposals.\n\nWrite a proposal outlining what the school currently does badly, suggesting changes that students and staff could make, and explaining how these changes could be encouraged.\n\nWrite your proposal."},
// ---------- Part 2: Report ----------
{id:"R01",type:"report",title:"The exchange visit",
task:"Your school recently took part in an exchange visit with a school abroad. The principal has asked you to write a report.\n\nIn your report, you should describe what went well, explain any problems that arose, and make recommendations for future exchange visits.\n\nWrite your report."},
{id:"R02",type:"report",title:"Leisure facilities for young people",
task:"The local council wants to know whether there are enough leisure facilities for young people in your area. You have been asked to write a report.\n\nIn your report, you should describe the facilities that currently exist, evaluate how well they meet young people's needs, and recommend improvements.\n\nWrite your report."},
{id:"R03",type:"report",title:"Technology in the classroom",
task:"Your school has carried out a survey on how students use technology for learning. The head teacher has asked you to write a report on the results.\n\nIn your report, you should describe how students use technology, explain which uses are most and least helpful, and recommend how the school could make better use of technology.\n\nWrite your report."},
{id:"R04",type:"report",title:"The charity race",
task:"You helped organise a charity sports event in your town. The organising committee has asked you to write a report.\n\nIn your report, you should outline how the event was organised, evaluate how successful it was, and suggest how it could be improved next year.\n\nWrite your report."},
// ---------- Part 2: Review ----------
{id:"V01",type:"review",title:"From page to screen",
task:"An international film website is inviting reviews of films or series that were adapted from books.\n\nWrite a review of a film or series you have seen that was based on a book. Explain how well it captured the original, what changes were made and whether you would recommend it to people who loved the book.\n\nWrite your review."},
{id:"V02",type:"review",title:"A museum for young people",
task:"A travel magazine for young people is publishing a series of reviews of museums and exhibitions.\n\nWrite a review of a museum or exhibition you have visited. Describe what it offers, explain how well it appeals to young visitors and say whether you would recommend it.\n\nWrite your review."},
{id:"V03",type:"review",title:"An app that teaches you something",
task:"A technology blog is asking readers to review apps that help people learn new skills.\n\nWrite a review of an app you have used to learn something. Describe what the app does, evaluate how effective it is and say who would benefit most from using it.\n\nWrite your review."},
{id:"V04",type:"review",title:"A café for students",
task:"An international student guide to your town is inviting reviews of cafés and restaurants.\n\nWrite a review of a café or restaurant that would be popular with students. Describe the atmosphere and the food, comment on the value for money and explain why it would appeal to international students.\n\nWrite your review."}
],

// ---------- Moje ohodnocené práce ----------
// Přidává Claude po ohodnocení. Schéma:
// {id, prompt:"E01" nebo {type,title,task}, date, text, scores:{content,ca,org,lang},
//  summary, comments:{content,ca,org,lang}, good:[…], fix:[{orig,fix,why}], phrases:[{en,cz}], improved}
essays: [
{
 "id": "W001",
 "prompt": "E01",
 "date": "27. 11. 2026",
 "text": "Many larger cities all over the world have one big problem that affects lives on daily bases, which is growing traffic. This essay is going to be targetting two possible ways of reducing the traffic connected with upgrading public transport options and turning heavy traffic places into calm padestrian zones.\n\nPeople in general tend to always choose better and cheaper option. This means that if the city provides enough money and invests more into public transport then the price of tickets will go down significantly and residents will use it more over their own vehicle. This action will reduce overall traffic in the city and will help towards saving the environment tremendously.\n\nAnother possible way of reducing the traffic is by turning very busy streets into calmer padestrian zones where cars or any type of vehicle is not allowed. This will be beneficial for the local bussiness because it gives them opportunity for setting up their shops as well as for the residents which can enjoy their time there.\n\nAll things considered, both options are solid and effective ways of reducing increasing traffic problems. Though creating car-free zones would be helpful, it is not as impactful as investing into better public transport. Additionally, if more people pay for buses or any different type of city transport, the investment will eventually turn into profit and that can be used towards another environmental-friendly projects.",
 "scores": {
  "content": 4,
  "ca": 3,
  "org": 3,
  "lang": 3
 },
 "summary": "Solidní esej na hranici C1 (13/20). Splnil jsi zadání: rozebíráš dva body z poznámek a v závěru jasně říkáš, který je účinnější. Body ztrácíš hlavně na jazyku (pravopis, předložky, členy) a na tom, že argumenty zůstávají dost obecné. Odstavec o pěších zónách vůbec nevysvětluje, jak sníží dopravu.",
 "comments": {
  "content": "Oba body jsou pokryté a závěr obsahuje jasný názor, což je klíčové. Odstavec o pěších zónách ale mluví o obchodech a obyvatelích, ne o tom, jak to omezí dopravu. Čtenář tak nedostane argument, který zadání chce. Názory z poznámek jsi nevyužil – nejsou povinné, ale pomohly by k hlubší argumentaci.",
  "ca": "Styl je neutrální a odpovídá eseji, bez zkratek – dobře. Úvod „This essay is going to be targetting…“ působí neobratně a argumenty jsou spíš jednoduchá tvrzení („the price of tickets will go down significantly“) bez vysvětlení nebo příkladu. Na C1 se čeká přesvědčivější a promyšlenější argumentace.",
  "org": "Jasná struktura úvod – dva odstavce – závěr, každý odstavec má jedno téma. Spojovací výrazy jsou ale základní (This means, Another possible way, Additionally). Chybí výrazy, které vážou argumenty k sobě: However, Nevertheless, whereas, Provided that.",
  "lang": "Několik výrazů na úrovni C1 (tremendously, impactful, All things considered), ale hodně chyb: pravopis (padestrian, bussiness, targetting), předložky (invest into, on daily bases), členy (choose better option) a vztažná zájmena (residents which). Chyby neztěžují porozumění, ale je jich na C1 moc a gramatika je dost jednoduchá – chybí podmínkové věty, inverze, trpný rod."
 },
 "good": [
  "Esej má jasnou strukturu a správný rozsah (232 slov).",
  "V závěru jasně vybíráš, který způsob je účinnější, a zdůvodňuješ to – přesně to Part 1 chce.",
  "Dobrý nápad v závěru: investice do dopravy se vrátí a peníze půjdou na další projekty.",
  "Pěkné výrazy: All things considered, tremendously, impactful."
 ],
 "fix": [
  {
   "orig": "on daily bases",
   "fix": "on a daily basis",
   "why": "Pevné spojení, jednotné číslo se členem a."
  },
  {
   "orig": "This essay is going to be targetting",
   "fix": "This essay will consider / focus on",
   "why": "Pravopis targeting (jedno t) a „target“ se pro rozbor témat nepoužívá. Průběhový tvar tu nedává smysl."
  },
  {
   "orig": "padestrian",
   "fix": "pedestrian",
   "why": "Pravopis: ped- (jako pedál)."
  },
  {
   "orig": "tend to always choose better and cheaper option",
   "fix": "tend to choose the better and cheaper option",
   "why": "Chybí člen the. Příslovce always je s tend to zbytečné."
  },
  {
   "orig": "invests more into public transport",
   "fix": "invests more in public transport",
   "why": "invest IN, ne into (stejně v závěru: investing in)."
  },
  {
   "orig": "if the city provides … then the price will go down",
   "fix": "if the city invested …, ticket prices would fall",
   "why": "Hypotetická situace → druhý kondicionál zní na C1 lépe. Ve formálním textu bez then."
  },
  {
   "orig": "use it more over their own vehicle",
   "fix": "use it rather than their own cars",
   "why": "„more over“ není anglicky. Srovnání: rather than / instead of."
  },
  {
   "orig": "where cars or any type of vehicle is not allowed",
   "fix": "where no vehicles are allowed",
   "why": "Jednodušší a gramaticky čistší."
  },
  {
   "orig": "the local bussiness",
   "fix": "local businesses",
   "why": "Pravopis (jedno s uprostřed) a množné číslo – myslíš všechny obchody."
  },
  {
   "orig": "gives them opportunity for setting up their shops",
   "fix": "gives them the opportunity to set up shops",
   "why": "the opportunity TO do sth."
  },
  {
   "orig": "the residents which can enjoy",
   "fix": "residents, who can enjoy",
   "why": "Pro lidi who, ne which."
  },
  {
   "orig": "reducing increasing traffic problems",
   "fix": "tackling growing traffic problems",
   "why": "reducing increasing zní kostrbatě; tackle a problem je typická kolokace."
  },
  {
   "orig": "another environmental-friendly projects",
   "fix": "other environmentally friendly projects",
   "why": "another + jednotné číslo, other + množné. A environmentally (příslovce) friendly."
  }
 ],
 "phrases": [
  {
   "en": "on a daily basis",
   "cz": "denně, každodenně",
   "ex": "Traffic affects residents' lives on a daily basis.",
   "key": "basis"
  },
  {
   "en": "invest in sth",
   "cz": "investovat do",
   "ex": "The city should invest heavily in public transport.",
   "key": "in"
  },
  {
   "en": "tackle a problem",
   "cz": "řešit problém",
   "ex": "Good public transport tackles the cause of the problem.",
   "key": "tackles"
  },
  {
   "en": "traffic congestion",
   "cz": "dopravní zácpy",
   "ex": "Traffic congestion has become a serious problem.",
   "key": "congestion"
  },
  {
   "en": "provided that",
   "cz": "za předpokladu, že",
   "ex": "Provided that the investment is well planned, it will work.",
   "key": "Provided"
  },
  {
   "en": "shift the problem elsewhere",
   "cz": "přesunout problém jinam",
   "ex": "Car-free zones may only shift the problem elsewhere.",
   "key": "shift"
  },
  {
   "en": "environmentally friendly",
   "cz": "šetrný k životnímu prostředí",
   "ex": "The money could fund other environmentally friendly projects.",
   "key": "environmentally"
  },
  {
   "en": "put money towards sth",
   "cz": "použít peníze na",
   "ex": "The profit could be put towards other projects.",
   "key": "towards"
  }
 ],
 "improved": "In many cities around the world, traffic congestion has become a problem that affects residents' lives on a daily basis. This essay will consider two possible solutions: improving public transport and turning busy streets into pedestrian zones.\n\nPeople generally tend to choose the option that is cheaper and more convenient. If a city invested heavily in its public transport network, introducing more frequent services and lower fares, many residents would be likely to leave their cars at home. However, this would only work if the alternative were genuinely better: a bus that is cheap but unreliable will hardly persuade anyone to give up driving. Provided that the investment is well planned, it could significantly reduce traffic and help to cut emissions.\n\nAnother option is to ban vehicles from the busiest streets and create car-free zones. Once drivers can no longer use these routes as shortcuts, traffic in the centre tends to fall, and the streets become safer and quieter. Local businesses often benefit too, as pedestrians are more likely to stop and shop than people driving past. Nevertheless, unless people are offered another way of getting around, the traffic may simply move to neighbouring streets.\n\nAll things considered, both measures can make a difference, but I believe that investing in public transport would be more effective. Car-free zones only shift the problem elsewhere, whereas good public transport tackles its cause. What is more, a well-used network would eventually generate income which could be put towards other environmentally friendly projects."
},
{
 "id": "W002",
 "prompt": "P01",
 "date": "7. 12. 2026",
 "text": "Proposal\nRenovation of old college track\n\nIntroduction\nThis propose evaluates the possibilities of how should be the student grant spent.\n\nCurrent situation\nAs of right now, many facilities across the college campus are in relatively good state. Although, this does not apply to the sport areas that are in very poor conditions. Especially the forgotten athletics track that has not been used since 1995 because a tornado went through it and left only ruins behind. This track was very popular back in the old days. World championships were held there and many people came from all across the world. This led to enormous prosperity of the area and the college itself. Whereas right now, the school struggles to even get to the top 25 best collages in the state.\n\nBenefits of improvement\nFunding this project would be beneficial almost for everybody. Not only it would make the area look significantly better but it would also enable college sports teams to finally have their own training facility. Additionally, the college would be able to host all kinds of meetings or competitions. Therefore, more students would find another reason for handing in their application for this college specifically. Furthermore, it could function as a great hang out spot for students in between the breaks or as an entertainment.\n\nConclusion\nIt is worth considering this renovation because it would increase the quality of life in every aspect and help the students fulfill their long desired dreams.",
 "scores": {
  "content": 3,
  "ca": 3,
  "org": 3,
  "lang": 3
 },
 "summary": "12/20, na hranici C1, podobně jako minulá esej. Formu proposalu máš dobře (nadpisy, jasný návrh, přínosy), ale body ti bere vymyšlený příběh o tornádu a mistrovství světa. Pro ředitele působí nevěrohodně a zabírá místo, které chybí na zadání: popis ostatních zařízení a konkrétní návrh, co přesně za peníze udělat. Jazykově se opakují stejné typy chyb jako minule (slovosled, předložky, pravopis).",
 "comments": {
  "content": "Zadání má tři body: popsat současná zařízení, navrhnout, co zlepšit, a vysvětlit přínos. Třetí bod máš dobře rozvedený. Popis současného stavu ale skoro celý tvoří vymyšlená historie (tornádo, mistrovství světa, žebříček škol), která pro čtenáře není relevantní. A chybí konkrétní doporučení – co přesně by se za grant udělalo (nový povrch, osvětlení…).",
  "ca": "Správně volíš formát proposalu s nadpisy a formální tón. Čtenář je ale ředitel školy a přehnané detaily (ruiny, enormous prosperity, fulfill their long desired dreams) proposal shazují – zní to spíš jako příběh než věcný návrh. Několik neformálních výrazů (as of right now, hang out spot) do proposalu nepatří.",
  "org": "Nadpisy a odstavce jsou logické a v části o přínosech máš pěkné spojovací výrazy (Not only … but also, Additionally, Therefore, Furthermore). Ale Although a Whereas používáš jako samostatné spojky na začátku věty, což vytváří neúplné věty. Chybí samostatná část s doporučeními (Recommendations).",
  "lang": "Dobré pokusy o C1 strukturu (Not only … but also, podmínky s would). Hodně chyb ale ruší dojem: slovosled v nepřímé otázce (how should be the grant spent), chybějící inverze po Not only, propose místo proposal, collages místo colleges, předložky (beneficial almost for everybody, application for), několik neúplných vět začínajících Especially / Whereas."
 },
 "good": [
  "Správný formát proposalu: nadpis a nadpisy částí.",
  "Jasně zvolená jedna konkrétní investice – to je u proposalu správně.",
  "Část o přínosech je nejsilnější: několik různých výhod a dobré spojovací výrazy.",
  "Rozsah 243 slov je v pořádku."
 ],
 "fix": [
  {
   "orig": "This propose evaluates",
   "fix": "This proposal evaluates / The aim of this proposal is to …",
   "why": "propose je sloveso, podstatné jméno je proposal."
  },
  {
   "orig": "how should be the student grant spent",
   "fix": "how the student grant should be spent",
   "why": "V nepřímé otázce je normální slovosled (podmět + sloveso), žádná inverze."
  },
  {
   "orig": "As of right now",
   "fix": "At present / Currently",
   "why": "As of right now je hovorové."
  },
  {
   "orig": "in relatively good state",
   "fix": "in relatively good condition",
   "why": "Kolokace: be in good / poor condition (jednotné číslo, bez členu)."
  },
  {
   "orig": "Although, this does not apply …",
   "fix": "However, this does not apply …",
   "why": "Although je spojka uvnitř souvětí. Na začátek samostatné věty patří However."
  },
  {
   "orig": "Especially the forgotten athletics track that has not been used …",
   "fix": "This is especially true of the athletics track, which has not been used …",
   "why": "Věta bez slovesa. A před doplňující informací po čárce which."
  },
  {
   "orig": "Whereas right now, the school struggles …",
   "fix": "Today, by contrast, the college struggles …",
   "why": "Whereas spojuje dvě věty v jednom souvětí, nemůže stát samo."
  },
  {
   "orig": "top 25 best collages",
   "fix": "the top 25 colleges",
   "why": "Pravopis: college (škola), collage (koláž). A top a best dohromady je zbytečné."
  },
  {
   "orig": "beneficial almost for everybody",
   "fix": "beneficial for almost everybody",
   "why": "almost patří přímo před slovo, které upřesňuje."
  },
  {
   "orig": "Not only it would make",
   "fix": "Not only would it make",
   "why": "Po Not only na začátku věty je inverze – typická C1 struktura, kterou zkoušející hledá."
  },
  {
   "orig": "handing in their application for this college",
   "fix": "applying to this college",
   "why": "apply to a college / submit an application to."
  },
  {
   "orig": "a great hang out spot … in between the breaks or as an entertainment",
   "fix": "a place to relax between lectures or for leisure",
   "why": "hang out spot je hovorové; entertainment je nepočitatelné, bez an."
  },
  {
   "orig": "fulfill their long desired dreams",
   "fix": "fulfil their long-held ambitions",
   "why": "long-held je ustálená kolokace. Britsky fulfil s jedním l."
  }
 ],
 "phrases": [
  {
   "en": "be in good / poor condition",
   "cz": "být v dobrém / špatném stavu",
   "ex": "The track is in poor condition.",
   "key": "condition"
  },
  {
   "en": "fall into disrepair",
   "cz": "chátrat",
   "ex": "The track has gradually fallen into disrepair.",
   "key": "disrepair"
  },
  {
   "en": "Not only would it …, but it would also …",
   "cz": "nejen že by …, ale také …",
   "ex": "Not only would it look better, but it would also attract students.",
   "key": "would"
  },
  {
   "en": "I would strongly recommend that …",
   "cz": "důrazně doporučuji, aby …",
   "ex": "I would strongly recommend that the grant be used for the track.",
   "key": "recommend"
  },
  {
   "en": "apply to a college",
   "cz": "přihlásit se na školu",
   "ex": "More students would apply to this college.",
   "key": "apply"
  },
  {
   "en": "attract prospective students",
   "cz": "přilákat budoucí studenty",
   "ex": "A new track could help to attract prospective students.",
   "key": "prospective"
  },
  {
   "en": "raise sb's profile",
   "cz": "zvýšit prestiž, zviditelnit",
   "ex": "Hosting competitions would raise the college's profile.",
   "key": "profile"
  },
  {
   "en": "long-held ambition",
   "cz": "dlouholetý sen, ambice",
   "ex": "It would help students fulfil their long-held ambitions.",
   "key": "long-held"
  }
 ],
 "improved": "Proposal: Renovating the college athletics track\n\nIntroduction\nThe aim of this proposal is to suggest how the recent student grant could best be spent and to explain how students would benefit.\n\nCurrent situation\nOn the whole, the facilities on campus are in good condition. The library was modernised recently and the computer rooms are well equipped. However, the same cannot be said of the outdoor sports areas. The athletics track, in particular, has been out of use for several years after it was badly damaged in a storm, and it has gradually fallen into disrepair. As a result, the college athletics team has to travel to a stadium in the next town to train, which costs both time and money.\n\nRecommendations\nI would strongly recommend that the grant be used to resurface the track and to install floodlights, so that it could also be used on winter evenings. A small storage room for equipment would be a useful addition.\n\nBenefits for students\nNot only would this give our sports teams a training facility of their own, but it would also allow the college to host inter-school competitions. This would raise the college's profile and could help to attract prospective students. Moreover, the track would be open to everyone, offering students a place to exercise or simply relax between lectures, which would benefit their health and wellbeing.\n\nConclusion\nRenovating the track would be a relatively low-cost investment with lasting benefits for a large number of students. I am therefore convinced that it would be the best use of the grant."
},
{
 "id": "W003",
 "prompt": "L01",
 "date": "8. 12. 2026",
 "text": "Dear Sir or Madam,\n\nI am writing to express my opinion on the plan of closing the local sports centre and rebuilding it into a parking spot. I will go over the relationship between this facility and locals, the consequences of closure and a possible solution.\n\nThis centre has been active for over two decades now. Not only it has been used by many professional athletes but it has been also popular between the new generation. Kids are spending their afternoons running across the athletics track and enjoying the time with their friends. Furthermore, it is also a place where many races and competitions are held in, which is one of many reasons why people even know about this area.\n\nThe results of closing it down may be tremendous. Because it is the only sports centre in the whole town, many people would be complaining about the lack of sports facilities. Additionally, kids would lose their only playground. This may result in them staying at home and therefore not having a reason why to move their body.\n\nThe best way of handling this situation is building an underground parking lot that would be located just under the sports centre. This elegant solution would make a compromise between building a car park and closing the facility. Additionally, there would be finally enough parking spaces to handle the overcrowded competitions and when bad weather comes, the cars would be protected by the roof.\n\nIn conclusion, by spending money on the underground car park, we are solving a parking problem while keeping the youth sports centre in function in the same time. I am looking forward to hearing from you.\n\nYours faithfully,\nOndřej Forman",
 "scores": {
  "content": 4,
  "ca": 3,
  "org": 4,
  "lang": 3
 },
 "summary": "14/20 – zatím tvůj nejlepší writing a už jasně na úrovni C1. Pokryl jsi všechny tři body zadání a řešení s podzemním parkovištěm je chytré a věrohodné. Struktura dopisu je přehledná. Body ti teď bere hlavně jazyk: opakuje se chybějící inverze po Not only (stejně jako minule) a pár nepřesných slov a předložek. Text je s 281 slovy trochu delší, než je potřeba – za překročení se body přímo nestrhávají, ale delší text znamená víc prostoru pro chyby.",
 "comments": {
  "content": "Všechny tři body zadání jsou pokryté a rozvedené: co centrum znamená pro mladé, co by způsobilo zavření a alternativa. Řešení je realistické a dobře zdůvodněné (kompromis, místa při závodech, ochrana před počasím). Úvodní odstavec by mohl být kratší.",
  "ca": "Formální dopis máš správně: Dear Sir or Madam … Yours faithfully, účel hned v první větě. Dopis do novin by ale měl víc přesvědčovat – chybí apel na čtenáře nebo radnici (I urge the council to …). Několik výrazů je moc hovorových pro formální dopis: Kids, move their body, go over.",
  "org": "Jasná struktura: úvod, jeden odstavec na každý bod zadání a závěr. Spojovací výrazy jsou v pořádku (Furthermore, Additionally, In conclusion), jen Additionally se opakuje dvakrát. Zkus místo nich Moreover, What is more, On top of that.",
  "lang": "Dobré pokusy o C1 (Not only … but, This may result in, elegant solution). Chyby: znovu chybí inverze po Not only, předložky (popular between, held in), průběhový čas tam, kde jde o zvyk (Kids are spending), špatná slova (results may be tremendous, rebuilding it into a parking spot, in function in the same time) a slovosled (there would be finally)."
 },
 "good": [
  "Všechny tři body zadání jsou pokryté a každý má vlastní odstavec.",
  "Chytrá a věrohodná alternativa – podzemní parkoviště jako kompromis.",
  "Správné formální konvence dopisu: oslovení, účel na začátku, Yours faithfully.",
  "Oproti minulým pracím méně vymýšlení a víc věcných argumentů – přesně tak."
 ],
 "fix": [
  {
   "orig": "the plan of closing the local sports centre",
   "fix": "the plan to close the local sports centre",
   "why": "plan TO do sth."
  },
  {
   "orig": "rebuilding it into a parking spot",
   "fix": "turning it into a car park",
   "why": "turn sth into sth; parking spot je jedno místo pro auto, celé parkoviště je car park."
  },
  {
   "orig": "I will go over …",
   "fix": "I would like to explain …",
   "why": "go over je hovorové; ve formálním dopise neohlašuj obsah jako v eseji."
  },
  {
   "orig": "Not only it has been used … but it has been also popular",
   "fix": "Not only has it been used …, but it has also been popular",
   "why": "Inverze po Not only (už podruhé!) a also stojí před příčestím: has also been."
  },
  {
   "orig": "popular between the new generation",
   "fix": "popular among young people",
   "why": "among = mezi (víc lidí); between = mezi dvěma."
  },
  {
   "orig": "Kids are spending their afternoons",
   "fix": "Children spend their afternoons",
   "why": "Opakovaný zvyk = prostý přítomný čas. Kids je hovorové."
  },
  {
   "orig": "where many races … are held in",
   "fix": "where many races … are held",
   "why": "where už v sobě předložku obsahuje, in je navíc."
  },
  {
   "orig": "The results of closing it down may be tremendous.",
   "fix": "Closing it down would have serious consequences.",
   "why": "tremendous je spíš pozitivní (obrovský, skvělý); pro negativní dopad serious / severe consequences."
  },
  {
   "orig": "not having a reason why to move their body",
   "fix": "having no reason to exercise",
   "why": "a reason to do sth; move their body zní doslovně přeloženě."
  },
  {
   "orig": "there would be finally enough parking spaces",
   "fix": "there would finally be enough parking spaces",
   "why": "Příslovce finally patří mezi would a be."
  },
  {
   "orig": "keeping the youth sports centre in function in the same time",
   "fix": "keeping the sports centre open at the same time",
   "why": "at the same time; in function není anglicky – open / in operation."
  },
  {
   "orig": "I am looking forward to hearing from you.",
   "fix": "I look forward to hearing from you.",
   "why": "Ve formálním dopise je běžnější prostý tvar."
  }
 ],
 "phrases": [
  {
   "en": "plan to do sth",
   "cz": "plán (udělat něco)",
   "ex": "I am writing about the council's plan to close the centre.",
   "key": "plan"
  },
  {
   "en": "turn sth into sth",
   "cz": "přeměnit na",
   "ex": "They want to turn the site into a car park.",
   "key": "turn"
  },
  {
   "en": "popular among",
   "cz": "oblíbený mezi",
   "ex": "The centre is popular among young people.",
   "key": "among"
  },
  {
   "en": "put sth on the map",
   "cz": "proslavit, zviditelnit",
   "ex": "The competitions have put our town on the map.",
   "key": "map"
  },
  {
   "en": "have serious consequences",
   "cz": "mít vážné následky",
   "ex": "Closing it would have serious consequences.",
   "key": "consequences"
  },
  {
   "en": "be left with nowhere to …",
   "cz": "nemít kde …",
   "ex": "Young people would be left with nowhere to exercise.",
   "key": "nowhere"
  },
  {
   "en": "deprive sb of sth",
   "cz": "připravit někoho o",
   "ex": "It would deprive young people of a place that matters to them.",
   "key": "deprive"
  },
  {
   "en": "I urge the council to …",
   "cz": "naléhavě vyzývám radnici, aby…",
   "ex": "I urge the council to reconsider its decision.",
   "key": "urge"
  }
 ],
 "improved": "Dear Sir or Madam,\n\nI am writing to express my concern about the council's plan to close the town's youth sports centre and turn the site into a car park. I would like to explain what the centre means to young people here, what its closure would lead to, and how the problem could be solved.\n\nFor over twenty years, the centre has been at the heart of our community. Not only has it been used by professional athletes, but it has also become hugely popular among young people. On any weekday afternoon, you can see children running around the athletics track or training with their friends. It also hosts regional races and competitions, which have put our town on the map.\n\nClosing it would have serious consequences. As it is the only sports facility in town, young people would be left with nowhere to exercise or simply spend time together. Many of them would end up staying at home in front of a screen, which can hardly be good for their health.\n\nThere is, however, an alternative. The council could build an underground car park beneath the centre. This would provide the parking spaces the town clearly needs, particularly during busy competitions, while allowing the centre to remain open. It would also protect cars from bad weather.\n\nI sincerely hope the council will reconsider its decision. By choosing this compromise, it could solve the parking problem without depriving young people of a place that matters so much to them.\n\nYours faithfully,\nOndřej Forman"
}
]
};
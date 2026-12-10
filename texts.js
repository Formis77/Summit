// CAE Lab – celé texty pro Part 1–3 (vlastní texty ve stylu C1 Advanced).
// Každá mezera v textu je {} a odpovídá položce v gaps (ve stejném pořadí).
// Part 1: o[0] je správně (v aplikaci se míchá). Part 2: a = uznávané odpovědi.
// Part 3: w = slovo v okraji, a = uznávané odpovědi.
window.CAE_TEXTS = {
version: 1,
p1: [
{id:"night-owls",title:"The rise of the night owl",
text:"For decades, early risers have been held {} as models of discipline, while those who struggle out of bed have been dismissed as lazy. Recent research, however, is beginning to {} doubt on this assumption. Scientists now believe that our preference for mornings or evenings is largely {} by our genes, and that forcing night owls to {} to an early schedule may do more harm than good. In one study, teenagers whose school day started an hour later were found to be more alert and {} better results in their exams. Critics {} out that later start times are difficult to organise, but supporters argue that the benefits far {} the costs. Either way, the idea that a single timetable suits everyone no longer {} water.",
gaps:[
{o:["up","out","on","over"],e:"hold sb up as (a model) = dávat za vzor."},
{o:["cast","lay","drop","place"],e:"cast doubt on = zpochybnit."},
{o:["determined","decided","resolved","concluded"],e:"be determined by = být dán, určen (čím)."},
{o:["adapt","fit","suit","match"],e:"adapt to = přizpůsobit se. fit / suit / match nemají vazbu „to a schedule“."},
{o:["achieved","made","reached","won"],e:"achieve results."},
{o:["point","set","bring","put"],e:"point out = upozornit."},
{o:["outweigh","overcome","outdo","overtake"],e:"the benefits outweigh the costs = výhody převažují."},
{o:["holds","keeps","carries","bears"],e:"hold water = obstát (o argumentu)."}]},

{id:"car-free-town",title:"The town that banned cars",
text:"When the small Spanish town of Pontevedra decided to ban cars from its centre, many residents were {} by the idea. Shopkeepers feared that business would {}, and older people worried about getting around. Twenty years on, the town has become a {} example of what urban planning can achieve. Traffic deaths have fallen almost to zero, and the population of the centre has grown rather than {}. The mayor insists the change was never about {} war on drivers; it was about giving the streets back to people. Not everyone is convinced, of course. Some argue that the model could never be {} up to suit a large city. Yet planners from all over the world now {} to the town to see the results for themselves, and several cities have already {} suit.",
gaps:[
{o:["appalled","resented","objected","opposed"],e:"be appalled by = být zděšen. opposed by nedává smysl (opposed TO)."},
{o:["suffer","damage","harm","injure"],e:"business suffers = obchod trpí. Ostatní slovesa potřebují předmět."},
{o:["shining","glowing","burning","flashing"],e:"a shining example = zářný příklad."},
{o:["shrunk","lessened","lowered","shortened"],e:"shrink = zmenšit se (o populaci)."},
{o:["declaring","announcing","stating","pronouncing"],e:"declare war on = vyhlásit válku."},
{o:["scaled","sized","measured","grown"],e:"scale up = zvětšit, rozšířit."},
{o:["flock","herd","pack","group"],e:"flock to = hrnout se někam."},
{o:["followed","taken","made","copied"],e:"follow suit = následovat příkladu."}]},

{id:"vinyl",title:"The return of vinyl",
text:"Few would have predicted that vinyl records would make a {}. Just two decades ago, the format seemed {} for extinction, replaced first by CDs and then by streaming. Yet sales have risen every year since 2007, and records now {} for a significant share of physical music sales. Nostalgia plays a {} in this, but many buyers are too young to remember vinyl the first time {}. For them, owning a record is a way of {} a deeper connection with music in an age when songs are endlessly available but rarely treasured. Record shops, many of which had closed their doors, are now {} a revival, and some artists even release albums on vinyl {} of streaming.",
gaps:[
{o:["comeback","rebound","restart","renewal"],e:"make a comeback = vrátit se na scénu."},
{o:["headed","aimed","pointed","directed"],e:"be headed for = mířit k (něčemu špatnému)."},
{o:["account","make","stand","count"],e:"account for = tvořit (podíl)."},
{o:["part","piece","share","portion"],e:"play a part in = hrát roli."},
{o:["round","over","along","through"],e:"the first time round = poprvé (když to bylo v módě)."},
{o:["forging","casting","founding","raising"],e:"forge a connection = vytvořit pouto."},
{o:["enjoying","profiting","gaining","earning"],e:"enjoy a revival = zažívat oživení."},
{o:["ahead","before","prior","front"],e:"ahead of = dříve než. before / prior nemají vazbu s „of“."}]},

{id:"failure",title:"Learning from failure",
text:"In most workplaces, failure is something to be {} at all costs. Employees who make mistakes often try to cover them up for fear of having to {} the blame. Some companies, however, are taking a radically different {}. They hold regular meetings in which staff share their biggest failures and discuss what they learnt. The idea is not to {} a blind eye to poor performance but to create a culture in which people feel safe enough to {} risks. Research seems to {} out the wisdom of this approach: teams that openly discuss mistakes tend to be more innovative. Of course, there is a fine {} between learning from failure and tolerating carelessness. Still, the old belief that admitting an error is a sign of weakness is gradually losing {}.",
gaps:[
{o:["avoided","escaped","fled","deserted"],e:"avoid at all costs = vyhnout se za každou cenu."},
{o:["take","hold","keep","catch"],e:"take the blame = vzít vinu na sebe."},
{o:["tack","track","trail","trace"],e:"take a different tack = zvolit jiný přístup."},
{o:["turn","close","shut","cast"],e:"turn a blind eye to = přimhouřit oko."},
{o:["take","make","give","do"],e:"take risks."},
{o:["bear","carry","hold","prove"],e:"bear out = potvrdit."},
{o:["line","border","edge","limit"],e:"a fine line between = tenká hranice mezi."},
{o:["ground","land","soil","terrain"],e:"lose ground = ztrácet půdu pod nohama."}]},

{id:"trees",title:"The secret life of trees",
text:"Trees may look like solitary beings, but nothing could be further from the {}. Through fungi {} to their roots, they form complex underground networks along which they exchange water, sugar and even warning signals. A tree under {} from insects, for instance, may send chemical messages to its neighbours, which then {} up their own defences. Older 'mother trees' appear to play a {} role, passing nutrients to young trees growing in the shade. These findings have {} implications for forestry. If trees depend on each other to such an {}, clearing large areas at once may weaken the whole system. Some foresters are therefore calling for logging to be {} out over much longer periods.",
gaps:[
{o:["truth","fact","reality","certainty"],e:"nothing could be further from the truth = to není vůbec pravda."},
{o:["attached","adhered","clung","gripped"],e:"attached to = připojený k."},
{o:["attack","offence","strike","raid"],e:"under attack = napadený."},
{o:["step","pace","stride","tread"],e:"step up = zvýšit, posílit."},
{o:["pivotal","sharp","heavy","solid"],e:"a pivotal role = klíčová role."},
{o:["far-reaching","long-stretching","high-reaching","deep-going"],e:"far-reaching implications = dalekosáhlé důsledky."},
{o:["extent","level","amount","measure"],e:"to such an extent = do takové míry. Člen „an“ sedí jen na extent."},
{o:["spread","scattered","sprinkled","strewn"],e:"spread out over = rozložit do (období)."}]},

{id:"procrastination",title:"Why we put things off",
text:"Most of us have, at some point, put {} an important task until the last minute. Psychologists used to {} procrastination down to poor time management, but researchers now see it differently. According to recent studies, people delay tasks not because they are lazy but because the tasks {} unpleasant feelings such as boredom or anxiety. By avoiding them, we gain short-term {}, but at the expense of greater stress later. The good news is that procrastination can be {}. One simple technique is to break a large task into smaller steps, which makes it seem less {}. Another is to forgive yourself for past delays; students who did so were less likely to procrastinate {}. Being kind to yourself, it seems, may be the key to getting things done in good {}.",
gaps:[
{o:["off","out","down","up"],e:"put off = odložit."},
{o:["put","set","lay","place"],e:"put sth down to = připisovat něco něčemu."},
{o:["trigger","launch","fire","release"],e:"trigger feelings = vyvolat pocity."},
{o:["relief","release","rescue","remedy"],e:"short-term relief = krátkodobá úleva."},
{o:["overcome","overtaken","overthrown","overturned"],e:"overcome = překonat."},
{o:["daunting","frightened","scared","alarmed"],e:"daunting = odrazující (o úkolu). -ed tvary popisují pocit člověka."},
{o:["subsequently","consequently","accordingly","respectively"],e:"subsequently = následně, později."},
{o:["time","order","hour","moment"],e:"in good time = včas, s předstihem."}]},

{id:"voluntourism",title:"Holidays that help?",
text:"Every year, thousands of young people pay to spend their holidays building schools or teaching English in developing countries. So-called 'voluntourism' has {} into a multi-million-dollar industry. Yet critics argue that it often does more harm than {}. Unskilled volunteers may take jobs that could {} have gone to local workers, and children in orphanages can be badly affected when volunteers come and go in {} succession. Supporters, on the other hand, claim that such trips {} young people's eyes to global inequality. The answer, experts say, is to choose programmes with a proven {} record and to make sure projects are driven by the needs of the community. Organisers must also {} volunteers' expectations: two weeks is rarely enough to change much. As one charity worker {} it, 'Go to learn, not to save.'",
gaps:[
{o:["grown","raised","risen","lifted"],e:"grow into = vyrůst v."},
{o:["good","help","benefit","well"],e:"do more harm than good = víc uškodit než pomoci."},
{o:["otherwise","elsewise","unlike","contrary"],e:"otherwise = jinak."},
{o:["rapid","hasty","hurried","speedy"],e:"in rapid succession = rychle za sebou."},
{o:["open","raise","lift","wake"],e:"open sb's eyes to = otevřít oči."},
{o:["track","trail","path","trace"],e:"a proven track record = osvědčené výsledky."},
{o:["manage","handle","direct","steer"],e:"manage expectations = krotit očekávání."},
{o:["put","said","told","spoke"],e:"as sb put it = jak to někdo vyjádřil."}]},

{id:"smartphones",title:"A smartphone-free childhood",
text:"A growing number of parents are {} together to delay giving their children smartphones until they are at least fourteen. The movement, which began with a single message in a group chat, has {} momentum at remarkable speed. Its supporters argue that constant access to social media is {} to blame for rising anxiety among teenagers. They also point out that if all the parents in a class {} to the same rule, no child will feel left out. Not all experts are on {}, however. Some warn that the evidence linking phones to poor mental health is far from {}, and that banning devices could leave children unprepared for the digital world. Others believe that teaching responsible use would be a more {} solution. What both sides agree on is that the issue is too important to be {} to chance.",
gaps:[
{o:["banding","binding","bonding","bending"],e:"band together = spojit se."},
{o:["gathered","collected","assembled","picked"],e:"gather momentum = nabírat na síle. pick vyžaduje „up“."},
{o:["largely","broadly","widely","greatly"],e:"be largely to blame = být z velké části na vině."},
{o:["stick","paste","fix","pin"],e:"stick to a rule = držet se pravidla."},
{o:["board","deck","track","line"],e:"be on board = souhlasit, být pro."},
{o:["conclusive","concluded","finished","terminated"],e:"conclusive evidence = přesvědčivý důkaz."},
{o:["viable","living","lively","vital"],e:"a viable solution = proveditelné řešení."},
{o:["left","given","put","laid"],e:"leave sth to chance = nechat náhodě."}]}
],

p2: [
{id:"kunst",title:"The man who walked around the world",
text:"In 1970, at the age of twenty-two, Dave Kunst set out to become the first person {} to walk around the world. He was accompanied by his brother and a mule, {} carried their supplies. The journey was anything {} easy. Halfway through, the brothers were attacked by bandits, and Dave's brother was killed. Many people would have given up at that point, but Dave refused to give {}. After recovering from his own injuries, he returned to the exact spot {} the attack had taken place and continued his walk. {} the time he arrived home four years later, he had worn out twenty-one pairs of shoes. Asked {} had kept him going, he said he simply could not bear to leave the journey unfinished. {} his record has since been matched, it remains a remarkable story of endurance.",
gaps:[
{a:["ever"],e:"the first person ever = vůbec první."},
{a:["which","that"],e:"Vztažná věta o zvířeti; po čárce jen which, ale that se v praxi často uzná."},
{a:["but"],e:"anything but = všechno, jen ne."},
{a:["up"],e:"give up = vzdát se."},
{a:["where"],e:"the spot where = místo, kde."},
{a:["by"],e:"By the time = než, do doby, kdy."},
{a:["what"],e:"Asked what … = Na otázku, co…"},
{a:["although","though","while","whilst"],e:"Přípustková spojka."}]},

{id:"coffee",title:"Coffee and the brain",
text:"Coffee is {} of the most widely consumed drinks on the planet, yet scientists are still trying to understand exactly {} it affects the brain. Caffeine works by blocking adenosine, a chemical {} makes us feel sleepy. {} a result, we feel more alert after a cup or two. However, the body soon adapts, which is {} regular drinkers need more and more coffee to get the same effect. Some studies suggest that moderate coffee drinking may even protect {} certain diseases, although researchers stress that these findings should be treated {} caution. What is clear is that too much caffeine can lead to anxiety and sleepless nights, so it may be wise to cut {} after midday.",
gaps:[
{a:["one"],e:"one of the most …"},
{a:["how"],e:"understand how = pochopit, jak."},
{a:["that","which"],e:"Vztažné zájmeno."},
{a:["as"],e:"As a result = V důsledku toho."},
{a:["why"],e:"which is why = a proto."},
{a:["against"],e:"protect against."},
{a:["with"],e:"treat with caution = brát opatrně."},
{a:["down","back"],e:"cut down / back = omezit."}]},

{id:"great-stink",title:"The Great Stink",
text:"In the summer of 1858, London was hit by {} came to be known as the Great Stink. For years, the city's waste had been poured straight into the Thames, and hot weather turned the river into {} enormous open sewer. The smell was so bad {} Parliament considered moving out of the city. {} was only then that the government finally agreed to fund a new sewer system, designed by the engineer Joseph Bazalgette. {} than build pipes just large enough for the city as it was, Bazalgette made them twice as wide, reasoning that London would keep growing. His foresight proved invaluable: the system is still {} use today. Had it {} been for that terrible summer, the work might have been delayed for decades. It took a crisis to bring {} one of the greatest engineering achievements of the age.",
gaps:[
{a:["what"],e:"what = to, co (bez předchozího podstatného jména)."},
{a:["an"],e:"Člen před samohláskou."},
{a:["that"],e:"so … that."},
{a:["it"],e:"Vytýkací It was only then that…"},
{a:["rather"],e:"Rather than = Místo aby."},
{a:["in"],e:"in use = v provozu."},
{a:["not"],e:"Had it not been for = Nebýt."},
{a:["about"],e:"bring about = způsobit."}]},

{id:"adult-learner",title:"Learning a language as an adult",
text:"It is often said that children learn languages more easily {} adults. While there is some truth in this, adults have advantages of their {}. They are better at understanding grammar rules and can draw {} their knowledge of languages they already speak. The real problem, {} to many experts, is not age but time and motivation. Children are surrounded by a language all day, {} adults may manage only an hour or two a week. {} you want to make real progress, you need to find ways of hearing and using the language every day. Films, podcasts and online chats all count. {} matter how busy you are, fifteen minutes a day is better than nothing. And {} all, don't be afraid of making mistakes.",
gaps:[
{a:["than"],e:"more easily than."},
{a:["own"],e:"of their own = vlastní."},
{a:["on","upon"],e:"draw on = čerpat z."},
{a:["according"],e:"according to = podle."},
{a:["whereas","while","whilst"],e:"Protiklad: zatímco."},
{a:["if"],e:"Podmínka."},
{a:["no"],e:"No matter how = Bez ohledu na to, jak."},
{a:["above"],e:"above all = především."}]},

{id:"antarctica",title:"Winter in Antarctica",
text:"Life at an Antarctic research station is not {} everyone. During the winter months, the sun does not rise {} all, and temperatures can drop to minus seventy degrees. Staff must be prepared to spend months cut {} from the rest of the world, with no possibility of leaving even in an emergency. {} spite of these conditions, there is no shortage of applicants. Many are drawn by the chance to do research {} cannot be carried out anywhere else on Earth. Successful candidates go through a long selection process, {} includes psychological tests to check that they can cope with isolation. As one former team member put it, 'You find out very quickly {} you really are.' Few of {} who go regret the experience.",
gaps:[
{a:["for"],e:"not for everyone = není pro každého."},
{a:["at"],e:"not at all = vůbec ne."},
{a:["off"],e:"cut off = odříznutý."},
{a:["in"],e:"In spite of = Navzdory."},
{a:["that","which"],e:"Vztažné zájmeno."},
{a:["which"],e:"Po čárce jen which."},
{a:["who"],e:"who you really are = kdo doopravdy jsi."},
{a:["those"],e:"those who = ti, kteří."}]},

{id:"four-day-week",title:"The four-day week",
text:"When a group of British companies agreed to trial a four-day working week, few expected the results to be {} positive. Staff worked one day {} each week but were paid the same salary. Far {} falling, productivity at most firms stayed the same or even rose. Employees reported feeling less stressed, and fewer of them took sick days. {} the end of the trial, the vast majority of companies had decided to keep the new schedule. That is not to say the model would work everywhere. In hospitals and schools, {} example, it is hard to see how the same work could be done in less time. Critics also warn that some employees may simply end {} working longer hours on the remaining days. Even {}, the results have convinced many business leaders that the five-day week is not as fixed as it once seemed. {} the coming years, we may well see it change.",
gaps:[
{a:["so"],e:"so + přídavné jméno."},
{a:["less","fewer"],e:"one day less = o den méně."},
{a:["from"],e:"Far from = Zdaleka ne, místo toho aby."},
{a:["by","at"],e:"By the end = Do konce."},
{a:["for"],e:"for example."},
{a:["up"],e:"end up doing = skončit tak, že."},
{a:["so"],e:"Even so = I tak."},
{a:["in","over","during"],e:"In / Over the coming years = v příštích letech."}]},

{id:"lamarr",title:"A forgotten inventor",
text:"Few people associate Hedy Lamarr with science, {} she was one of the most talented inventors of her time. A famous film star of the 1940s, she developed a system {} allowed radio signals to jump between frequencies, making {} almost impossible for an enemy to jam them. The navy showed little interest, and it was not {} decades later that her idea was put to use. Today, the technology on {} Wi-Fi and Bluetooth depend can be traced back to her work. Lamarr received {} money for her invention and was rarely given credit {} her lifetime. It was only shortly before her death in 2000 that she was recognised as {} pioneer of modern communications.",
gaps:[
{a:["yet","but","although","though"],e:"Protiklad."},
{a:["that","which"],e:"Vztažné zájmeno."},
{a:["it"],e:"make it impossible for sb to do sth."},
{a:["until","till"],e:"not until = teprve."},
{a:["which"],e:"on which … depend = na které … závisí."},
{a:["no","little"],e:"no / little money."},
{a:["during","in"],e:"during her lifetime = za jejího života."},
{a:["a"],e:"Neurčitý člen."}]},

{id:"heat-islands",title:"Why cities are getting hotter",
text:"Anyone who has spent a summer in a big city will know that it can feel much hotter {} the surrounding countryside. Concrete and asphalt absorb heat during the day and release it at night, {} that cities never really cool down. The lack of trees makes the problem worse, {} does the heat produced by cars and air conditioners. With heatwaves becoming more frequent, cities are looking for ways to keep temperatures {} check. Some are painting roofs white so that they reflect sunlight rather {} absorb it. Others are planting thousands of trees, {} not only provide shade but also cool the air around them. Such measures may seem small, but together they can make a real difference. After {}, a few degrees can be the difference between discomfort and danger. The question is {} cities can act quickly enough.",
gaps:[
{a:["than"],e:"hotter than."},
{a:["so"],e:"so that = takže."},
{a:["as"],e:"as does X = stejně jako X (inverze)."},
{a:["in"],e:"keep sth in check = držet pod kontrolou."},
{a:["than"],e:"rather than."},
{a:["which"],e:"Po čárce which."},
{a:["all"],e:"After all = Koneckonců."},
{a:["whether","if"],e:"whether = zda."}]}
],

p3: [
{id:"boredom",title:"The benefits of boredom",
text:"We tend to see boredom as something to be avoided, but psychologists are beginning to recognise that it can be {}. When we are bored, our minds start to wander, and this can lead to surprising bursts of {}. In one experiment, participants who had first completed a deliberately {} task came up with more {} ideas than those who had not. Researchers believe boredom acts as a signal that our current activity is {}, pushing us to look for something more meaningful. The problem is that smartphones now make it almost {} to be bored. Whenever we have a spare moment, we reach for our phones {}. Allowing ourselves to be bored {} may be one of the healthiest habits we can adopt.",
gaps:[
{w:"BENEFIT",a:["beneficial"],e:"benefit → beneficial."},
{w:"CREATE",a:["creativity"],e:"create → creative → creativity."},
{w:"TEDIUM",a:["tedious"],e:"tedium → tedious = nudný, zdlouhavý."},
{w:"IMAGINE",a:["imaginative"],e:"imaginative = nápaditý (imaginary = smyšlený)."},
{w:"SATISFY",a:["unsatisfying","unsatisfactory"],e:"Zápor: un-satisfy-ing."},
{w:"POSSIBLE",a:["impossible"],e:"im-possible."},
{w:"THINK",a:["unthinkingly"],e:"un-think-ing-ly = bezmyšlenkovitě."},
{w:"OCCASION",a:["occasionally"],e:"occasion → occasional → occasionally."}]},

{id:"space-tourism",title:"Holidays in space",
text:"Not long ago, the idea of ordinary people travelling into space seemed {}. Today, several companies are competing to offer flights to anyone with enough money. The first tickets were sold at {} prices, but supporters predict that costs will fall {} as the technology improves. Critics question whether such flights are {} at a time of climate crisis, pointing to the huge {} produced by each launch. There are also concerns about {}: passengers receive only a few days of training, and the {} of accidents is far from negligible. Nevertheless, demand shows no sign of slowing, and many see space tourism as an {} step in humanity's exploration of the universe.",
gaps:[
{w:"THINK",a:["unthinkable"],e:"un-think-able = nemyslitelný."},
{w:"ASTRONOMY",a:["astronomical"],e:"astronomical prices = astronomické ceny."},
{w:"DRAMA",a:["dramatically"],e:"Příslovce k fall."},
{w:"JUSTIFY",a:["justifiable","justified"],e:"justifiable = ospravedlnitelný."},
{w:"EMIT",a:["emissions"],e:"emit → emission(s)."},
{w:"SAFE",a:["safety"],e:"safe → safety."},
{w:"LIKELY",a:["likelihood"],e:"likely → likelihood = pravděpodobnost."},
{w:"AVOID",a:["unavoidable"],e:"un-avoid-able; člen „an“ napovídá samohlásku."}]},

{id:"home-office",title:"Working from home",
text:"When offices closed during the pandemic, millions of people discovered the {} of working from home. Many found that they were more {} without long commutes and constant {}. However, the change also brought problems. Some employees felt {} and missed the social side of office life. Others found it hard to switch off, as the {} between work and home became blurred. Managers, too, faced new challenges: how can you judge an employee's {} when you never see them? Most companies have now settled on an {} in which staff split their time between home and the office. Whether this compromise will prove {} in the long term remains to be seen.",
gaps:[
{w:"FLEXIBLE",a:["flexibility"],e:"flexible → flexibility."},
{w:"PRODUCE",a:["productive"],e:"produce → productive."},
{w:"INTERRUPT",a:["interruptions"],e:"Množné číslo – constant interruptions."},
{w:"ISOLATE",a:["isolated"],e:"felt isolated = cítili se izolovaní."},
{w:"BOUND",a:["boundaries","boundary"],e:"bound → boundary / boundaries = hranice."},
{w:"PERFORM",a:["performance"],e:"perform → performance."},
{w:"ARRANGE",a:["arrangement"],e:"arrange → arrangement."},
{w:"SUSTAIN",a:["sustainable"],e:"sustain → sustainable."}]},

{id:"persuasion",title:"The art of persuasion",
text:"Why do some speakers hold an audience's attention while others leave them completely {}? The answer, according to communication experts, lies less in what is said than in how it is said. {} speakers tell stories, use simple language and speak with genuine {}. They also show {}, admitting their own mistakes, which makes them more {}. Facts alone are rarely {}; audiences need an {} connection before they are willing to change their minds. The most common mistake, experts say, is a heavy {} on slides packed with text.",
gaps:[
{w:"MOVE",a:["unmoved"],e:"leave sb unmoved = nechat chladným."},
{w:"SUCCESS",a:["successful"],e:"success → successful."},
{w:"ENTHUSE",a:["enthusiasm"],e:"enthuse → enthusiasm."},
{w:"VULNERABLE",a:["vulnerability"],e:"vulnerable → vulnerability = zranitelnost."},
{w:"LIKE",a:["likeable","likable"],e:"likeable = sympatický. Obojí pravopis se uznává."},
{w:"PERSUADE",a:["persuasive"],e:"persuade → persuasive."},
{w:"EMOTION",a:["emotional"],e:"emotion → emotional."},
{w:"RELY",a:["reliance"],e:"rely → reliance on = spoléhání na."}]},

{id:"fast-fashion",title:"The real price of fast fashion",
text:"Clothes have never been cheaper, but the true cost of fast fashion is becoming {} clear. The industry is one of the world's biggest {}, responsible for vast amounts of waste and water use. Many garments are worn only a handful of times before being thrown away, and most are made from synthetic fibres that are not {}. Workers in some factories face {} conditions and earn wages that are barely enough for {}. In {}, some brands now promote recycling schemes, but critics dismiss these as little more than clever {}. The most {} solution, they argue, is simply to buy less.",
gaps:[
{w:"INCREASE",a:["increasingly"],e:"increasingly clear = čím dál jasnější."},
{w:"POLLUTE",a:["polluters"],e:"Podstatné jméno, osoba / subjekt: polluter(s)."},
{w:"BIODEGRADE",a:["biodegradable"],e:"biodegradable = biologicky odbouratelný."},
{w:"ACCEPT",a:["unacceptable"],e:"un-accept-able."},
{w:"SURVIVE",a:["survival"],e:"survive → survival."},
{w:"RESPOND",a:["response"],e:"In response = V reakci."},
{w:"MARKET",a:["marketing"],e:"market → marketing."},
{w:"EFFECT",a:["effective"],e:"effective = účinný."}]},

{id:"sleep-memory",title:"Sleep on it",
text:"Scientists have long suspected that sleep plays a vital role in memory, and recent research has provided {} evidence. During deep sleep, the brain appears to replay the day's experiences, strengthening the {} between nerve cells. People who are {} of sleep after learning something new perform {} worse when tested the next day. Interestingly, even a short nap can bring {} improvements. These findings have important {} for students, many of whom stay up all night before exams. Such a strategy is not only {} but may actually be {}.",
gaps:[
{w:"CONVINCE",a:["convincing"],e:"convincing evidence = přesvědčivé důkazy."},
{w:"CONNECT",a:["connections"],e:"Množné číslo."},
{w:"DEPRIVE",a:["deprived"],e:"deprived of sleep = nevyspalý."},
{w:"SIGNIFY",a:["significantly"],e:"Příslovce k worse."},
{w:"NOTICE",a:["noticeable"],e:"noticeable = znatelný (pozor na -eable)."},
{w:"IMPLY",a:["implications"],e:"imply → implication(s)."},
{w:"EFFECT",a:["ineffective"],e:"in-effective."},
{w:"PRODUCE",a:["counterproductive","counter-productive"],e:"counterproductive."}]},

{id:"rivers",title:"Setting rivers free",
text:"For centuries, rivers have been straightened, dammed and {} to make them more useful to humans. Now, a growing number of countries are taking the opposite approach and removing {} dams. The results have often been {}. Within a few years, fish return to stretches of river where they had not been seen for {}. The {} of natural flows also reduces the risk of flooding downstream, as water spreads out across the {} land. Not everyone welcomes the changes; some local residents feel a strong {} to old mill ponds. Campaigners, however, argue that the {} benefits far outweigh such concerns.",
gaps:[
{w:"DEEP",a:["deepened"],e:"deep → deepen → deepened."},
{w:"NECESSARY",a:["unnecessary"],e:"un-necessary."},
{w:"REMARK",a:["remarkable"],e:"remarkable = pozoruhodný."},
{w:"GENERATE",a:["generations"],e:"for generations = po generace."},
{w:"RESTORE",a:["restoration"],e:"restore → restoration."},
{w:"SURROUND",a:["surrounding"],e:"the surrounding land = okolní."},
{w:"ATTACH",a:["attachment"],e:"attachment to = citové pouto k."},
{w:"ECOLOGY",a:["ecological"],e:"ecology → ecological."}]},

{id:"queues",title:"The psychology of queuing",
text:"Few things are as {} as waiting in a long queue. Yet research suggests that our {} depends less on how long we actually wait than on how long the wait feels. {} time feels shorter than empty time, which is why some airports make passengers walk further to collect their luggage. Waiting without any {} is particularly hard to bear. People are also very {} to fairness: we become {} if someone pushes in, even when it costs us only a few seconds. Companies that understand these {} can improve customer {} without reducing waiting times at all.",
gaps:[
{w:"FRUSTRATE",a:["frustrating"],e:"-ing popisuje věc, -ed pocit."},
{w:"PATIENT",a:["impatience"],e:"im-patience."},
{w:"OCCUPY",a:["occupied"],e:"Occupied time = vyplněný čas."},
{w:"EXPLAIN",a:["explanation"],e:"explanation (bez i)."},
{w:"SENSE",a:["sensitive"],e:"sensitive to = citlivý na (sensible = rozumný)."},
{w:"FURY",a:["furious"],e:"fury → furious."},
{w:"PRINCIPLE",a:["principles"],e:"Množné číslo – these principles."},
{w:"SATISFY",a:["satisfaction"],e:"customer satisfaction."}]}
]
};

// ===================================================================
// Dávka 2 (10. 12. 2026): dalších 24 textů
// ===================================================================
window.CAE_TEXTS.version = 2;
window.CAE_TEXTS.p1.push(
{id:"nomad-villages",title:"Villages saved by laptops",
text:"Across Europe, small villages that were slowly {} out are being given a new lease of life by remote workers. With nothing more than a laptop and a reliable internet connection, these newcomers can work from anywhere, and many are {} for quiet mountain settings over crowded cities. Local authorities have been quick to {} in on the trend, offering grants to anyone willing to renovate an abandoned house. The arrival of young families has {} new life into village schools, some of which had been on the {} of closing. Not everyone is pleased, however. Some long-term residents complain that house prices have risen beyond their {}. Striking the right {} between welcoming newcomers and protecting the community will be no {} feat.",
gaps:[
{o:["dying","passing","ending","closing"],e:"die out = vymírat."},
{o:["opting","deciding","selecting","preferring"],e:"opt for = zvolit. prefer se pojí bez for."},
{o:["cash","bank","pay","profit"],e:"cash in on = vydělat na, využít."},
{o:["breathed","blown","sighed","puffed"],e:"breathe new life into = vdechnout nový život."},
{o:["verge","border","rim","margin"],e:"on the verge of = na pokraji."},
{o:["means","funds","wealth","income"],e:"beyond their means = nad jejich finanční možnosti."},
{o:["balance","measure","weight","scale"],e:"strike the right balance."},
{o:["mean","poor","low","weak"],e:"no mean feat = žádná maličkost."}]},

{id:"citizen-science",title:"Science for everyone",
text:"Thanks to smartphones, ordinary people are now {} a valuable contribution to scientific research. In so-called citizen science projects, volunteers count birds, photograph insects or record the night sky, and then {} their observations to researchers. The sheer amount of data gathered in this way would be impossible for professional scientists to {} on their own. Some volunteers have even made genuine discoveries, {} new species of insects and previously unknown planets. Critics have {} concerns about the reliability of data collected by amateurs. Yet studies show that, with proper training and checks, its quality is {} to that of data produced by experts. Perhaps the greatest benefit, though, is that taking part {} people's understanding of how science works and {} a lifelong interest in the natural world.",
gaps:[
{o:["making","doing","giving","playing"],e:"make a contribution to."},
{o:["submit","admit","commit","permit"],e:"submit = předložit, odevzdat."},
{o:["compile","comply","comprise","compete"],e:"compile data = shromáždit, sestavit."},
{o:["including","containing","involving","consisting"],e:"including = včetně (výčet)."},
{o:["raised","lifted","put","set"],e:"raise concerns = vznést obavy."},
{o:["comparable","compatible","comparative","competitive"],e:"comparable to = srovnatelný s."},
{o:["deepens","thickens","raises","lifts"],e:"deepen understanding = prohloubit porozumění."},
{o:["sparks","lights","burns","flames"],e:"spark an interest = podnítit zájem."}]},

{id:"naps",title:"In praise of the nap",
text:"In many workplaces, sleeping on the job is {} as a sign of laziness. Yet a growing body of research suggests that a short afternoon nap can {} wonders for both mood and performance. In one study, pilots who were allowed a brief rest during long flights were significantly more alert and far less {} to make mistakes. The key, experts say, is to keep naps short. Sleeping for more than half an hour can leave you feeling {}, as the body enters a deeper stage of sleep. Some companies have {} the idea enthusiastically and installed 'nap pods' where staff can recharge their batteries. Sceptics argue that the practice is open to {}. It is worth bearing in {}, too, that napping is no {} for a good night's sleep.",
gaps:[
{o:["regarded","thought","believed","deemed"],e:"be regarded as = být považován za. deem se pojí bez as."},
{o:["do","make","have","give"],e:"do wonders for = dělat zázraky."},
{o:["likely","possible","probable","potential"],e:"be likely to do. possible / probable se s osobou a infinitivem nepojí."},
{o:["groggy","drowsing","dozing","napping"],e:"groggy = omámený, rozespalý."},
{o:["embraced","hugged","gripped","clasped"],e:"embrace an idea = nadšeně přijmout."},
{o:["abuse","harm","injury","damage"],e:"open to abuse = lze zneužít."},
{o:["mind","head","thought","memory"],e:"bear in mind."},
{o:["substitute","exchange","swap","change"],e:"no substitute for = nic nenahradí."}]},

{id:"rewilding",title:"Letting nature take over",
text:"Rewilding is an approach to conservation that {} on letting nature take care of itself. Rather than managing every hectare of land, conservationists step back and allow natural processes to {} their course. In some cases, this involves reintroducing animals that have long been {} from an area, such as beavers or wolves. The results can be {}: beavers, for example, build dams that slow the flow of water and reduce the risk of floods downstream. Farmers, however, are not always {} of the idea, fearing that predators will attack their livestock. To {} these fears, some projects offer compensation for any animals that are lost. Supporters believe rewilding could play a {} part in reversing the loss of wildlife, and the movement is certainly gaining {} across Europe.",
gaps:[
{o:["centres","bases","founds","grounds"],e:"centre on = soustředit se na."},
{o:["take","make","hold","keep"],e:"take its / their course = proběhnout přirozeně."},
{o:["absent","abandoned","deserted","empty"],e:"absent from = chybějící v."},
{o:["striking","beating","hitting","knocking"],e:"striking = pozoruhodný."},
{o:["fond","keen","eager","glad"],e:"fond of. keen ON, eager FOR."},
{o:["allay","ally","alloy","alley"],e:"allay fears = rozptýlit obavy."},
{o:["vital","lively","living","vivid"],e:"play a vital part = hrát zásadní roli."},
{o:["momentum","motion","movement","motive"],e:"gain momentum = nabírat na síle."}]},

{id:"audiobooks",title:"Is listening the new reading?",
text:"Audiobooks have {} a remarkable surge in popularity over the past decade. Busy commuters, in particular, have {} to them as a way of using time that would otherwise be wasted. Purists, however, have long {} that listening to a book is not 'real' reading. Recent studies {} to suggest otherwise, finding that comprehension is broadly similar whether a story is read or heard. That said, listeners are more {} to lose concentration, especially when they are doing something else at the same time. A skilled narrator can also make a huge {}, bringing characters to life in a way few readers could. Whatever one's {} on the matter, audiobooks seem to be here to {}.",
gaps:[
{o:["enjoyed","gained","won","earned"],e:"enjoy a surge in popularity."},
{o:["turned","run","moved","headed"],e:"turn to sth = obrátit se k, začít používat."},
{o:["maintained","sustained","retained","contained"],e:"maintain that = tvrdit, že."},
{o:["appear","look","show","sound"],e:"appear to = zdá se, že."},
{o:["apt","fit","ready","due"],e:"be apt to do = mít sklon."},
{o:["difference","contrast","distinction","variety"],e:"make a difference."},
{o:["views","sights","looks","glances"],e:"one's views on = názory na."},
{o:["stay","last","keep","remain"],e:"be here to stay = zůstat natrvalo."}]},

{id:"board-games",title:"The comeback of the board game",
text:"In an age of smartphones and streaming, one might expect traditional board games to have {} into obscurity. In fact, the opposite is true. Sales have {} in recent years, and board game cafés have sprung up in cities around the world. Part of the {} lies in the chance to spend time with friends face to face, away from screens. Modern games have also come a long {} since the days of simple dice and counters. Some have even been {} on crowdfunding platforms, where fans pledge money to help bring a new game to {}. Psychologists point out that playing games can {} skills such as planning, negotiation and coping with defeat. It seems that, when it {} to entertainment, older is not necessarily worse.",
gaps:[
{o:["faded","dimmed","paled","dulled"],e:"fade into obscurity = upadnout v zapomnění."},
{o:["soared","flown","lifted","raised"],e:"soar = vyletět nahoru (o číslech)."},
{o:["appeal","call","plea","claim"],e:"appeal = přitažlivost."},
{o:["way","road","path","route"],e:"come a long way = urazit dlouhou cestu, hodně se zlepšit."},
{o:["launched","thrown","fired","cast"],e:"launch = spustit (projekt)."},
{o:["market","shop","store","sale"],e:"bring to market = uvést na trh."},
{o:["hone","honour","hover","host"],e:"hone skills = vybrousit dovednosti."},
{o:["comes","goes","gets","turns"],e:"when it comes to = pokud jde o."}]},

{id:"ghost-kitchens",title:"Restaurants with no tables",
text:"The rise of food delivery apps has {} birth to a new kind of restaurant: the 'ghost kitchen'. These businesses have no dining room and no waiters; they exist {} to cook meals for delivery. Because they can be set up in cheap industrial units, their running costs are a {} of those of a traditional restaurant. Several brands may operate out of the same kitchen, each with its own name and menu, and customers are often {} unaware that their burger and their curry were cooked side by side. Critics argue that the model {} traditional restaurants. Questions have also {} about working conditions and hygiene. Nevertheless, the sector shows no {} of slowing down, and even established chains are opening ghost kitchens to keep {} with demand.",
gaps:[
{o:["given","made","brought","put"],e:"give birth to = dát vzniknout."},
{o:["solely","lonely","singly","barely"],e:"solely = výhradně."},
{o:["fraction","fragment","particle","splinter"],e:"a fraction of = zlomek."},
{o:["blissfully","cheerfully","gleefully","merrily"],e:"blissfully unaware = vůbec netušící."},
{o:["undermines","underlines","underwrites","undergoes"],e:"undermine = podkopávat."},
{o:["arisen","risen","raised","rose"],e:"questions have arisen = vyvstaly otázky. raise potřebuje předmět."},
{o:["sign","signal","mark","hint"],e:"show no sign of = nevykazovat známky."},
{o:["up","on","in","at"],e:"keep up with = držet krok s."}]},

{id:"horror",title:"Why we enjoy being scared",
text:"Why would anyone pay to be frightened? For psychologists, the reason horror films {} to so many people has long been something of a puzzle. One theory is that they allow us to experience fear in a {} environment. We know that we are not in real danger, so we can enjoy the {} of adrenaline without any of the risks. Research also suggests that people who regularly watch horror films may be better {} to cope with stressful situations. During the pandemic, horror fans reported {} lower levels of anxiety than other people. Of course, horror is not to {} taste. For some viewers, the sense of dread {} long after the credits have rolled. As with most things, it is a matter of knowing your own {}.",
gaps:[
{o:["appeal","charm","delight","entice"],e:"appeal to sb = lákat někoho."},
{o:["controlled","restrained","restricted","confined"],e:"a controlled environment = bezpečné, kontrolované prostředí."},
{o:["rush","run","race","dash"],e:"a rush of adrenaline = nával adrenalinu."},
{o:["equipped","fitted","supplied","provided"],e:"be better equipped to cope = být lépe vybaven."},
{o:["noticeably","noticeable","noted","noting"],e:"Před přídavným jménem lower musí být příslovce."},
{o:["everyone's","anyone's","someone's","no one's"],e:"not to everyone's taste = není pro každého."},
{o:["lingers","delays","waits","rests"],e:"linger = přetrvávat."},
{o:["limits","borders","edges","ends"],e:"know your own limits."}]}
);

window.CAE_TEXTS.p2.push(
{id:"tour-1903",title:"The first Tour de France",
text:"The very first Tour de France, held in 1903, bore little resemblance {} the race we know today. It was organised by a newspaper in {} attempt to boost its sales. The stages were so long that riders often had to cycle through the night, and {} of them were allowed to receive help from others. {} the hardships, sixty cyclists took part, although only twenty-one reached the finish. The following year's race was marred by cheating: some riders were accused of taking trains. So serious {} the scandal that the organisers almost abandoned the event altogether. Had they done {}, one of the world's most famous races would never have existed. Today, the Tour attracts millions of spectators, many of {} wait for hours just to see the riders flash {}.",
gaps:[
{a:["to"],e:"bear resemblance to = podobat se."},
{a:["an"],e:"in an attempt to."},
{a:["none"],e:"none of them = nikdo z nich."},
{a:["despite"],e:"Despite + podstatné jméno."},
{a:["was"],e:"So serious was the scandal that = inverze po So + přídavné jméno."},
{a:["so"],e:"Had they done so = kdyby to udělali."},
{a:["whom"],e:"many of whom = z nichž mnozí (o lidech)."},
{a:["past","by"],e:"flash past / by = prosvištět kolem."}]},

{id:"talking-plants",title:"Do plants like to chat?",
text:"Many gardeners swear that talking to their plants helps them grow. Scientists have traditionally dismissed the idea, but there may be more to it {} meets the eye. In one experiment, tomato plants {} were exposed to recordings of human voices grew slightly faster than those grown in silence. Researchers believe this may have less to do with words {} with vibrations, which plants appear to detect. It is also possible that gardeners who talk to their plants simply pay more attention to {}, noticing problems sooner. {} the explanation, the effect seems to be small. Even so, there is no harm in having a chat with your geraniums – if nothing {}, it might lift your own mood. After {}, gardening is supposed to be good for the mind as well {} the body.",
gaps:[
{a:["than"],e:"more to it than meets the eye = víc, než se zdá."},
{a:["that","which"],e:"Vztažné zájmeno."},
{a:["than"],e:"less to do with X than with Y."},
{a:["them"],e:"pay attention to them."},
{a:["whatever"],e:"Whatever the explanation = ať je vysvětlení jakékoli."},
{a:["else"],e:"if nothing else = přinejmenším."},
{a:["all"],e:"After all = koneckonců."},
{a:["as"],e:"as well as."}]},

{id:"drachten",title:"The town without traffic lights",
text:"In 2003, the Dutch town of Drachten did something {} seemed completely mad: it removed most of its traffic lights and road signs. {} only did the number of accidents fall, but traffic also began to flow more smoothly. The idea behind the experiment was simple. When drivers are told exactly what to do, they stop paying attention. Take away the rules, and they have no choice {} to make eye contact with other road users. Critics warned that the scheme would end {} disaster. {}, the results proved them wrong. What works in a small town may not work in a busy capital, where drivers are less willing to give way {} one another. Even {}, the experiment has made planners rethink the role of signs. {} we need is not always more rules, but more trust.",
gaps:[
{a:["that","which"],e:"something that = něco, co."},
{a:["not"],e:"Not only did … – inverze po Not only!"},
{a:["but"],e:"have no choice but to = nezbývá než."},
{a:["in"],e:"end in disaster = skončit katastrofou."},
{a:["however","nevertheless","nonetheless"],e:"However na začátku samostatné věty (ne although)."},
{a:["to"],e:"give way to = dát přednost."},
{a:["so"],e:"Even so = i tak."},
{a:["what"],e:"What we need is … = To, co potřebujeme, je…"}]},

{id:"city-bees",title:"Bees in the city",
text:"Over the past few decades, bee populations have fallen sharply, {} to the use of pesticides and the loss of wild flowers. Surprisingly, cities may now offer bees a safer home {} the countryside. Parks, gardens and balconies provide a wide variety of flowers, and urban areas tend to be free {} the chemicals used on farms. {} a result, urban beekeeping has become increasingly popular. Restaurants keep hives on their roofs, and some office blocks even produce {} own honey. Experts warn, however, that too many hives in one area could do more harm {} good, as honeybees compete with wild species for food. {} we all planted a few bee-friendly flowers on our windowsills, it would make a real difference. It is a small step, but one {} anyone can take.",
gaps:[
{a:["due","owing"],e:"due / owing to = kvůli."},
{a:["than"],e:"safer than."},
{a:["from"],e:"free from / of."},
{a:["as"],e:"As a result."},
{a:["their"],e:"their own."},
{a:["than"],e:"do more harm than good."},
{a:["if"],e:"If we all planted … it would = druhý kondicionál."},
{a:["that","which"],e:"one that anyone can take."}]},

{id:"gap-years",title:"A year out",
text:"Taking a gap year between school and university used to be seen {} a luxury for the wealthy. Today, it is becoming increasingly common among students from all backgrounds. Some spend the year working to save money, {} others travel or volunteer abroad. Supporters argue that a year out gives young people time to mature and to work {} what they really want to study. Students who take one are often more motivated when they {} start university. {} the other hand, there is a risk that some will lose the habit of studying altogether. A gap year with no plan is unlikely to be of much benefit, {} one spent gaining new skills can be invaluable. {} any rate, it is a decision that should be made carefully, ideally after talking it {} with parents and teachers.",
gaps:[
{a:["as"],e:"be seen as."},
{a:["while","whereas","whilst"],e:"Protiklad: zatímco."},
{a:["out"],e:"work out = zjistit, přijít na."},
{a:["do","finally","eventually"],e:"when they do start = důraz pomocí do."},
{a:["on"],e:"On the other hand."},
{a:["whereas","while","whilst"],e:"Protiklad dvou vět."},
{a:["at"],e:"At any rate = každopádně."},
{a:["over","through"],e:"talk sth over / through = probrat."}]},

{id:"voynich",title:"The book no one can read",
text:"The Voynich manuscript is often described as the most mysterious book in the world. Written in a script that nobody has {} been able to read, and filled with drawings of strange plants, it has puzzled experts ever {} it was rediscovered in 1912. Linguists, codebreakers and computers have all tried to decipher it, but so {} no one has succeeded. Some believe it is written in a lost language; {} are convinced it is simply an elaborate hoax. Carbon dating has shown that the pages date {} to the early fifteenth century. {} it ever be decoded, it could change our understanding of medieval science. Until then, it remains a puzzle that fascinates anyone {} sets eyes on it. Few books have generated {} much debate while saying so little.",
gaps:[
{a:["ever"],e:"nobody has ever = nikdo nikdy."},
{a:["since"],e:"ever since = od té doby, co."},
{a:["far"],e:"so far = zatím."},
{a:["others"],e:"some … others."},
{a:["back"],e:"date back to."},
{a:["should"],e:"Should it ever be decoded = pokud by někdy byl rozluštěn."},
{a:["who","that"],e:"anyone who."},
{a:["so"],e:"so much debate."}]},

{id:"night-trains",title:"Sleeping across Europe",
text:"For years, night trains seemed to be a thing of the past. Budget airlines could get passengers across Europe in a {} of the time, and many sleeper services were cut. Now, however, they are making {} comeback. Concern for the environment is one reason: a journey by train produces far {} emissions than the same journey by plane. But there is also something romantic {} falling asleep in one country and waking up in another. Demand is so high that tickets often sell out weeks in advance. That is not to say that the night train is without {} problems. Prices can be high, and delays are not uncommon. {} all that, passengers seem willing to put up {} the occasional inconvenience. As one traveller put {}, 'The journey is part of the holiday.'",
gaps:[
{a:["fraction"],e:"in a fraction of the time = za zlomek času."},
{a:["a"],e:"make a comeback."},
{a:["fewer","less","lower"],e:"far fewer emissions."},
{a:["about"],e:"something romantic about."},
{a:["its"],e:"its problems."},
{a:["for","despite"],e:"For all that = navzdory tomu všemu."},
{a:["with"],e:"put up with."},
{a:["it"],e:"as sb put it."}]},

{id:"songs-memory",title:"Why songs stick",
text:"Most of us can remember the words of songs we have not heard {} years, {} we struggle to recall what we had for lunch yesterday. Why should this {} so? Part of the answer lies in rhythm and rhyme, {} act as memory aids by limiting the number of words that could fit. Repetition plays a role too: a chorus is heard again and again. Music is also closely linked to emotion, and we tend to remember events {} made us feel something. {} is more, songs are often tied to particular moments in our lives, such as a first concert. Hearing them again can bring {} memories with remarkable clarity. Researchers are now exploring {} music could help people with memory loss.",
gaps:[
{a:["for","in"],e:"for years / in years (po záporu)."},
{a:["yet","but"],e:"Protiklad."},
{a:["be"],e:"Why should this be so?"},
{a:["which"],e:"Po čárce which."},
{a:["that","which"],e:"events that made us feel."},
{a:["what"],e:"What is more = navíc."},
{a:["back"],e:"bring back memories."},
{a:["how","whether"],e:"explore how / whether."}]}
);

window.CAE_TEXTS.p3.push(
{id:"laughter",title:"The science of laughter",
text:"Laughter is one of the most {} forms of human communication. Babies laugh long before they can speak, and the sound is {} recognisable across cultures. Interestingly, most laughter has little to do with jokes; it is a social signal that shows {} and builds trust. Laughter is also highly {}: we are far more likely to laugh when we are with others than when we are alone. Studies suggest it has real health benefits, including a {} in stress hormones and an increased {} of pain. Some hospitals even employ clowns to visit children's wards, with {} results. Laughter may be good medicine – although it is no {} for proper treatment.",
gaps:[
{w:"UNIVERSE",a:["universal"],e:"universe → universal."},
{w:"INSTANT",a:["instantly"],e:"Příslovce před přídavným jménem."},
{w:"FRIEND",a:["friendliness","friendship"],e:"friend → friendly → friendliness."},
{w:"INFECT",a:["infectious"],e:"infectious = nakažlivý."},
{w:"REDUCE",a:["reduction"],e:"reduce → reduction."},
{w:"TOLERATE",a:["tolerance"],e:"tolerance of pain."},
{w:"ENCOURAGE",a:["encouraging"],e:"encouraging results = povzbudivé výsledky."},
{w:"REPLACE",a:["replacement"],e:"no replacement for."}]},

{id:"minimalism",title:"Living with less",
text:"In recent years, a growing number of people have embraced minimalism, choosing to live with as few {} as possible. For some, it is a reaction against the {} of modern society; for others, it is simply a way of reducing stress. Supporters claim that owning less brings a sense of {} and allows them to focus on experiences rather than things. Critics point out that minimalism is often an option only for the {}: it is easy to give things away when you can {} afford to replace them. Moreover, the {} of minimalist homes all over social media has turned it into yet another trend. Whatever people's {}, the movement has made many of us more {} about what we buy.",
gaps:[
{w:"POSSESS",a:["possessions"],e:"possess → possession(s)."},
{w:"MATERIAL",a:["materialism"],e:"materialism = konzumní materialismus."},
{w:"FREE",a:["freedom"],e:"free → freedom."},
{w:"AFFLUENCE",a:["affluent"],e:"the affluent = bohatí."},
{w:"EASY",a:["easily"],e:"Příslovce k afford."},
{w:"APPEAR",a:["appearance"],e:"appear → appearance."},
{w:"MOTIVATE",a:["motivation","motivations","motives"],e:"motivate → motivation."},
{w:"THOUGHT",a:["thoughtful"],e:"thoughtful = uvážlivý."}]},

{id:"therapy-dogs",title:"Four-legged therapists",
text:"Dogs are increasingly being used in hospitals, schools and care homes to help people cope with {}. Spending just a few minutes stroking a dog can lower blood pressure and produce a {} improvement in mood. In schools, reading aloud to a dog has been shown to boost children's {}, particularly among those who find reading {}. The dogs do not judge or correct, which makes them ideal {}. Not every dog is suited to the role, however. Therapy dogs must be calm, gentle and completely {}, and they undergo a careful {} before they are allowed to work. Their {}, too, receive training to make sure visits are safe for everyone.",
gaps:[
{w:"ANXIOUS",a:["anxiety"],e:"anxious → anxiety."},
{w:"NOTICE",a:["noticeable"],e:"noticeable (zachované e)."},
{w:"CONFIDENT",a:["confidence"],e:"confident → confidence."},
{w:"STRESS",a:["stressful"],e:"stressful = stresující."},
{w:"LISTEN",a:["listeners"],e:"Lidé / tvorové v množném čísle."},
{w:"RELY",a:["reliable"],e:"rely → reliable."},
{w:"ASSESS",a:["assessment"],e:"assess → assessment."},
{w:"HANDLE",a:["handlers"],e:"handler = psovod."}]},

{id:"light-pollution",title:"Where have the stars gone?",
text:"For most of human history, people could look up and see thousands of stars. Today, a third of the world's population can no longer see the Milky Way, due to the {} use of artificial light. Light pollution is not merely a problem for {}. It disrupts the {} of birds, confuses insects and may even be {} to human health. Fortunately, the problem is easily {}. Simple measures, such as switching off {} lights and using lamps that point downwards, can make a {} difference. Several towns that have protected their darkness now attract visitors who come {} to see the stars.",
gaps:[
{w:"EXCESS",a:["excessive"],e:"excess → excessive."},
{w:"ASTRONOMY",a:["astronomers"],e:"Lidé: astronomer(s)."},
{w:"MIGRATE",a:["migration","migrations"],e:"migrate → migration."},
{w:"HARM",a:["harmful"],e:"harmful to = škodlivý pro."},
{w:"REVERSE",a:["reversible"],e:"reversible = vratný."},
{w:"NECESSARY",a:["unnecessary"],e:"un-necessary."},
{w:"DRAMA",a:["dramatic"],e:"make a dramatic difference."},
{w:"SPECIFIC",a:["specifically"],e:"specifically = výslovně, kvůli."}]},

{id:"esports",title:"Is gaming a sport?",
text:"Not long ago, the idea that video gaming could be a {} career would have been laughed at. Today, e-sports tournaments fill huge stadiums, and the top players earn {} salaries. Millions of {} watch competitions online every week. Like traditional athletes, professional gamers follow strict training routines, and their reaction times are often {}. Some universities now even offer e-sports {}. Yet many people remain {} that gaming deserves to be called a sport, arguing that it lacks a {} element. Whether or not one agrees, its {} is impossible to ignore.",
gaps:[
{w:"PROFESSION",a:["professional"],e:"profession → professional."},
{w:"SUBSTANCE",a:["substantial"],e:"substantial = značný."},
{w:"VIEW",a:["viewers"],e:"view → viewer(s)."},
{w:"ASTONISH",a:["astonishing"],e:"-ing popisuje věc."},
{w:"SCHOLAR",a:["scholarships"],e:"scholarship = stipendium."},
{w:"CONVINCE",a:["unconvinced"],e:"un-convinced."},
{w:"PHYSICS",a:["physical"],e:"physical element."},
{w:"POPULAR",a:["popularity"],e:"popular → popularity."}]},

{id:"forest-schools",title:"Lessons in the woods",
text:"Forest schools, in which children spend much of the day learning outside, are becoming {} popular. Lessons take place in all weathers, and children are encouraged to climb trees, build shelters and explore their {}. Supporters argue that such activities develop {} and teach children to assess risks for themselves. Teachers also report {} in concentration and behaviour. Parents, however, are sometimes {} worried about safety. Others question whether children receive {} teaching in subjects such as maths and reading. While the evidence remains {}, most experts agree that time spent in nature is {} for children's wellbeing.",
gaps:[
{w:"INCREASE",a:["increasingly"],e:"increasingly popular."},
{w:"SURROUND",a:["surroundings"],e:"surroundings = okolí (vždy množné číslo)."},
{w:"RESILIENT",a:["resilience"],e:"resilient → resilience = odolnost."},
{w:"IMPROVE",a:["improvements"],e:"improvements in."},
{w:"UNDERSTAND",a:["understandably"],e:"understandably = pochopitelně."},
{w:"SUFFICE",a:["sufficient"],e:"suffice → sufficient."},
{w:"CONCLUDE",a:["inconclusive"],e:"inconclusive = neprůkazný."},
{w:"BENEFIT",a:["beneficial"],e:"beneficial for."}]},

{id:"fake-reviews",title:"Can you trust online reviews?",
text:"Before buying a product or booking a hotel, most of us check online reviews. But how {} are they? Studies suggest that many reviews are written by people who have never used the product at all. Some companies pay for {} reviews of their own goods, while others post {} comments about their {}. Spotting fake reviews is not always easy, but there are some {} signs, such as an {} high number of five-star ratings posted within a few days. Many countries have now made the practice {}. Until it disappears completely, consumers are advised to read reviews with a {} degree of scepticism.",
gaps:[
{w:"TRUST",a:["trustworthy","trusted"],e:"trustworthy = důvěryhodný."},
{w:"FAVOUR",a:["favourable","favorable"],e:"favourable = příznivý."},
{w:"NEGATE",a:["negative"],e:"negate → negative."},
{w:"COMPETE",a:["competitors"],e:"competitors = konkurenti."},
{w:"TELL",a:["telltale","tell-tale"],e:"telltale signs = prozrazující znaky."},
{w:"USUAL",a:["unusually"],e:"Příslovce před high."},
{w:"LEGAL",a:["illegal"],e:"il-legal."},
{w:"HEALTH",a:["healthy"],e:"a healthy degree of scepticism = zdravá míra skepse."}]},

{id:"adult-music",title:"Never too late to play",
text:"Many adults regret giving up music lessons as children, believing it is too late to start again. Yet research suggests that learning an instrument later in life is far from {}. Playing music requires {}, coordination and memory, and regular practice appears to keep the brain {}. Adult learners also have certain {}: they tend to be more {} and better able to understand theory. Progress may be slower than for children, and some find it {} to play in front of others. However, with online lessons now {} available, there has never been a better time to take the plunge. The {} of finally mastering a favourite piece is hard to beat.",
gaps:[
{w:"POINT",a:["pointless"],e:"point → pointless."},
{w:"CONCENTRATE",a:["concentration"],e:"concentrate → concentration."},
{w:"ACT",a:["active"],e:"keep the brain active."},
{w:"STRONG",a:["strengths"],e:"strong → strength(s)."},
{w:"DISCIPLINE",a:["disciplined"],e:"disciplined = ukázněný."},
{w:"EMBARRASS",a:["embarrassing"],e:"-ing = trapné (situace)."},
{w:"WIDE",a:["widely"],e:"widely available."},
{w:"SATISFY",a:["satisfaction"],e:"satisfy → satisfaction."}]}
);

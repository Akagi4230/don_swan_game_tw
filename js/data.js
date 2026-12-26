// Static game data. Text is always [繁中, English].
const GROUPS={youth:['青年','Youth'],labor:['勞工','Workers'],farm:['農漁民','Farmers & fishers'],biz:['工商業主','Business'],senior:['長輩','Seniors'],civil:['軍公教','Public servants']};
const GK=Object.keys(GROUPS);
const ATT={cha:['口才','Charisma'],pol:['政策','Policy'],org:['組織','Organising'],int:['誠信','Integrity']};
const NAT={eco:['經濟','Economy'],live:['民生物價','Cost of living'],hous:['居住正義','Housing'],ener:['能源','Energy'],def:['國防','Defence'],welf:['社福醫療','Health & welfare'],env:['環境','Environment'],intl:['國際地位','Global standing']};
const CITY={ceco:['產業就業','Jobs & industry'],ctra:['交通','Transport'],chou:['居住','Housing'],csoc:['社福教育','Welfare & schools'],csaf:['治安防災','Safety & disaster prep'],cenv:['環境','Environment']};
const LABEL={money:['資金','Funds'],fame:['知名度','Fame'],appr:['好感度','Approval'],std:['黨內聲望','Party standing'],stress:['壓力','Stress'],cap:['政治資本','Political capital'],mom:['選戰氣勢','Momentum'],fisc:['財政','Public finances'],ten:['兩岸緊張','Cross-strait tension'],cfis:['市縣財政','Local finances'],orgz:['黨組織','Party organisation'],mine:['所屬政黨支持度','Your party’s support'],rul:['執政黨支持度','Ruling party’s support'],pa:['總統滿意度','President’s approval'],stance:['兩岸立場','Cross-strait stance'],...ATT,...GROUPS,...NAT,...CITY};
const PARTIES={
 kmt:{n:['國民黨','KMT'],c:'#1b62d1',s:-35,d:['百年老店，地方組織綿密，主張和平交流。論資排輩，新人要先熬。','A century-old party with deep local networks that favours engagement with Beijing. Seniority counts.']},
 dpp:{n:['民進黨','DPP'],c:'#12894a',s:45,d:['從黨外運動起家，主張台灣主體性。初選民調決勝，競爭激烈。','Born of the democracy movement, it stresses Taiwan’s own identity. Fierce poll-based primaries.']},
 tpp:{n:['民眾黨','TPP'],c:'#129aa3',s:0,d:['主打理性務實的第三勢力，年輕選民多，地方組織薄弱。','A pragmatic third force, popular with younger voters and thin on the ground locally.']},
 npp:{n:['時代力量','NPP'],c:'#c99700',s:55,d:['從社會運動走進議會的小黨。提名容易，資源很少。','A small party that came out of the protest movement. Easy to be nominated, hard to be funded.']},
 ind:{n:['無黨籍','Independent'],c:'#7c7078',s:0,d:['不靠黨也不欠黨。沒有初選，也沒有奧援。','Owe nobody, lean on nobody. No primary, and no safety net.']}};
// l: lean and tp: TPP strength, both from the 2024 presidential vote (l: + green, − blue); e: electorate in 10k; s: special municipality; d: legislative districts; a/b: mayor's party in 2026-01 / after the 2026-11 vote; g: voter mix
const COUNTIES={
 tpe:{n:['台北市','Taipei'],l:-3.3,tp:0.9,e:205,s:1,d:8,a:'kmt',b:'kmt',g:[20,15,1,22,22,20]},
 ntp:{n:['新北市','New Taipei'],l:-1.5,tp:0.99,e:336,s:1,d:12,a:'kmt',b:'kmt',g:[21,30,4,16,18,11]},
 tyn:{n:['桃園市','Taoyuan'],l:-2.5,tp:1.16,e:188,s:1,d:6,a:'kmt',b:'kmt',g:[25,31,5,15,13,11]},
 txg:{n:['台中市','Taichung'],l:-0.5,tp:1.14,e:232,s:1,d:8,a:'kmt',b:'dpp',g:[24,28,8,18,14,8]},
 tnn:{n:['台南市','Tainan'],l:9.2,tp:0.89,e:154,s:1,d:6,a:'dpp',b:'dpp',g:[19,26,18,13,17,7]},
 khh:{n:['高雄市','Kaohsiung'],l:6.3,tp:0.83,e:228,s:1,d:8,a:'dpp',b:'dpp',g:[19,31,10,13,17,10]},
 kee:{n:['基隆市','Keelung'],l:-5.1,tp:1.01,e:31,d:1,a:'kmt',b:'kmt',g:[17,33,5,10,21,14]},
 hsc:{n:['新竹市','Hsinchu City'],l:-1,tp:1.3,e:35,d:1,a:'tpp',b:'ind',g:[28,24,3,20,12,13]},
 hsh:{n:['新竹縣','Hsinchu County'],l:-7.6,tp:1.34,e:45,d:2,a:'kmt',b:'dpp',g:[26,26,10,17,13,8]},
 mia:{n:['苗栗縣','Miaoli'],l:-9.2,tp:1.13,e:43,d:2,a:'ind',b:'kmt',g:[17,28,20,9,19,7]},
 cha:{n:['彰化縣','Changhua'],l:-0.6,tp:1.09,e:101,d:4,a:'kmt',b:'dpp',g:[18,27,23,11,16,5]},
 nan:{n:['南投縣','Nantou'],l:-4.3,tp:0.98,e:40,d:2,a:'kmt',b:'kmt',g:[15,22,29,8,19,7]},
 yun:{n:['雲林縣','Yunlin'],l:4.3,tp:0.99,e:55,d:2,a:'kmt',b:'dpp',g:[14,20,35,6,20,5]},
 cyc:{n:['嘉義市','Chiayi City'],l:2.6,tp:0.96,e:21,d:1,a:'kmt',b:'dpp',g:[21,24,5,17,18,15]},
 cyh:{n:['嘉義縣','Chiayi County'],l:5.7,tp:0.87,e:41,d:2,a:'dpp',b:'dpp',g:[12,20,36,6,21,5]},
 pif:{n:['屏東縣','Pingtung'],l:4.9,tp:0.82,e:67,d:2,a:'dpp',b:'dpp',g:[14,23,31,7,18,7]},
 ila:{n:['宜蘭縣','Yilan'],l:4.5,tp:0.99,e:37,d:1,a:'kmt',b:'dpp',g:[17,25,20,11,18,9]},
 hua:{n:['花蓮縣','Hualien'],l:-16,tp:0.93,e:26,d:1,a:'kmt',b:'kmt',g:[16,25,17,10,18,14]},
 ttt:{n:['台東縣','Taitung'],l:-14.2,tp:0.88,e:17,d:1,a:'kmt',b:'kmt',g:[15,23,25,8,19,10]},
 pen:{n:['澎湖縣','Penghu'],l:-2.3,tp:0.94,e:9,d:1,a:'dpp',b:'kmt',g:[14,21,26,8,20,11]},
 kin:{n:['金門縣','Kinmen'],l:-28.5,tp:1.08,e:13,d:1,a:'ind',b:'kmt',g:[16,20,13,14,19,18]},
 lie:{n:['連江縣','Lienchiang'],l:-29,tp:1.02,e:1.2,d:1,a:'kmt',b:'kmt',g:[17,18,16,11,15,23]}};
const CK=Object.keys(COUNTIES);
// Townships share their county's voter mix; lean and size are their own
const TOWNS={},TOF={};
for(const r of TOWN_ROWS){const[id,c,zh,en,l,tp,e,w,x,y,bw,bh,bx,by,d]=r;TOWNS[id]={n:[zh,en],c,l,tp,e:e/7200,v:e,w:w==='k'?'kmt':w==='t'?'tpp':'dpp',x,y,bw,bh,bx,by,d,g:COUNTIES[c].g,s:COUNTIES[c].s,dist:zh.endsWith('區')};(TOF[c]=TOF[c]||[]).push(id)}
const TK=Object.keys(TOWNS),geo=c=>COUNTIES[c]||TOWNS[c],cof=c=>TOWNS[c]?TOWNS[c].c:c;
const seatOf=c=>TOF[c].reduce((a,b)=>TOWNS[b].e>TOWNS[a].e?b:a);
const PCODE={kmt:'k',dpp:'d',tpp:'t',npp:'n',ind:'i',own:'o'},PDEC=Object.fromEntries(Object.entries(PCODE).map(([a,b])=>[b,a]));
const LP24=TK.map(t=>PCODE[TOWNS[t].w]).join('');

const REGION={east:['hua','ttt','ila'],south:['tnn','khh','pif','cyh','cyc','yun'],north:['tpe','ntp','kee','tyn','hsc','hsh','ila']};
// a: party weight; f: fame multiplier; q: opponents' quality; nom: primary difficulty; dep: deposit (萬); sc: campaign cost scale; pay per 2 months
const OFFICES={
 village:{n:['里長','Village chief'],k:'local',age:23,a:.08,f:5.5,q:[44,58],nom:0,dep:3,sc:.08,pay:9,lv:1},
 town:{n:['鄉鎮市長','Township mayor'],k:'local',age:26,a:.3,f:2.7,q:[48,62],nom:22,dep:10,sc:.3,pay:18,lv:2,lim:2},
 council:{n:['議員','Councillor'],k:'local',age:23,a:.35,f:2.4,q:[38,66],nom:22,dep:10,sc:.4,pay:18,lv:2},
 mayor:{n:['縣市長','Mayor / magistrate'],k:'local',age:30,a:.52,f:1.3,q:[53,68],nom:50,dep:16,sc:1.6,pay:36,lv:4,lim:2},
 leg:{n:['立法委員','Legislator'],k:'nat',age:23,a:.55,f:1.65,q:[47,62],nom:36,dep:20,sc:1,pay:38,lv:3},
 list:{n:['不分區立委','At-large legislator'],k:'nat',age:23,nom:62,dep:20,sc:.6,pay:38,lv:3},
 pres:{n:['總統','President'],k:'nat',age:40,a:.55,f:1,q:[68,82],nom:66,dep:1500,sc:6,pay:95,lv:5,lim:2}};
const BACK={
 lawyer:{n:['律師','Lawyer'],d:['上過幾百次法庭，不怕辯論。','Hundreds of hours in court; debates hold no fear.'],fx:{pol:10,cha:5,int:2},m:160},
 doctor:{n:['醫師','Doctor'],d:['診間裡聽過整個社區的煩惱。','Your clinic has heard the whole neighbourhood’s troubles.'],fx:{pol:5,int:9,senior:7},m:240},
 creator:{n:['網紅','Content creator'],d:['三十萬訂閱，酸民也有三十萬。','300,000 subscribers, and about as many trolls.'],fx:{cha:9,fame:14,youth:9,senior:-4},m:110},
 engineer:{n:['竹科工程師','Chip engineer'],d:['受夠了加班，決定來改系統。','Done with overtime. Time to debug the system.'],fx:{pol:9,int:3,biz:5,youth:3},m:260},
 activist:{n:['社運工作者','Activist'],d:['大聲公比名片還常用。','You go through more megaphones than business cards.'],fx:{org:10,int:8,youth:6,labor:8,biz:-8},m:45},
 farmer:{n:['返鄉青農','Returning farmer'],d:['種過鳳梨，也看過產地價崩盤。','You have grown pineapples and watched the price collapse.'],fx:{org:6,int:5,farm:14},m:80},
 teacher:{n:['國中老師','Teacher'],d:['能讓三十個國中生安靜，還怕議會嗎。','If you can quiet thirty teenagers, a council is easy.'],fx:{pol:6,cha:4,civil:10},m:110},
 reporter:{n:['記者','Journalist'],d:['以前追著政治人物跑，現在換你被追。','You used to chase politicians. Now it’s your turn to run.'],fx:{cha:7,pol:3,fame:9},m:90},
 veteran:{n:['退役軍官','Retired officer'],d:['紀律、組織、準時，一樣都不少。','Discipline, organisation, punctuality.'],fx:{org:8,int:3,civil:12},m:130},
 vendor:{n:['夜市攤商','Night-market vendor'],d:['整條夜市都是你的樁腳。','The whole night market already works for you.'],fx:{cha:7,org:5,labor:9},m:100}};
// g: tab group; at: attribute that scales gains; c: base cost ×campaign scale when sc
const ACTIONS={
 street:{g:'ground',at:'cha',n:['掃街拜票','Work the streets'],d:['市場、騎樓、捷運站，一個一個握手。','Markets, arcades, station exits: one handshake at a time.'],fx:'fame+3 appr+1 mom+3 stress+8'},
 banquet:{g:'ground',at:'org',n:['跑紅白帖','Weddings & funerals'],d:['一個晚上五攤，每桌都要敬到。','Five banquets a night, a toast at every table.'],fx:'fame+2 senior+2 farm+2 labor+1 money-6 stress+9'},
 service:{g:'ground',at:'int',n:['選民服務','Constituent service'],d:['路燈、停車、長照申請，通通接。','Streetlights, parking tickets, care applications.'],fx:'appr+2.6 fame+1 senior+1 labor+1 money-4 stress+7'},
 talk:{g:'media',at:'cha',n:['上政論節目','Political talk show'],d:['三分鐘講完，還要會搶話。口誤會被剪成短影音。','Three minutes, constant interruptions. Slips go viral.'],fx:'fame+5 std+1 stress+8',flub:.13},
 social:{g:'media',at:'cha',n:['經營社群','Social media'],d:['短影音、直播、跟風迷因。','Short videos, livestreams, borrowed memes.'],fx:'fame+3.4 youth+2.4 money-5 stress+5'},
 expose:{g:'media',at:'pol',n:['開記者會爆料','Press-conference exposé'],d:['查證夠紮實就一戰成名，踢到鐵板就道歉。','Solid evidence makes your name. Weak evidence means an apology.'],fx:'fame+7 appr+1.5 std+2 stress+11',chk:['pol',42],bad:'fame+2 appr-5 int-2 stress+14'},
 study:{g:'self',n:['研讀政策','Study policy'],d:['預算書、法條、跟學者吃飯。','Budget books, statutes, dinner with academics.'],fx:'pol+1.7 stress+4'},
 train:{g:'self',n:['口條訓練','Speech coaching'],d:['對著鏡子練三十秒回答。','Thirty-second answers in front of a mirror.'],fx:'cha+1.7 money-8 stress+4'},
 net:{g:'self',n:['拜訪地方頭人','Court local leaders'],d:['宮廟主委、理事長、里長聯誼會。','Temple chairs, guild heads, the village chiefs’ club.'],fx:'org+1.7 farm+1 senior+1 money-6 stress+6'},
 rest:{g:'self',n:['休息陪家人','Rest with family'],d:['手機關機一個下午。','Phone off for one afternoon.'],fx:'stress-32'},
 crowd:{g:'money',at:'int',n:['小額募款','Small-donor drive'],d:['知名度和形象決定能募多少。','Fame and image decide how much comes in.'],fx:'youth+1 int+0.4 stress+5',m:s=>12+s.p.fame*1.3*s.p.appr/50},
 fund:{g:'money',at:'org',n:['募款餐會','Fundraising dinner'],d:['一桌一萬二，菜色普通，合照無限。','NT$12,000 a table. Average food, unlimited selfies.'],fx:'biz+1 youth-0.5 stress+9',m:s=>26+s.p.fame*1.9},
 corp:{g:'money',at:'org',n:['拜會企業金主','Visit corporate donors'],d:['錢來得快。人家會記得，檢調也會。','Fast money. Donors remember, and so do prosecutors.'],fx:'biz+3 labor-1.5 int-1.2 dirt+6 stress+6',m:s=>70+s.p.fame*2.6},
 job:{g:'money',n:['接演講和兼差','Paid talks & side jobs'],d:['沒有公職時的生活費。','Rent money while you hold no office.'],fx:'money+26 stress+6',if:s=>!s.office},
 party:{g:'party',at:'org',n:['走動黨部','Work the party office'],d:['泡茶、選黨代表、記住每個人的名字。','Tea, delegate elections, everyone’s name by heart.'],fx:'std+5 stress+5',if:s=>!['ind','own'].includes(s.p.party)},
 expand:{g:'party',at:'org',n:['拓展地方黨部','Open local branches'],d:['租辦公室、找主委、掛招牌。','Rent an office, find a chair, hang the sign.'],fx:'orgz+5 money-55 stress+7',if:s=>s.p.party==='own'},
 recruit:{g:'party',at:'cha',n:['招募候選人','Recruit candidates'],d:['說服一群人跟你一起賭。','Persuade other people to gamble with you.'],fx:'orgz+4 mine+0.8 money-25 stress+8',if:s=>s.p.party==='own'},
 rally:{g:'camp',at:'cha',sc:1,c:110,n:['造勢晚會','Campaign rally'],d:['舞台、汽笛喇叭、凍蒜。','A stage, air horns and chants of “Tòng-suán!”'],fx:'mom+12 fame+3 stress+11',if:s=>s.run},
 ads:{g:'camp',at:'cha',sc:1,c:80,n:['看板與廣告','Billboards & ads'],d:['整條路都是你的臉。','Your face, the length of the road.'],fx:'mom+8 fame+3.5 stress+3',if:s=>s.run},
 canvass:{g:'camp',at:'org',sc:1,c:22,n:['組織固票','Turn out the base'],d:['樁腳名單一個一個打電話。','Call every name on the precinct captains’ lists.'],fx:'mom+7 senior+1 stress+8',if:s=>s.run},
 neg:{g:'camp',at:'pol',sc:1,c:12,n:['打負面選戰','Go negative'],d:['有效，但會沾到手。','It works, and it sticks to your hands.'],fx:'mom+11 appr-3 int-1.5 dirt+2 stress+7',if:s=>s.run},
 interp:{g:'office',at:'pol',n:['質詢','Interpellation'],d:['準備一塊手板，問到官員冒汗。','One placard and a question that makes officials sweat.'],fx:'fame+4 appr+1.6 std+1.5 stress+7',if:s=>s.office&&['council','leg','list'].includes(s.office.k)},
 build:{g:'office',at:'org',n:['爭取地方建設','Win local projects'],d:['路要鋪，公園要修，補助款要搶。','Roads to pave, parks to fix, grants to grab.'],fx:'appr+3 farm+1 labor+1 biz+1 dirt+0.7 stress+7',if:s=>s.office&&['village','town','council','leg'].includes(s.office.k)},
 inspect:{g:'office',at:'int',n:['視察基層','Inspect the front line'],d:['穿防災背心，記得真的聽人說話。','Wear the disaster vest, and actually listen.'],fx:'appr+2.2 cap+5 stress+7',if:s=>s.gov},
 nego:{g:'office',at:'org',n:['府會與朝野協商','Cross-party talks'],d:['關門喝茶，出來再各自放話。','Tea behind closed doors, tough talk outside.'],fx:'cap+13 std-0.5 stress+8',if:s=>s.gov},
 speech:{g:'office',at:'cha',n:['發表全國談話','Address the nation'],d:['每個字都會被三個首都逐句分析。','Three capitals will parse every word.'],fx:'appr+2.4 cap+3 intl+1 ten+1 stress+7',if:s=>s.office&&s.office.k==='pres'}};
const AG={ground:['基層','Ground game'],camp:['選戰','Campaign'],office:['公務','Office'],media:['媒體','Media'],money:['募款','Money'],party:['黨務','Party'],self:['個人','Personal']};
// Bills need a legislative majority. aff: how willing each party is (−1..1). need: share of 113 seats
const BILLS={
 wage:{n:['最低工資大幅調升','Major minimum-wage rise'],d:['勞工等很久了，小店家臉很綠。','Workers have waited; small shops wince.'],fx:'labor+8 youth+4 biz-6 live+6 eco-2',aff:{kmt:0,dpp:.4,tpp:.2,npp:.9}},
 house:{n:['社會住宅倍增條例','Double social housing'],d:['直接興辦加包租代管。','Build more and lease more.'],fx:'youth+8 labor+3 hous+11 fisc-8',aff:{kmt:0,dpp:.4,tpp:.5,npp:.9}},
 vacant:{n:['空屋重稅','Heavy vacancy tax'],d:['讓房子拿來住，不是拿來囤。','Homes for living in, not hoarding.'],fx:'youth+8 biz-8 hous+8 fisc+4',aff:{kmt:-.3,dpp:.2,tpp:.5,npp:1}},
 pension:{n:['年金再改革','Pension reform, round two'],d:['算數學很簡單，算選票很難。','Easy arithmetic, terrible politics.'],fx:'civil-11 senior-3 youth+6 fisc+12',aff:{kmt:-.7,dpp:.2,tpp:.2,npp:.3}},
 raise:{n:['軍公教加薪','Public-sector pay rise'],d:['留才，也留票。','Keeps staff, and votes.'],fx:'civil+10 def+2 fisc-6',aff:{kmt:.6,dpp:.2,tpp:.1,npp:0}},
 arms:{n:['國防特別預算','Special defence budget'],d:['不對稱戰力、無人機、彈藥庫存。','Asymmetric kit, drones and stockpiles.'],fx:'def+13 intl+4 ten+5 fisc-10',aff:{kmt:-.35,dpp:.9,tpp:-.1,npp:.6}},
 strait:{n:['兩岸經貿協議','Cross-strait trade pact'],d:['開放市場換訂單，街頭可能不平靜。','Market access for orders. The streets may stir.'],fx:'eco+8 biz+8 ten-10 youth-7 def-3',aff:{kmt:.7,dpp:-1,tpp:0,npp:-1}},
 nuke:{n:['核電重啟與延役','Restart nuclear plants'],d:['供電更穩，核廢料放哪裡再吵一次。','Steadier power, and the waste argument again.'],fx:'ener+12 biz+5 eco+2 env-3',aff:{kmt:.9,dpp:-.4,tpp:.7,npp:-.9}},
 green:{n:['再生能源加速法','Renewables acceleration act'],d:['風機、光電、儲能，還有漁民的抗議。','Turbines, solar, storage and angry fishers.'],fx:'ener+7 env+9 farm-5 biz+2 fisc-4',aff:{kmt:-.4,dpp:.9,tpp:.1,npp:.7}},
 care:{n:['長照擴大方案','Long-term care expansion'],d:['讓照顧者能喘口氣。','Give carers room to breathe.'],fx:'senior+9 labor+3 welf+11 fisc-8',aff:{kmt:.4,dpp:.5,tpp:.5,npp:.7}},
 nhi:{n:['健保財務改革','Health-insurance reform'],d:['保費和部分負擔都要動。','Premiums and co-pays both move.'],fx:'welf+6 fisc+7 senior-4 labor-3',aff:{kmt:-.2,dpp:.2,tpp:.3,npp:.1}},
 cash:{n:['普發現金一萬元','NT$10,000 for everyone'],d:['大家都開心，除了財政部。','Everyone cheers except the finance ministry.'],fx:'live+6 youth+3 labor+4 senior+4 fisc-13',aff:{kmt:.6,dpp:-.3,tpp:.4,npp:-.3}},
 agri:{n:['農業保價與退休金','Farm price floors & pensions'],d:['讓務農也能退休。','So that farmers can retire too.'],fx:'farm+11 fisc-6 live-1',aff:{kmt:.6,dpp:.4,tpp:.1,npp:.4}},
 scam:{n:['打詐專法升級','Tougher anti-scam law'],d:['平台要負責，車手要重判。','Platforms answer for ads; mules face real time.'],fx:'live+4 senior+5 youth+2 biz-2',aff:{kmt:.3,dpp:.6,tpp:.5,npp:.5}},
 baby:{n:['0到6歲國家一起養','State-backed childcare, ages 0–6'],d:['托育、津貼、育嬰留停一次到位。','Childcare, allowances and parental leave together.'],fx:'youth+7 welf+6 labor+2 biz-2 fisc-7',aff:{kmt:.4,dpp:.6,tpp:.5,npp:.7}},
 chip:{n:['晶片與AI投資條例','Chips & AI investment act'],d:['護國神山需要水、電和人才。','The “sacred mountain” needs water, power and people.'],fx:'eco+11 biz+8 ener-4 env-3 fisc-3',aff:{kmt:.5,dpp:.6,tpp:.6,npp:-.3}},
 walk:{n:['行人安全基本法','Pedestrian safety act'],d:['把「行人地獄」四個字拿掉。','Retire the phrase “pedestrian hell”.'],fx:'youth+4 senior+5 live+4 fisc-2',aff:{kmt:.3,dpp:.5,tpp:.6,npp:.8}},
 vote18:{n:['18歲公民權修憲','Voting age of 18 (constitutional)'],d:['需要四分之三立委同意，再交公民複決。','Needs three-quarters of legislators, then a referendum.'],fx:'youth+13 int+2 intl+3',need:.75,aff:{kmt:.45,dpp:.9,tpp:.9,npp:1}}};
// Executive decrees for the president (no vote)
const DECREES={
 transit:{n:['過境外交','Transit diplomacy'],d:['停留兩晚，行程表寫滿。','Two nights and a very full schedule.'],c:18,fx:'intl+7 ten+6 fame+1'},
 south:{n:['深化新南向','Deepen southbound ties'],d:['東南亞、印度、澳洲，訂單不放同一個籃子。','Spread orders across South-East Asia, India and Australia.'],c:16,fx:'eco+3 intl+4 biz+2 fisc-2'},
 dialog:{n:['釋出兩岸對話善意','Offer cross-strait dialogue'],d:['對等尊嚴，不設前提，先從觀光談起。','As equals, no preconditions, starting with tourism.'],c:20,fx:'ten-10 biz+3 def-1 youth-2'},
 trade:{n:['推進區域貿易談判','Push regional trade talks'],d:['一關一關談，一國一國拜託。','Chapter by chapter, capital by capital.'],c:24,fx:'eco+5 intl+5 farm-3'},
 drill:{n:['全社會防衛演習','Whole-of-society defence drill'],d:['避難、物資、通訊，全部走一遍。','Shelters, supplies and comms, end to end.'],c:16,fx:'def+7 ten+3 live-1'},
 price:{n:['平抑物價專案','Price-stability task force'],d:['查囤積、調關稅、盯雞蛋。','Chase hoarders, trim tariffs, watch the eggs.'],c:14,fx:'live+7 fisc-4 biz-2'},
 grid:{n:['電網韌性工程','Grid resilience works'],d:['不要再有小動物讓半個城市停電。','No more squirrels blacking out half a city.'],c:18,fx:'ener+7 fisc-4'},
 credit:{n:['青年安心成家','First-home support'],d:['利息補貼，但記得防炒作。','Subsidised interest, with anti-flipping rules.'],c:16,fx:'hous+4 youth+4 fisc-5'}};
const PROJECTS={
 mrt:{n:['捷運新線','New metro line'],d:['環評、經費、路線，每一項都能吵兩年。','Every step takes two years of arguing.'],c:34,t:6,fx:'ctra+18 ceco+4 cfis-14 appr+4'},
 bus:{n:['公車路網重整','Bus network overhaul'],d:['班次準、轉乘順、司機加薪。','On time, connected, drivers paid properly.'],c:16,t:2,fx:'ctra+8 cfis-3 senior+2'},
 walkc:{n:['人行道與路口改造','Pavements & safer junctions'],d:['停車格少了，活著過馬路的人多了。','Fewer parking bays, more people home alive.'],c:20,t:3,fx:'ctra+5 csaf+6 cfis-4 youth+3 biz-2'},
 park:{n:['招商與產業園區','Industrial park'],d:['廠商要地要水要電，鄰居要安靜。','Firms want land, water and power; neighbours want quiet.'],c:24,t:3,fx:'ceco+13 cenv-5 cfis+5 biz+5'},
 shouse:{n:['市辦社宅','City social housing'],d:['先說服里民，再動土。','Persuade the neighbours, then break ground.'],c:24,t:4,fx:'chou+14 cfis-7 youth+5'},
 kinder:{n:['公共化幼兒園','Public kindergartens'],d:['抽籤中籤率拉高，家長鬆一口氣。','Better odds in the places lottery.'],c:18,t:2,fx:'csoc+9 cfis-4 youth+4 labor+2'},
 lunch:{n:['營養午餐免費','Free school lunches'],d:['家長歡迎，廚房人力要跟上。','Parents cheer; kitchens need staff.'],c:14,t:1,fx:'csoc+6 cfis-6 labor+3 youth+2'},
 flood:{n:['治水與滯洪池','Flood control basins'],d:['做得好沒人記得，沒做好全國都看到。','Done well, nobody notices.'],c:22,t:3,fx:'csaf+12 cfis-6 farm+3'},
 police:{n:['警消人力與裝備','Police & fire staffing'],d:['補人、補裝備、補津貼。','People, kit and allowances.'],c:16,t:2,fx:'csaf+8 cfis-4 civil+3'},
 trash:{n:['垃圾處理升級','Waste-treatment upgrade'],d:['焚化爐蓋在哪裡，永遠是政治題。','Where the incinerator goes is always political.'],c:26,t:3,fx:'cenv+13 cfis-7 appr-2'},
 air:{n:['空污與河川整治','Clean air & rivers'],d:['工廠裝濾網，河邊有了步道。','Filters on stacks, paths by the river.'],c:18,t:3,fx:'cenv+10 cfis-4 biz-2 youth+2'},
 fest:{n:['大型燈會與演唱會','Festivals & concerts'],d:['人潮、錢潮、塞車潮。','Crowds, cash and traffic.'],c:12,t:1,fx:'ceco+4 cfis-4 fame+4 ctra-2 youth+3'},
 bonds:{n:['開源節流方案','Balance-the-books plan'],d:['砍預算會得罪每一個人一點點。','Cuts annoy everyone a little.'],c:18,t:1,fx:'cfis+14 appr-3 civil-3 biz-1'}};
const PREMIERS={
 tech:{n:['技術官僚','Technocrat'],d:['行政穩、話不多。各項施政略有提升。','Steady and quiet. Small lift to every metric.'],},
 elder:{n:['黨內大老','Party elder'],d:['擺平黨內，自家立委更聽話。','Keeps your own legislators in line.']},
 coal:{n:['在野合作內閣','Coalition cabinet'],d:['分享閣員席位，換在野黨的票。','Share posts in return for opposition votes.']},
 fin:{n:['財經專家','Economist'],d:['顧經濟也顧荷包。','Looks after growth and the budget.']}};
const DEBATE=[
 {q:['房價已經高到年輕人買不起，你怎麼解決？','Young people can’t afford homes. What will you do?'],b:'pol'},
 {q:['對手指控你缺乏經驗，請你回應。','Your opponent says you lack experience. Respond.'],b:'cha'},
 {q:['有民眾質疑你的政治獻金來源。','A voter questions where your donations come from.'],b:'int'},
 {q:['缺電與電價調漲，你的能源政策是什麼？','Power shortages and rising bills: what is your energy policy?'],b:'pol'},
 {q:['請用三十秒說服還沒決定的選民。','You have thirty seconds to win undecided voters.'],b:'cha'},
 {q:['你會不會做滿任期？','Will you serve your full term?'],b:'int'},
 {q:['少子化是國安危機，你的具體做法？','The birth rate is a national-security issue. Specifics, please.'],b:'pol'},
 {q:['對手剛剛打斷你三次，現在輪到你。','You’ve been interrupted three times. Your turn.'],b:'cha'},
 {q:['你過去的一則貼文和現在的主張矛盾。','An old post contradicts your current position.'],b:'int'},
 {q:['兩岸關係緊張，你如何守護和平？','Tension is rising across the strait. How will you keep the peace?'],b:'pol'}];
const SN=[['林','Lin'],['陳','Chen'],['黃','Huang'],['張','Chang'],['李','Li'],['王','Wang'],['吳','Wu'],['劉','Liu'],['蔡','Tsai'],['楊','Yang'],['許','Hsu'],['鄭','Cheng'],['謝','Hsieh'],['郭','Kuo'],['洪','Hung'],['邱','Chiu'],['曾','Tseng'],['廖','Liao'],['徐','Hsu'],['葉','Yeh'],['簡','Chien'],['游','Yu'],['石','Shih'],['溫','Wen']];
const GN=[['禾岑','He-tsen'],['沐川','Mu-chuan'],['允澄','Yun-cheng'],['岳霖','Yueh-lin'],['芷甯','Chih-ning'],['柏諺','Po-yen'],['海晴','Hai-ching'],['承曜','Cheng-yao'],['若彤','Jo-tung'],['冠廷','Kuan-ting'],['稻香','Tao-hsiang'],['書宇','Shu-yu'],['品睿','Pin-jui'],['千樺','Chien-hua'],['振豐','Chen-feng'],['素琴','Su-chin'],['天祐','Tien-yu'],['語禎','Yu-chen'],['金水','Chin-shui'],['秋菊','Chiu-chu'],['昀蓁','Yun-chen'],['德旺','Te-wang'],['曉彤','Hsiao-tung'],['土城','Tu-cheng'],['凱翔','Kai-hsiang'],['玉蘭','Yu-lan'],['子謙','Tzu-chien'],['月娥','Yueh-e']];
const ACH={
 first:[['凍蒜！','Tòng-suán!'],['第一次當選公職','Win your first election']],
 village:[['里民的靠山','Pillar of the village'],['當選里長','Become a village chief']],
 council:[['質詢台新星','Rising interpellator'],['當選議員','Become a councillor']],
 town:[['地方父母官','Hometown leader'],['當選鄉鎮市長','Become a township mayor']],
 mayor:[['一方諸侯','Lord of the county'],['當選縣市長','Become a mayor or magistrate']],
 leg:[['國會殿堂','Into the Legislative Yuan'],['當選立法委員','Become a legislator']],
 pres:[['520就職','Inauguration Day'],['當選總統','Become president']],
 pres2:[['連任成功','Four more years'],['連任總統','Win a second presidential term']],
 ladder:[['從里長到總統','From village to palace'],['同一局當過里長和總統','Serve as village chief and president in one game']],
 indpres:[['素人總統','The outsider president'],['以無黨籍身分當選總統','Win the presidency as an independent']],
 found:[['另起爐灶','Build your own stove'],['自己創立政黨','Found your own party']],
 ownwin:[['黨主席兼總統','Founder in chief'],['以自創政黨當選總統','Win the presidency with your own party']],
 own5:[['跨過5%門檻','Past the 5% line'],['自創政黨取得不分區席次','Win at-large seats with your own party']],
 ownbig:[['第一大黨','Largest party'],['自創政黨成為立法院第一大黨','Lead the legislature with your own party']],
 switch:[['政治變色龍','Political chameleon'],['一局內加入過三個政黨','Join three parties in one game']],
 flip:[['翻轉鐵票區','Stronghold flipper'],['在對手的鐵票縣市當選縣市長或立委','Win a mayoral or district seat on hostile ground']],
 land:[['壓倒性勝利','Landslide'],['單一席次選舉得票率超過65%','Take over 65% in a single-seat race']],
 close:[['驗票到天亮','Recount till dawn'],['差距不到1%勝選','Win by under one point']],
 lost:[['落選頭','Best of the losers'],['輸掉一場選舉','Lose an election']],
 come:[['東山再起','Comeback'],['連輸兩次後當選','Win after two straight defeats']],
 bill:[['三讀通過','Third reading'],['推動一項法案三讀','Get a bill passed']],
 bill8:[['立法機器','Lawmaking machine'],['一局內通過八項法案','Pass eight bills in one game']],
 amend:[['修憲時刻','Constitutional moment'],['完成18歲公民權修憲','Lower the voting age by amendment']],
 proj6:[['城市建造者','City builder'],['縣市長任內完成六項市政計畫','Finish six city projects']],
 typh:[['風雨中的決定','Call of the storm'],['颱風天做對停班停課決定','Get a typhoon-day decision right']],
 quake:[['第一時間到場','First on the scene'],['以首長身分處理大地震','Lead the response to a major quake']],
 peace:[['走過海峽風暴','Through the strait storm'],['擔任總統時化解封鎖危機','Defuse a blockade crisis as president']],
 clean:[['一介不取','Spotless'],['當選總統時誠信80以上','Win the presidency with integrity of 80+']],
 rich:[['金庫滿滿','War chest'],['手上資金超過3000萬','Hold more than NT$30 million']],
 broke:[['選到脫褲','Spent to the bone'],['資金見底仍當選','Win with almost no money left']],
 star:[['家喻戶曉','Household name'],['知名度達到90','Reach 90 fame']],
 love:[['八成民意','Eight in ten'],['好感度達到80','Reach 80 approval']],
 recall:[['罷免不成','Recall survived'],['挺過一次罷免','Survive a recall vote']],
 debate:[['辯論之王','Debate champion'],['辯論三回合全勝','Win all three debate rounds']],
 jail:[['土城看守所','A cell in Tucheng'],['因貪瀆案結束政治生涯','End your career in a corruption case']],
 fire:[['肝指數紅字','Burnout'],['壓力爆表住院','Land in hospital from stress']],
 retire:[['優雅下台','A graceful exit'],['完成任期後結束遊戲','End the game after a completed presidency']],
 en:[['雙語國家','Bilingual nation'],['用兩種語言玩過遊戲','Play in both languages']]};

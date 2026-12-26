// Random events. Each: id, c(ategory), w(eight), if(state), mo(months), once, base(effects that always happen), n(title), d(body), o(ptions)
// Option: {n:label, fx, r:result, chk:[attribute,difficulty], bad:effects on failure, br:result on failure, fn:engine hook}
const isP=s=>!!(s.office&&s.office.k==='pres'),isM=s=>!!(s.office&&s.office.k==='mayor'),isX=s=>isP(s)||isM(s);
const isLeg=s=>!!(s.office&&['leg','list'].includes(s.office.k)),none=s=>!s.office,rep=s=>s.office&&!isX(s);
const big=s=>['kmt','dpp','tpp','npp'].includes(s.p.party);
const O=(zh,en,fx,rz,re,x)=>({n:[zh,en],fx,r:[rz,re],...x});
const F=(at,dc,bad,bz,be)=>({chk:[at,dc],bad,br:[bz,be]});
const EVENTS=[
// ───── International
{id:'tariff',c:'intl',w:5,base:'eco-4 biz-2',n:['美國宣布調高關稅','Washington raises tariffs'],d:['工具機、扣件和電子零件首當其衝，中部工廠開始放無薪假。','Machine tools, fasteners and electronics are hit first. Factories in central Taiwan start unpaid leave.'],o:[
 O('走訪工廠，要求紓困','Tour factories and demand relief','labor+4 biz+3 fame+2 stress+5','老闆和作業員第一次站在同一邊，都在跟你訴苦。','For once the boss and the line workers agree, and both are telling you about it.'),
 O('主張分散市場','Argue for diversifying markets','pol+1 biz+2 fame+2','你畫了一張出口占比圖，被財經媒體轉載。','Your export-share chart gets picked up by the business press.',F('pol',40,'fame+1 appr-2','你把順差講成逆差，剪輯影片一小時內上線。','You mix up surplus and deficit. The clip is online within the hour.')),
 O('先不表態','Say nothing yet','appr-1','沒有人罵你，也沒有人提到你。','Nobody criticises you. Nobody mentions you either.')]},
{id:'tariffP',c:'intl',w:6,if:isP,base:'eco-5',n:['關稅談判最後期限','Tariff deadline'],d:['談判團隊從華府傳回訊息：對方要更大的農產品市場准入，還要更多投資承諾。','Your team in Washington reports back: they want more farm access and bigger investment pledges.'],o:[
 O('開放部分農產品','Open some farm markets','eco+7 intl+3 farm-9 biz+4','關稅降下來了，豬農的車隊也開上凱道。','The tariff comes down. The pig farmers’ convoy goes up Ketagalan Boulevard.'),
 O('承諾半導體投資','Pledge chip investment','eco+4 intl+4 ener+1 civil-1 appr-2','換到降稅，在野黨說你把護國神山搬走。','You get the cut. The opposition says you gave the sacred mountain away.'),
 O('硬撐到底','Hold the line','eco-4 intl-2 appr+3 farm+4','民調小漲，訂單小跌。','Your polls tick up as orders tick down.')]},
{id:'pla',c:'strait',w:6,base:'ten+7',n:['共軍環台演訓','PLA drills around Taiwan'],d:['國防部公布最新動態圖，海空域共機共艦數量創今年新高。股市開低，超市泡麵架空了一半。','The defence ministry’s map shows the most aircraft and ships this year. Stocks open lower and half the instant-noodle shelf is gone.'],o:[
 O('呼籲團結，支持國軍','Call for unity behind the military','fame+2 appr+2 civil+3 stance+4','你到營區外送了三百杯珍奶。','You deliver three hundred bubble teas to a base gate.'),
 O('呼籲恢復對話','Call for talks to resume','fame+2 biz+3 stance-4 youth-1','有人說你務實，有人在留言區貼標籤。','Some call you pragmatic. Others have labels for you in the comments.'),
 O('教大家準備避難包','Show people how to pack a go-bag','appr+3 pol+0.5 fame+1','意外實用，影片被三個里的群組轉傳。','Surprisingly useful. Three neighbourhood chat groups share the video.')]},
{id:'plaP',c:'strait',w:8,if:isP,base:'ten+6 eco-2',n:['凌晨三點的國安會議','National security meeting, 3 a.m.'],d:['共艦越過24浬線。幕僚把三份方案放在桌上，咖啡已經是第四杯。','Warships have crossed the 24-mile line. Three options are on the table next to your fourth coffee.'],o:[
 O('海巡並航監控，低調處理','Shadow with the coast guard, keep it quiet','ten-3 appr+1 def+1','對方天亮前折返，新聞只播了兩分鐘。','They turn back before dawn. It gets two minutes on the news.'),
 O('公開影像，爭取國際聲援','Release footage, seek support abroad','intl+6 ten+4 appr+3 def+1','七個國家發表聲明，股市跌了三天。','Seven governments issue statements. The market falls for three days.'),
 O('啟動熱線降溫','Use back channels to cool things','ten-9 appr-2 youth-3 biz+3','船退了。國會要求你說清楚談了什麼。','The ships leave. The legislature wants to know what was said.',F('org',48,'ten+2 appr-3','電話沒有人接，消息卻先走漏。','Nobody picks up, and the attempt leaks.'))]},
{id:'blockade',c:'strait',w:60,cd:9,if:s=>isP(s)&&s.nat.ten>=76,n:['海峽危機：「執法巡查」封鎖','Strait crisis: a “law-enforcement” quarantine'],d:['對岸宣布對進出台灣的商船進行登檢。保險公司停止承保，天然氣存量開始倒數。全世界都在等你說第一句話。','Beijing announces inspections of all ships bound for Taiwan. Insurers pull cover and gas reserves start to count down. The world waits for your first sentence.'],o:[
 O('海軍護航商船','Escort merchant ships with the navy','ten-14 def+3 intl+6 appr+8 eco-6 stress+18','第一艘LNG船靠港時，港邊的人都在哭。危機持續兩週後降溫。','When the first gas carrier docks, people on the quay are in tears. After two weeks it eases.',{...F('org',50,'ten+8 eco-10 appr-6 stress+25','一次碰撞讓局勢更加緊繃，油輪掉頭離開。','A collision makes everything worse. The tankers turn around.'),fn:'peace'}),
 O('聯合盟友外交斡旋','Work the phones with allies','ten-20 intl+5 eco-5 appr+3 stress+15','多國艦隊「例行通過」海峽，登檢無聲結束。','A multinational flotilla makes a “routine transit” and the inspections quietly stop.',{...F('pol',50,'ten+3 eco-8 appr-5 stress+20','盟友表示關切，僅止於關切。','Allies express concern, and only concern.'),fn:'peace'}),
 O('接受談判，換取解除','Agree to talks to lift it','ten-32 appr-9 youth-10 biz+6 def-3 stress+14','船又開始動了，凱道上也坐滿了人。','Ships move again, and the boulevard fills with protesters.',{fn:'peace'})]},
{id:'ally',c:'intl',w:3,base:'intl-4',n:['又一個邦交國斷交','Another ally switches recognition'],d:['外交部凌晨召開記者會，降旗畫面在早餐店循環播放。','A pre-dawn foreign ministry briefing. The flag-lowering plays on loop in every breakfast shop.'],o:[
 O('譴責打壓','Condemn the pressure','stance+3 fame+2 civil+1','你的聲明有六百個讚和四百個怒。','Your statement gets 600 likes and 400 angry faces.'),
 O('主張務實外交','Argue for practical ties over formal ones','pol+0.6 appr+1 fame+1','你列出駐外辦事處的實際功能，學者點頭。','You list what the representative offices actually do. Academics nod.'),
 O('批評政府外交失靈','Blame the government','rul-1 std+1 fame+3','談話節目連三天請你上去罵。','Talk shows book you three nights in a row to say it again.')]},
{id:'who',c:'intl',w:3,mo:[5],n:['世界衛生大會再度拒邀','Shut out of the World Health Assembly again'],d:['台灣代表團在日內瓦場外開了自己的記者會。','Taiwan’s delegation holds its own press conference outside the venue in Geneva.'],o:[
 O('拍英文短片發聲','Record an English video','intl+2 youth+3 fame+3','發音被糾正了七次，但觀看破百萬。','Your pronunciation is corrected seven times, and it passes a million views.',F('cha',38,'fame+2 appr-2','念錯關鍵單字，成為國際迷因。','One mispronounced word makes you an international meme.')),
 O('關心國內醫療量能','Turn to hospitals at home','welf+2 appr+2','護理師留言說：終於有人提了。','A nurse comments: finally, someone said it.')]},
{id:'japan',c:'intl',w:3,n:['日本強震，台灣發起募款','Quake in Japan, Taiwan raises money'],d:['「這次換我們」的標語一夜刷滿社群。','“This time it’s our turn” is everywhere overnight.'],o:[
 O('捐出兩個月薪水','Donate two months’ pay','money-16 appr+3 int+1 intl+2','便利商店的捐款機前排起了隊。','People queue at convenience-store kiosks to give.'),
 O('發文集氣','Post a message of support','fame+1','圖很美，有人問你捐了沒。','Lovely picture. Someone asks whether you gave.')]},
{id:'oil',c:'intl',w:4,base:'live-5 ener-3',n:['中東衝突推升油價','Middle East conflict lifts oil prices'],d:['機車加滿一桶比上個月多二十元，運輸業喊漲。','Filling a scooter costs NT$20 more than last month. Hauliers want higher rates.'],o:[
 O('要求凍漲油電','Demand a freeze on fuel and power prices','labor+4 senior+2 fisc-3 fame+2','計程車司機對你按了一聲友善的喇叭。','A taxi driver gives you a friendly honk.'),
 O('主張合理反映成本','Argue prices should reflect cost','int+1 biz+2 labor-3 fisc+2','經濟學家稱讚你，你的媽媽問你在想什麼。','Economists praise you. Your mother asks what you were thinking.'),
 O('推大眾運輸補貼','Push transit subsidies','youth+3 env+1 fisc-2 appr+1','月票族說這題你會。','Monthly-pass holders approve.')]},
{id:'chipboom',c:'intl',w:4,base:'eco+5 ener-2',n:['AI訂單爆滿，出口創新高','AI orders push exports to a record'],d:['經濟成長率上修，但早餐店老闆說沒感覺。','Growth is revised up. The breakfast-shop owner says she can’t feel it.'],o:[
 O('談分配：讓果實人人有份','Talk about sharing the gains','labor+4 youth+3 biz-2 fame+2','「經濟很好，那我呢」成了你的金句。','“The economy’s great. What about me?” becomes your line.'),
 O('談產業：水電人才要跟上','Talk about water, power and talent','biz+4 pol+0.6 fame+1','工業區理事長加了你的LINE。','The industrial-park chair adds you on LINE.')]},
{id:'baseball',c:'intl',w:3,mo:[3,11],n:['棒球國際賽奪冠之夜','A championship night for baseball'],d:['全台灣都在熬夜，總統府前人山人海，沒有人在意你是哪一黨。','The whole island is awake. Crowds fill the streets and nobody cares which party you’re in.'],o:[
 O('穿球衣去現場尬喊','Wear the jersey and join the chant','fame+3 youth+3 appr+2 stress-8','你喊到沒聲音，隔天質詢只能用寫的。','You lose your voice. Tomorrow’s speech will be in writing.'),
 O('呼籲支持基層棒球','Call for grassroots funding','pol+0.5 appr+2 int+0.5','國小教練傳來一張破手套的照片。','A primary-school coach sends you a photo of a torn glove.'),
 O('在家看就好','Watch at home','stress-14','難得，跟家人一起跳起來尖叫。','For once you get to scream at the TV with your family.')]},
{id:'supply',c:'intl',w:3,base:'eco-2 live-2',n:['紅海航線再度中斷','Red Sea shipping disrupted again'],d:['貨櫃運價翻倍，家具行說沙發要等到明年。','Container rates double. The furniture shop says your sofa will arrive next year.'],o:[
 O('協助中小企業','Help small exporters','biz+4 money-8 fame+1','你辦了一場說明會，來了兩百位老闆。','You host a briefing and two hundred owners show up.'),
 O('關注民生物資','Watch household goods','live+2 senior+2 fame+1','你到賣場抄標籤，店員以為你是督導。','You copy down price tags. Staff think you’re from head office.')]},
// ───── Disasters
{id:'typhM',c:'disaster',w:22,mo:[7,9],cd:5,if:isM,n:['颱風路徑：停班停課？','Typhoon track: close schools and offices?'],d:['晚上八點，風力預報剛好卡在標準線上。你的粉專湧入兩萬則留言，內容都一樣。','8 p.m. The wind forecast sits exactly on the threshold. Twenty thousand comments on your page say the same thing.'],o:[
 O('宣布停班停課','Declare a typhoon day','','','',{fn:'typhStop'}),
 O('照常上班上課','Work and school as usual','','','',{fn:'typhGo'}),
 O('只停晚上','Close from the evening only','appr-1 youth-1 biz+1 stress+6','兩邊都不滿意，但也沒有人受傷。','Neither side is happy, but nobody is hurt.')]},
{id:'typhP',c:'disaster',w:18,mo:[7,9],cd:5,if:isP,base:'env-3 live-3',n:['強颱重創東部與南部','Severe typhoon hits the east and south'],d:['蘇花中斷，數十萬戶停電。中央災害應變中心等你過去。','The Suhua Highway is cut and hundreds of thousands have no power. The emergency centre is waiting.'],o:[
 O('進駐應變中心指揮','Take charge at the emergency centre','appr+5 cap+4 stress+13 live+2','三天沒回官邸。電力在四十八小時內恢復九成五。','Three days without going home. Power is 95% back within forty-eight hours.'),
 O('立刻搭直升機勘災','Fly to the disaster zone now','fame+1 appr+3 stress+9','鏡頭很好看，但救災直升機少了一架。','Great pictures, but the rescue teams were one helicopter short.',F('int',45,'appr-6 stress+10','災民當面問你為什麼佔用救援資源。','A survivor asks why you’re using a rescue helicopter.')),
 O('授權地方，中央給錢','Let local governments lead, send money','fisc-6 appr+2 farm+4 cap-3','錢到得比人快，地方首長意外配合。','The money arrives before the officials do. Mayors are unusually cooperative.')]},
{id:'typh',c:'disaster',w:12,mo:[7,9],cd:5,if:s=>!isX(s),base:'env-2 live-2 farm-1',n:['颱風過後的爛泥巴','Mud after the typhoon'],d:['淹水退了，巷子裡都是泡過水的冰箱和沙發。','The water is gone. The lanes are full of ruined fridges and sofas.'],o:[
 O('捲袖子清淤泥','Roll up your sleeves and shovel','appr+5 labor+2 senior+2 stress+12','你鏟了八小時，沒有帶攝影師。照片是鄰居拍的。','Eight hours with a shovel and no photographer. A neighbour took the picture.'),
 O('帶團隊和記者勘災','Survey the damage with the press','fame+4 appr+1 stress+6','新聞播了三十秒，其中二十秒是你的雨鞋。','Thirty seconds on the news, twenty of them your boots.',F('int',40,'fame+3 appr-5','「作秀」兩個字上了標題。','The headline includes the words “photo op”.')),
 O('募集物資','Collect supplies','money-15 appr+3 org+1','倉庫塞滿泡麵和尿布，你學會了物流。','The warehouse fills with noodles and nappies. You learn logistics.')]},
{id:'quake',c:'disaster',w:5,cd:8,if:s=>!isX(s),base:'live-3 welf-1',n:['規模7.0強震','Magnitude 7.0 earthquake'],d:['國家級警報響了，手機和吊燈一起晃。東部傳出大樓傾斜。','The national alert blares as the lamps start to swing. A building in the east is leaning.'],o:[
 O('趕赴現場當志工','Go and volunteer','appr+5 fame+3 stress+14 int+1','你在收容所發了一整夜的毯子。','You hand out blankets all night at the shelter.'),
 O('查老舊校舍補強進度','Audit unreinforced schools','pol+1.5 fame+3 civil+2 stress+7','你公布一份名單，兩週後經費就下來了。','You publish a list. Two weeks later the money appears.',F('pol',42,'fame+1 appr-3','名單有三所學校早就補強過了。','Three schools on your list were fixed years ago.')),
 O('捐款並轉發資訊','Donate and share information','money-20 appr+2','你轉發的收容所地圖幫上了忙。','The shelter map you share turns out to be useful.')]},
{id:'quakeX',c:'disaster',w:6,cd:8,if:isX,base:'live-4 csaf-3 fisc-3 cfis-4',n:['強震來襲，你是總指揮','Major quake, and you’re in charge'],d:['大樓倒塌，仍有人受困。黃金七十二小時從現在開始算。','A building is down with people inside. The golden seventy-two hours start now.'],o:[
 O('全力搜救，請國際隊伍支援','All-out rescue, accept foreign teams','appr+7 intl+3 stress+18 fisc-3','第六十八小時，救出最後一位生還者。全國都在螢幕前鼓掌。','At hour sixty-eight the last survivor comes out. The whole country applauds at their screens.',{fn:'quake'}),
 O('先安置災民，發放慰助金','Shelter and pay survivors first','appr+5 senior+3 fisc-5 stress+13','帳篷兩小時搭好，隔間、冷氣、充電站都有。','Tents are up in two hours, with partitions, cooling and chargers.',{fn:'quake'}),
 O('追究建商責任','Go after the developers','int+2 youth+3 biz-4 appr+2 stress+12','檢方搜索了三家建設公司。','Prosecutors raid three construction firms.',{fn:'quake'})]},
{id:'drought',c:'disaster',w:6,mo:[3,5],cd:6,base:'farm-3 eco-2',n:['百年大旱，水庫見底','Worst drought in decades'],d:['媽祖都被請出來祈雨。科學園區開始載水車，二期稻作可能停灌。','Mazu herself is carried out to pray for rain. Chip fabs truck in water and rice paddies may lose irrigation.'],o:[
 O('替農民爭取停灌補償','Fight for compensation for farmers','farm+7 fisc-2 biz-1 fame+2','老農把一袋去年的米塞到你車上。','An old farmer puts a sack of last year’s rice in your car.'),
 O('主張工業用水優先','Put industry first','biz+6 eco+2 farm-7','產線保住了，田裡裂成地圖。','The production lines are safe. The fields crack like a map.'),
 O('推動再生水與修漏管','Push recycled water and leak repairs','pol+1 env+2 appr+2 fisc-2','無聊，但正確。十年後會有人感謝你。','Dull and correct. Someone will thank you in ten years.')]},
{id:'outage',c:'disaster',w:5,base:'ener-5',n:['大規模無預警停電','Island-wide blackout'],d:['變電所跳脫，電梯裡困了三百人，紅綠燈全滅。','A substation trips. Three hundred people are stuck in lifts and the traffic lights are dark.'],o:[
 O('到路口幫忙指揮交通','Direct traffic yourself','appr+4 fame+3 stress+7','影片標題：「這個人誰啊好會指揮」。','The clip is titled: “Who is this and why are they so good at it?”',F('org',38,'fame+3 appr-2 stress+8','你造成了另一個方向的塞車。','You cause a jam in the other direction.')),
 O('追問電網投資去哪了','Ask where the grid money went','fame+3 rul-1 pol+0.5','你把五年預算攤開，數字很難看。','You lay out five years of budgets. They look bad.'),
 O('提醒大家別吵藍綠，先修電網','Say fix the grid before fighting','int+1 appr+2 ener+1','兩邊的支持者都罵你，代表你可能說對了。','Both camps attack you, so you may be right.')]},
{id:'flu',c:'disaster',w:4,mo:[1,3,11],base:'welf-4 live-1',n:['流感與新冠夾擊，急診塞爆','Flu and Covid overwhelm emergency rooms'],d:['病人在走廊等了四十小時。護理師集體請辭的消息傳開。','Patients wait forty hours in corridors. Word spreads of nurses resigning together.'],o:[
 O('支持護病比入法','Back legal nurse-to-patient ratios','welf+3 labor+4 appr+2 fisc-2','護理師公會把你列入友善名單。','The nurses’ union puts you on its friendly list.'),
 O('宣導打疫苗','Promote vaccination','senior+3 appr+1 welf+1','你捲起袖子打了兩針，表情沒管理好。','You take two jabs on camera and fail to control your face.'),
 O('批評衛福部','Criticise the health ministry','fame+3 rul-1','官員說會檢討，跟去年一樣。','Officials promise a review, same as last year.')]},
{id:'landslide',c:'disaster',w:4,mo:[5,7,9],base:'env-2',n:['豪雨引發土石流','Torrential rain triggers a landslide'],d:['山區部落道路中斷，直升機只能載藥品進去。','Roads to mountain communities are gone. Only medicine is going in, by helicopter.'],o:[
 O('陪部落討論遷村意願','Discuss relocation with residents','int+1 appr+3 welf+1 stress+7','長老說：要不要走，應該由我們決定。你點頭，也寫進了報告。','An elder says the choice should be theirs. You nod, and put it in the report.'),
 O('要求搶通道路','Push to reopen the road','farm+3 fame+2','路通了，水蜜桃剛好趕上產季。','The road opens just in time for peach season.')]},
// ───── News & society
{id:'scam',c:'news',w:5,base:'live-2 senior-1',n:['詐騙集團騙光阿嬤養老金','Scammers empty a grandmother’s savings'],d:['她的故事上了新聞，留言區有兩千人說「我家也是」。','Her story runs on the news. Two thousand comments say “same in my family”.'],o:[
 O('辦防詐講座','Run anti-scam workshops','senior+5 appr+2 stress+5','講座結束後，有三個人問你的投資群組在哪裡。','Afterwards three people ask how to join your investment group.'),
 O('要求社群平台負責','Go after the platforms','fame+3 pol+0.5 youth+2','平台回覆：我們非常重視這個問題。','The platform replies that it takes this issue very seriously.'),
 O('你的臉也被拿去做假廣告','Report the fake ads using your face','fame+2 appr+1 stress+3','你澄清了三次，還是有人匯款。','You deny it three times. People still send money.')]},
{id:'drunk',c:'news',w:4,n:['酒駕釀死亡車禍','Fatal drunk-driving crash'],d:['一家三口在斑馬線上被撞。路口擺滿了花。','A family of three hit on a crossing. The junction is covered in flowers.'],o:[
 O('推動行人路權改革','Push for pedestrian safety','youth+4 senior+2 appr+2 biz-1','你量了十個路口的寬度，數據說話。','You measure ten junctions and let the numbers talk.'),
 O('主張重刑','Call for harsher sentences','fame+3 appr+1','掌聲很大，法界提醒：重點是抓得到。','Loud applause. Lawyers remind you that catching them is what works.')]},
{id:'egg',c:'news',w:4,base:'live-3',n:['缺蛋！超市限購一盒','Egg shortage! One box each'],d:['凌晨五點就有人排隊，早餐店的蛋餅漲了五元。','Queues form at 5 a.m. and the egg crêpe goes up NT$5.'],o:[
 O('走訪養雞場','Visit poultry farms','farm+4 live+1 fame+2','你終於知道母雞也會中暑。','You learn that hens get heatstroke too.'),
 O('拍「沒有蛋的蛋餅」影片','Film an “eggless egg crêpe”','fame+4 youth+3','創意滿分，味道零分。','Full marks for ideas, none for flavour.',F('cha',36,'fame+2 appr-3','被說不知民間疾苦。','You’re called out of touch.')),
 O('查大盤商有沒有囤貨','Check wholesalers for hoarding','int+1 senior+2 biz-2','你找到一間很冷的倉庫，和很多蛋。','You find a very cold warehouse and a great many eggs.')]},
{id:'house',c:'news',w:5,base:'hous-3 youth-1',n:['房價所得比再創新高','House prices hit another record'],d:['一位三十歲工程師算給你看：不吃不喝要二十年。','A thirty-year-old engineer does the maths for you: twenty years, without eating.'],o:[
 O('支持囤房重稅','Support a hoarding tax','youth+6 biz-5 fame+2','建商公會退回你的邀請函。','The developers’ association returns your invitation.'),
 O('支持增加供給','Support more building','biz+4 youth+1 pol+0.3','「供給」兩個字讓兩邊都覺得你在幫對方。','“Supply” makes both sides think you’re with the other.'),
 O('陪租屋族看房','Go flat-hunting with renters','youth+4 fame+3 stress+5','那間套房的廁所在陽台，陽台在別人家。','The bathroom is on the balcony. The balcony belongs to someone else.')]},
{id:'temple',c:'news',w:4,mo:[3,5],n:['媽祖遶境經過你家門口','The Mazu pilgrimage passes your door'],d:['鞭炮、神轎、免費的素粽。百萬人在走路，每個政治人物都想扶轎。','Firecrackers, palanquins, free rice dumplings. A million people walking, and every politician wants a hand on the sedan.'],o:[
 O('走完三天','Walk for three days','senior+6 farm+4 appr+2 stress+12 org+1','腳底起了四個水泡，換到六十位宮廟朋友。','Four blisters, sixty new temple friends.'),
 O('在路邊煮貢丸湯','Serve meatball soup by the road','senior+4 labor+3 appr+2 money-8','「少年仔有心喔」是今天最高的評價。','“This young one means it” is the day’s highest praise.'),
 O('提倡環保遶境','Promote a greener pilgrimage','youth+4 env+1 senior-3','立意良善，但時機值得討論。','Good idea, debatable timing.')]},
{id:'deepfake',c:'news',w:4,if:s=>s.p.fame>22,n:['你的深偽影片瘋傳','A deepfake of you goes viral'],d:['影片裡的你說了你從來沒說過的話，而且髮型比較好看。','In the video you say things you never said, with better hair.'],o:[
 O('一小時內開直播澄清','Go live within the hour','appr+2 fame+3 stress+7','你把原始檔放在旁邊逐格比對，觀眾信了。','You compare it frame by frame with the original. People believe you.',F('cha',40,'appr-4 fame+3 stress+10','直播當掉兩次，陰謀論更多了。','The stream crashes twice, and the theories multiply.')),
 O('報警並請查核組織協助','File a report and call fact-checkers','int+1 appr+1 stress+4','查核報告三天後出爐，正確而安靜。','The fact-check comes out three days later, correct and quiet.'),
 O('用幽默回應','Answer with a joke','youth+4 fame+4','「本人比較胖」登上熱門。','“The real one is fatter” trends.',F('cha',45,'appr-3','笑話太冷，有人以為你承認了。','The joke falls flat. Some take it as a confession.'))]},
{id:'landing',c:'news',w:3,n:['工程弊案登上頭版','Construction scandal on the front page'],d:['你辦公室也收過那家公司的中秋禮盒。','Your office also got a mooncake box from that company.'],o:[
 O('公開所有收禮紀錄','Publish your full gift log','int+3 appr+2 dirt-4 stress+4','裡面有兩盒月餅、一盆蘭花，和很多感謝狀。','It lists two mooncake boxes, an orchid and many certificates.'),
 O('要求徹查','Demand a full inquiry','fame+4 std+0.5','你站在第一排，希望沒有人提禮盒。','You stand in the front row and hope nobody mentions the box.'),
 O('把禮盒處理掉','Get rid of the box','dirt+5 int-2','助理問：那蘭花呢？','Your aide asks: and the orchid?')]},
{id:'school',c:'news',w:3,n:['校園午餐爆食安問題','Food scare in school lunches'],d:['家長群組一個晚上九百則訊息。','Nine hundred messages in the parents’ group overnight.'],o:[
 O('突擊檢查團膳廚房','Surprise kitchen inspection','csoc+2 youth+3 fame+3 stress+5','你戴著髮網的照片，意外獲得好評。','The photo of you in a hairnet is oddly popular.'),
 O('推食材登錄透明','Push ingredient tracing','pol+0.6 welf+1 appr+2','掃碼就能看到高麗菜的身世。','Scan a code, meet the cabbage.')]},
{id:'pet',c:'news',w:3,n:['你家的貓意外爆紅','Your cat becomes famous'],d:['牠在你直播時踩過鍵盤，流量是你政見的四十倍。','It walks across the keyboard mid-stream and gets forty times the views of your platform.'],o:[
 O('讓牠當政策發言人','Make it your policy spokescat','fame+5 youth+5','「喵：本席支持流浪動物絕育補助。」','“Meow: this office supports neutering subsidies.”'),
 O('保護牠的隱私','Protect its privacy','int+0.5 appr+2 stress-8','牠睡著了，完全不在意民調。','It’s asleep, and indifferent to polling.')]},
{id:'labor',c:'news',w:4,if:s=>!isP(s),n:['客運司機罷工','Bus drivers walk out'],d:['班表排到十三天連續出勤，司機說再開下去會出事。','Rosters run to thirteen straight days. The drivers say someone will get hurt.'],o:[
 O('站到罷工現場','Stand on the picket line','labor+7 biz-4 youth+2 fame+2','你拿著大聲公，喊到一半發現沒開。','You shout into the megaphone, then find it’s off.'),
 O('居中協調','Mediate','org+1 appr+3 labor+2 biz+1','談判到凌晨四點，兩邊都覺得自己吃虧，代表成功。','Talks end at 4 a.m. Both sides feel cheated, so it worked.',F('org',42,'appr-3 stress+8','兩邊一起把你請出會議室。','Both sides ask you to leave the room.')),
 O('請大家體諒通勤族','Speak for commuters','biz+3 labor-5 appr+1','通勤族謝謝你，司機記住你。','Commuters thank you. Drivers remember you.')]},
{id:'birth',c:'news',w:3,base:'welf-1',n:['新生兒數再創新低','Births fall to a new low'],d:['你去的三所國小，今年只剩兩所有開學典禮。','Of the three primary schools you visit, two still hold an opening ceremony.'],o:[
 O('主張工時與托育改革','Push shorter hours and childcare','youth+4 labor+3 biz-2 pol+0.4','「不是不想生，是不敢生」被抄了三千次。','“It’s not that we won’t, it’s that we daren’t” is reposted 3,000 times.'),
 O('主張加發津貼','Push bigger allowances','youth+2 senior+1 fisc-3','錢有用，但沒有你想的那麼有用。','Money helps, just less than you hoped.'),
 O('談移民政策','Talk about immigration','pol+0.8 biz+3 labor-2 int+0.5','少有人敢談的題目，討論品質意外不錯。','Few politicians touch it. The debate is surprisingly good.')]},
{id:'culture',c:'news',w:3,n:['台劇在國際影展拿下大獎','A Taiwanese drama wins abroad'],d:['製作人說拍攝時差點付不出便當錢。','The producer says they nearly couldn’t pay for lunchboxes on set.'],o:[
 O('推文化內容補助','Push funding for culture','youth+3 intl+1 fisc-1 appr+1','編劇們傳來一份很長、很好看的感謝信。','The writers send a long and beautifully plotted thank-you letter.'),
 O('蹭熱度合照','Get a selfie with the star','fame+3','你在照片最左邊，被裁掉了一半。','You’re on the far left, and half cropped out.')]},
{id:'recallwave',c:'news',w:3,if:s=>!s.office||s.p.appr>45,n:['罷免連署潮席捲全台','A wave of recall petitions'],d:['街頭巷尾都是連署攤位，兩邊隔著一條馬路對喊。','Petition stalls on every corner, two camps shouting across one road.'],o:[
 O('支持公民監督','Support the petitions','fame+3 youth+3 std-1','你簽了名，也被拍了照。','You sign, and you’re photographed signing.'),
 O('主張尊重任期','Defend full terms','senior+2 biz+1 std+1','「四年後再決定」也是一種立場。','“Decide in four years” is a position too.'),
 O('呼籲雙方冷靜','Ask both sides to calm down','appr+1 int+0.5','馬路中間的安全島，風有點大。','It’s windy on the traffic island.')]},
{id:'referendum',c:'news',w:3,mo:[7],n:['公投日：能源與體制之爭','Referendum day'],d:['八月的投票所很熱，票更熱。家人群組已經沉默三天。','Polling stations in August are hot. The family chat has been silent for three days.'],o:[
 O('辦一場正反都請的說明會','Host a forum with both sides','int+1 pol+0.6 appr+3','難得沒有人翻桌。','For once nobody flips a table.'),
 O('明確表態','Take a clear side','fame+3 std+1 appr-1','一半的人更喜歡你，另一半退追蹤。','Half like you more. The other half unfollow.')]},
// ───── Local
{id:'temple2',c:'local',w:4,if:s=>!isP(s),n:['宮廟主委請你站台','A temple chair wants you on stage'],d:['鄉親很多，但主委上個月因聚賭被約談。','Big crowd. The chair was questioned over gambling last month.'],o:[
 O('去，地方就是要跑','Go. That’s what local politics is','farm+3 senior+3 org+1 dirt+3','合照裡有七個人，其中兩個以後會上新聞。','Seven people in the photo. Two will be in the news later.'),
 O('婉拒，但送花籃','Decline, send flowers','senior+1 int+1 money-3','花籃擺在最後面。','Your flowers are placed at the very back.')]},
{id:'pave',c:'local',w:4,if:rep,n:['選區居民要求鋪路','Residents want a road resurfaced'],d:['那條路三年鋪了四次，柏油比蛋糕還多層。','It’s been resurfaced four times in three years. More layers than a cake.'],o:[
 O('爭取，馬上鋪','Get it done','appr+3 dirt+1 labor+1','路很平，管線單位下週又來挖。','Beautifully smooth. The gas company digs it up next week.'),
 O('改推管線整合一次挖','Coordinate the utilities to dig once','pol+0.8 int+1 appr+1','需要六個單位同意。你辦到了五個。','Six agencies must agree. You get five.')]},
{id:'parking',c:'local',w:3,if:s=>s.office&&s.office.k==='village',n:['里民為停車位吵架','A feud over a parking space'],d:['一個花盆、一張塑膠椅，兩家人不說話十年。','One flowerpot, one plastic chair, two families silent for ten years.'],o:[
 O('泡茶調解到半夜','Mediate over tea until midnight','appr+5 org+1 stress+6','最後發現那個車位是市政府的。','It turns out the space belongs to the city.'),
 O('請警察依法處理','Let the police handle it','int+1 appr-1','花盆被拖走了，椅子還在。','The flowerpot is towed. The chair remains.')]},
{id:'bribe',c:'local',w:4,if:s=>s.office,n:['建商送來一個茶葉禮盒','A developer sends a box of tea'],d:['茶葉盒特別重。打開來，不是茶葉。','It’s unusually heavy. It isn’t tea.'],o:[
 O('當場退回並通報政風','Return it and report it','int+4 appr+1 biz-1 dirt-3','政風處的人說，這是今年第一次有人主動通報。','The ethics office says you’re the first to report one this year.'),
 O('請助理「先放著」','Have an aide “put it aside”','money+160 dirt+22 int-7 biz+2','辦公室多了一個上鎖的櫃子。','There’s now a locked cabinet in the office.'),
 O('退回，但不張揚','Return it quietly','int+1','對方說：了解，以後多聯絡。','“Understood,” they say. “Let’s keep in touch.”')]},
{id:'budgetM',c:'local',w:8,if:isM,n:['議會杯葛總預算','The council blocks your budget'],d:['議長說只是「程序問題」，但他說的時候在笑。','The speaker says it’s merely procedural. He’s smiling.'],o:[
 O('讓步幾項配合款','Concede some pork','cfis-5 cap+8 org+0.5','預算過了，多了三座沒人要的涼亭。','It passes, with three pavilions nobody asked for.'),
 O('訴諸市民','Go to the public','appr+3 cap-4 fame+2','你把刪減項目印成傳單。議長不笑了。','You print the cuts on leaflets. The speaker stops smiling.',F('cha',45,'appr-3 cap-7','市民覺得兩邊都在演。','People think you’re both acting.')),
 O('逐一拜訪議員','Visit councillors one by one','cap+5 stress+10 org+1','四十五間服務處，四十五杯茶。','Forty-five offices, forty-five cups of tea.')]},
{id:'centralM',c:'local',w:6,if:isM,n:['中央補助款被砍','Central grants are cut'],d:['公文只有一頁，少了兩億。','A one-page letter, two hundred million short.'],o:[
 O('北上陳情','Take your case to Taipei','fame+3 cfis+4 stress+7','你帶著預算書站在行政院門口，傍晚拿回一半。','You stand outside the Executive Yuan with your budget. By evening half is back.',F('org',45,'fame+1 cfis-3 stress+9','主計總處說會再研究。','The budget office will look into it.')),
 O('自己找財源','Find your own revenue','cfis+4 biz-3 pol+0.5','停車費調漲了，抱怨也調漲了。','Parking fees go up. So do complaints.')]},
{id:'mrtM',c:'local',w:5,if:isM,n:['工地意外，捷運施工坍塌','A metro worksite collapses'],d:['深夜路面出現一個洞，幸好無人傷亡。','A hole opens in the road overnight. Mercifully nobody is hurt.'],o:[
 O('全面停工檢查','Halt everything and inspect','int+2 csaf+3 cfis-4 appr+1','工期延後三個月，但你睡得著。','Three months late, but you can sleep.'),
 O('回填後繼續趕工','Fill it in and carry on','cfis+2 csaf-5 appr-2 dirt+2','洞補好了，心裡的沒有。','The hole is filled. The worry isn’t.')]},
{id:'concert',c:'local',w:4,if:isM,n:['天團想來開演唱會','A supergroup wants your stadium'],d:['五萬張票秒殺，草皮協會和附近居民同時打電話來。','Fifty thousand tickets gone in seconds. The turf association and the neighbours both call.'],o:[
 O('全力支援，接駁加開','Go all in with shuttles','ceco+4 youth+5 ctra-2 fame+3','飯店住滿，滷肉飯賣到沒米。','Hotels fill up. The braised-pork-rice shop runs out of rice.'),
 O('限制音量與時間','Limit volume and hours','senior+3 youth-2 chou+1','安可曲在九點五十九分結束。','The encore ends at 9:59.')]},
// ───── Party
{id:'faction',c:'party',w:6,if:s=>big(s),n:['派系大老約你吃飯','A faction boss invites you to dinner'],d:['包廂門關起來，他說：「年輕人，想不想更上一層樓？」','The door slides shut. “Young friend,” he says, “do you want to go further?”'],o:[
 O('加入派系','Join the faction','std+9 org+1 int-2 dirt+2','你有了靠山，也有了要還的人情。','You have a patron, and a debt.'),
 O('吃飯可以，不選邊','Eat, but don’t pick a side','std+1 int+0.5 stress+3','他幫你夾了一塊魚，刺很多。','He serves you a piece of fish. It’s full of bones.'),
 O('公開批評派系文化','Criticise faction politics publicly','std-8 fame+5 youth+5 int+2','年輕黨員為你鼓掌，中常會沒有。','Young members applaud. The central committee doesn’t.')]},
{id:'chair',c:'party',w:4,if:s=>big(s),n:['黨主席選舉要你表態','The leadership race needs your answer'],d:['兩邊的團隊都打來了，而且都說知道對方打來了。','Both teams have called, and both know the other called.'],o:[
 O('押主流派','Back the favourite','std+6','你站在對的一邊，跟很多人一起。','You’re on the winning side, along with everybody else.',F('org',38,'std-5','爆冷門，你站錯邊了。','An upset. You backed the wrong one.')),
 O('支持改革派','Back the reformer','youth+4 fame+3','改革派小贏，你被請去擔任發言人。','The reformer squeaks in and makes you a spokesperson.',F('cha',46,'std-6 fame+2','改革派輸了，你的座位被移到柱子後面。','The reformer loses. Your seat is now behind a pillar.')),
 O('保持中立','Stay neutral','std-1 int+0.5','兩邊都說他們理解。沒有人理解。','Both say they understand. Neither does.')]},
{id:'spokes',c:'party',w:4,if:s=>big(s)&&!isX(s)&&s.p.att.cha>=38,once:1,n:['黨中央邀你當發言人','You’re asked to be party spokesperson'],d:['每天早上六點半收到輿情，晚上十一點還在回訊息。','Media summary at 6:30 a.m., still answering messages at 11 p.m.'],o:[
 O('接下來','Take it','fame+10 std+7 cha+2 stress+15','你的臉出現在每一台，包括你媽媽不看的那台。','You’re on every channel, including the one your mother won’t watch.'),
 O('婉謝，專心地方','Decline and stay local','appr+3 org+1','地方鄉親說你沒有忘本。','People back home say you haven’t forgotten them.')]},
{id:'defect',c:'party',w:4,if:s=>big(s)&&s.p.std<35&&s.p.fame>25,n:['另一個黨私下接觸你','Another party makes contact'],d:['「我們很欣賞你。」訊息開頭是這樣，結尾是一個地址。','“We admire your work.” The message starts there and ends with an address.'],o:[
 O('把訊息截圖給黨部','Send the screenshot to party HQ','std+8 int-1','黨部很感動，對方封鎖了你。','HQ is touched. The other side blocks you.'),
 O('去聽聽看','Hear them out','std-3 org+0.5 fame+1','咖啡很好喝，狗仔也在喝。','Good coffee. The paparazzi are having some too.')]},
{id:'ownsplit',c:'party',w:6,if:s=>s.p.party==='own'&&s.own.org>15,n:['黨內兩派在群組吵起來','Your party’s group chat explodes'],d:['起因是黨徽的字體。現在已經吵到路線問題。','It began with the logo font. It’s now about the party’s soul.'],o:[
 O('開黨員大會公開辯論','Hold an open convention','orgz+3 int+1 youth+2 stress+9','吵了六小時，字體沒變，大家變團結了。','Six hours of argument. The font stays and so does everyone.'),
 O('你說了算','Decide it yourself','orgz-4 stress+3 mine+0.5','安靜了，也走了八個人。','Quiet returns. Eight people leave.')]},
{id:'ownjoin',c:'party',w:6,if:s=>s.p.party==='own'&&s.p.fame>30,n:['現任議員想帶槍投靠','A sitting councillor wants to join you'],d:['票很多，爭議也很多。','Brings plenty of votes, and plenty of baggage.'],o:[
 O('歡迎加入','Welcome aboard','orgz+9 mine+1 int-2 dirt+4','記者會上他穿錯了黨的背心。','At the press conference he wears the wrong party’s vest.'),
 O('先過審查委員會','Vet them first','orgz+3 int+2','審查三週，他只等了兩週。你至少保住了招牌。','Vetting takes three weeks. He waits two. At least your name is intact.')]},
{id:'whitebl',c:'party',w:5,if:s=>s.run&&['mayor','pres'].includes(s.run.k),once:1,n:['有人提議整合參選人','Talks about a joint ticket'],d:['密室、飯店、直播，還有一張寫滿民調公式的白板。','A hotel room, a livestream and a whiteboard full of polling formulas.'],o:[
 O('公開談判，用民調決定','Negotiate openly, let polls decide','mom+12 appr+2 stress+10','對方退選並站上你的舞台，笑容有點僵。','They withdraw and join your stage with a stiff smile.',F('org',50,'mom-6 stress+12','談判在直播中破局，全國都看到了。','Talks collapse on the livestream. Everyone sees it.')),
 O('不談，選到底','No deal, fight it out','mom+4 int+1','支持者歡呼。數學沒有歡呼。','Supporters cheer. Arithmetic does not.')]},
// ───── Governing
{id:'budgetP',c:'gov',w:8,if:isP,n:['立法院大刪總預算','The legislature slashes your budget'],d:['一夜之間刪掉兩千億，連總統府的影印紙都被砍。','NT$200 billion gone overnight, including the photocopier paper.'],o:[
 O('提請釋憲','Go to the Constitutional Court','cap-6 int+1 std+3 fisc+2','大法官的回覆需要時間，影印紙也是。','The justices need time. So does the paper.'),
 O('邀朝野黨團喝咖啡','Invite caucus leaders for coffee','cap+5 fisc-2 appr+3','一半預算回來了，咖啡錢你自己付。','Half the money returns. You pay for the coffee.',F('org',48,'cap-5 appr-2','三個黨團只來了一個，而且遲到。','One caucus of three turns up, late.')),
 O('走上街頭訴諸人民','Take it to the streets','youth+4 appr+1 cap-3 senior-2','廣場很滿，議場更僵。','The square is full. The chamber is frozen.')]},
{id:'noconf',c:'gov',w:10,cd:9,if:s=>isP(s)&&s.p.appr<42&&oppMaj(s),n:['在野黨提出不信任案','The opposition moves a no-confidence vote'],d:['行政院長打來說他已經開始收東西了。你可以換人，也可以解散國會。','The premier calls to say they’ve started packing. You can replace them, or dissolve the legislature.'],o:[
 O('撤換閣揆，重組內閣','Replace the premier','cap+10 appr+3 stress+8','新團隊上任，蜜月期大約兩週。','A new team arrives. The honeymoon lasts about a fortnight.',{fn:'newprem'}),
 O('解散立法院，重新改選','Dissolve the legislature','stress+16','','',{fn:'dissolve'})]},
{id:'minister',c:'gov',w:7,if:isP,n:['部長失言上頭條','A minister’s gaffe leads the news'],d:['「年輕人少喝一杯珍奶就買得起房。」全國手搖店表示遺憾。','“Skip one bubble tea and you can buy a flat.” Every tea shop in the country expresses regret.'],o:[
 O('當天就撤換','Fire them the same day','appr+3 youth+3 std-3 cap-3','處理速度獲得肯定，黨內私下抱怨。','Praised for speed. The party grumbles privately.'),
 O('要求公開道歉','Make them apologise','appr-1 youth-2 std+1','道歉的重點是「如果讓人誤會」。','The apology centres on “if anyone misunderstood”.'),
 O('自己請全國喝珍奶（象徵性）','Hand out bubble tea yourself','fame+2 youth+2 money-20','排隊的人一邊喝，一邊問房價。','People in the queue sip and ask about house prices.',F('cha',48,'appr-4','被說沒抓到重點。','You’re told you’ve missed the point.'))]},
{id:'fiscal',c:'gov',w:12,cd:6,if:s=>isX(s)&&s.gov.f<28,n:['財政紅燈亮起','Finances flash red'],d:['財主單位的簡報只有一頁，標題是「怎麼辦」。','The finance briefing is one slide titled “What now?”'],o:[
 O('加稅','Raise taxes','fisc+10 cfis+10 biz-6 appr-5 labor-2','國庫好多了，你的信箱不好。','The treasury is better. Your inbox isn’t.'),
 O('砍支出','Cut spending','fisc+8 cfis+8 civil-5 welf-3 csoc-3 appr-3','每一刀都有名字和電話號碼。','Every cut has a name and a phone number.'),
 O('舉債撐過去','Borrow through it','fisc+3 cfis+3 int-1','先過今年。明年的你會恨現在的你。','You get through this year. Next year’s you won’t forgive this one.')]},
{id:'protest',c:'gov',w:7,if:s=>isP(s)&&s.p.appr<48,n:['十萬人上凱道','A hundred thousand on Ketagalan Boulevard'],d:['從辦公室窗戶看出去，標語寫得很好，幕僚建議不要引用。','The view from your office is all placards. They’re well written. Staff advise against quoting them.'],o:[
 O('走出去跟代表對話','Walk out and talk','appr+6 int+1 stress+12','你站在大太陽下聽了兩小時，有人遞水給你。','Two hours in the sun, listening. Someone hands you water.',F('cha',50,'appr-3 stress+15','講到一半麥克風被搶走。','Someone grabs the microphone halfway through.')),
 O('發聲明表示聽見了','Issue a statement','appr-2','聲明有四百字，沒有一句是人話。','Four hundred words, none of them human.'),
 O('撤回爭議政策','Withdraw the policy','cap-8 appr+3 std-2','人群散去，留下很乾淨的馬路。','The crowd goes home and leaves the road spotless.')]},
{id:'subm',c:'gov',w:4,if:isP,n:['國造潛艦測試結果出爐','Results from the home-built submarine'],d:['報告很厚，結論是「部分達標」。','A thick report. Its conclusion: “partially met”.'],o:[
 O('公開問題，延後交艦','Disclose the problems and delay','int+2 def+3 fisc-3 appr-1','軍事迷稱讚，政論節目不稱讚。','Defence buffs approve. Talk shows don’t.'),
 O('照計畫交艦','Deliver on schedule','def+4 appr+2 dirt+3 ten+1','典禮很成功，艦長的表情很複雜。','A fine ceremony. The captain’s expression is complicated.')]},
{id:'pardon',c:'gov',w:3,once:1,if:isP,n:['有人請求特赦前政治人物','A request to pardon a former politician'],d:['這題沒有正確答案，只有兩種新聞標題。','There’s no right answer, only two possible headlines.'],o:[
 O('依法不予特赦','Decline, by the book','int+2 appr+1 std-3','你引用了法條，也失去了一些朋友。','You cite the statute and lose some friends.'),
 O('以和解為名特赦','Pardon in the name of healing','std+6 appr-5 senior+2','社會沒有和解，但有很多社論。','No healing, but plenty of editorials.')]},
{id:'legbrawl',c:'gov',w:7,if:isLeg,n:['議場大打出手','A brawl on the chamber floor'],d:['主席台被佔領，有人帶了睡袋，有人帶了豬內臟的回憶。','The podium is occupied. Some brought sleeping bags, some brought memories of the pig guts.'],o:[
 O('衝上去搶麥克風','Charge the podium','fame+7 std+5 appr-3 stress+12','你上了國際新聞，姿勢不太好看。','You make the international news, in an unflattering pose.'),
 O('坐在位子上看法條','Stay seated and read the bill','int+2 pol+1 appr+2 std-3','全場唯一知道今天在審什麼的人。','You’re the only one who knows what’s being voted on.'),
 O('幫受傷的同事叫救護車','Call an ambulance for a colleague','appr+4 int+1 fame+2','不同黨的那位，後來請你吃飯。','They’re from the other party. They buy you dinner later.')]},
{id:'legvote',c:'gov',w:7,if:s=>isLeg(s)&&big(s),n:['黨團祭出甲級動員','A three-line whip'],d:['法案很有爭議，你昨晚讀完了，今天有點想請假。','The bill is contentious. You read it last night and would rather be ill today.'],o:[
 O('照黨團決議投票','Vote with the caucus','std+6 int-2 appr-1','總召拍拍你的肩膀，很用力。','The whip pats your shoulder, hard.'),
 O('跑票','Break ranks','std-10 int+4 fame+6 youth+3','紅綠燈亮起，你是唯一一盞不同顏色。','The board lights up. Yours is the only one in a different colour.'),
 O('去上洗手間','Go to the bathroom','std-2 appr-2','媒體做了一張你的如廁時間表。','The press publishes a timeline of your bathroom visits.')]},
{id:'legassist',c:'gov',w:5,if:s=>s.office&&['leg','list','council'].includes(s.office.k),n:['助理費的灰色地帶','The grey area of staff allowances'],d:['會計說「大家都這樣報」。這句話的刑期大約七年。','“Everyone files it this way,” says the bookkeeper. That sentence carries about seven years.'],o:[
 O('全部據實申報','File every dollar honestly','int+3 money-15 dirt-3','助理們真的領到了薪水，士氣大振。','Your aides receive their actual salaries. Morale soars.'),
 O('照慣例','Follow custom','money+50 dirt+16 int-4','帳做得很漂亮，漂亮到有點可疑。','The books are beautiful. Suspiciously beautiful.')]},
// ───── Personal
{id:'family',c:'life',w:5,if:s=>s.p.stress>45,n:['家人說很久沒一起吃飯','Your family misses dinner with you'],d:['孩子在作文裡寫：我的家長住在電視裡。','Your child’s school essay begins: “My parent lives in the television.”'],o:[
 O('推掉行程回家','Cancel everything and go home','stress-24 fame-1 appr+1','你煮了一鍋不太好吃的咖哩，全部吃完。','You cook a mediocre curry. Every plate is cleared.'),
 O('帶家人一起跑行程','Bring them on the trail','fame+3 senior+2 stress+4','孩子學會了握手和假笑。','Your child learns to shake hands and smile on cue.')]},
{id:'health',c:'life',w:4,if:s=>s.p.age>=45,n:['健檢報告有三個紅字','Three red numbers in your check-up'],d:['醫師問你平常吃什麼，你說：流水席。','The doctor asks what you eat. “Banquets,” you say.'],o:[
 O('開始規律運動','Start exercising','stress-14 appr+1','晨跑遇到選民，跑了三公里，聊了十公里。','You meet voters on your morning run: three kilometres of running, ten of talking.'),
 O('選完再說','After the election','stress+6','醫師說，每一位都這樣講。','The doctor says they all say that.')]},
{id:'oldpost',c:'life',w:4,if:s=>s.p.fame>18,once:1,n:['十年前的貼文被挖出來','A ten-year-old post resurfaces'],d:['那時候你覺得很好笑。','You thought it was funny at the time.'],o:[
 O('立刻道歉','Apologise at once','int+1 appr-1 stress+4','道歉只有兩句話，沒有「如果」。事情兩天就過了。','Two sentences, no “if”. It’s over in two days.'),
 O('說帳號被盜','Say you were hacked','int-4 appr-3 dirt+2','網友找出你隔天按讚自己那則貼文。','Someone finds that you liked the post yourself a day later.'),
 O('把它做成T恤義賣','Put it on a T-shirt for charity','youth+5 fame+4 money+12','賣了兩千件，你媽買了三件。','Two thousand sold. Your mother bought three.',F('cha',46,'appr-5','多數人覺得你沒有反省。','Most people think you haven’t learned anything.'))]},
{id:'mentor',c:'life',w:4,once:1,n:['一位退休老議員找你泡茶','A retired councillor offers you tea'],d:['他選了七次，輸過四次，家裡牆上只掛輸的那幾張海報。','Seven campaigns, four defeats. Only the losing posters hang on the wall.'],o:[
 O('請教地方經營','Ask about local organising','org+4 stress-4','「記住名字，記住他媽媽的名字。」','“Learn their name. Then learn their mother’s name.”'),
 O('請教議事攻防','Ask about procedure','pol+4 stress-4','他把議事規則背給你聽，連標點都對。','He recites the rules of procedure, punctuation included.'),
 O('問他後不後悔','Ask if he has regrets','int+3 stress-10','他看著海報想了很久，幫你又倒了一杯。','He looks at the posters for a long time and refills your cup.')]},
{id:'rivalmeet',c:'life',w:5,if:s=>s.p.fame>15,n:['在告別式遇到對手','You meet your rival at a funeral'],d:['{r}也來上香。全場安靜，大家都在看你們會不會握手。','{r} is here too. The room goes quiet to see whether you’ll shake hands.'],o:[
 O('主動握手','Offer your hand','appr+3 int+1 senior+1','家屬很感激。照片拍得很好。','The family is grateful. The photo is a good one.'),
 O('點頭就好','Just nod','','標題寫「王不見王」。','The headline: “Two kings avoid each other”.'),
 O('小聲約下次辯論','Whisper a debate challenge','fame+3 mom+3 senior-2','對方也小聲說好。','They whisper back: any time.')]},
{id:'offer',c:'life',w:5,once:1,if:s=>none(s)&&!s.run&&s.p.att.pol>=45&&s.turn>6,n:['市府邀你入閣當局長','You’re offered a city bureau'],d:['不用選舉，有預算，還有兩百位部屬。','No election, a real budget and two hundred staff.'],o:[
 O('接受歷練','Accept','pol+5 org+4 fame+6 money+70 stress+16','你學會了公文，公文也學會了你。','You learn paperwork, and paperwork learns you.'),
 O('保持自由身','Stay free','int+1 youth+1','你說還是想被選民選出來。','You say you’d rather be chosen by voters.')]},
// ───── Flavour, English-facing
{id:'foreign',c:'intl',w:3,if:s=>s.p.fame>28,n:['外媒專訪','An interview with foreign press'],d:['記者第一題就問台海，第二題也是。','The first question is about the strait. So is the second.'],o:[
 O('談台灣人的日常生活','Talk about everyday life here','intl+2 fame+3 appr+2','那篇報導的標題，第一次沒有出現「最危險」。','For once the headline doesn’t say “most dangerous”.',F('cha',42,'fame+2 appr-1','你說得很好，剪進去的是另外一句。','You speak well. They use the other sentence.')),
 O('談半導體','Talk about chips','biz+3 intl+1 fame+2','你把奈米講成毫米，差了一百萬倍。沒人發現。','You say millimetres instead of nanometres, off by a factor of a million. Nobody notices.')]},
{id:'heat',c:'disaster',w:4,mo:[7],base:'env-2 ener-2 labor-1',n:['連續三週高溫破38度','Three straight weeks above 38°C'],d:['工地、外送員、沒有冷氣的教室。用電量每天刷新紀錄。','Building sites, delivery riders, classrooms without cooling. Power demand sets a record daily.'],o:[
 O('推動高溫停工標準','Push heat-stoppage rules','labor+6 biz-3 pol+0.4','營造公會寄來一封很冷淡的信。','The builders’ association sends a very cool letter.'),
 O('種樹和涼適空間','Plant trees and open cool spaces','env+3 senior+3 appr+1','三年後才有樹蔭，但里民今天就坐在那裡。','Shade is three years off. People sit there today anyway.')]},
{id:'youthq',c:'news',w:3,n:['大學生佔領校長室','Students occupy the president’s office'],d:['學費、宿舍，還有一隻被校方趕走的狗。','Tuition, dormitories, and a dog the university evicted.'],o:[
 O('帶便當去聽他們說','Bring lunchboxes and listen','youth+6 civil-2 appr+1','狗回來了，學費還在談。','The dog is back. Tuition is under discussion.'),
 O('呼籲理性溝通','Call for calm dialogue','civil+3 senior+1 youth-3','校長謝謝你，學生用迷因謝謝你。','The university thanks you. The students thank you with memes.')]}
];
// Headlines with no decision attached: [zh, en, effects]
const NEWS=[
['便利商店推出香菜皮蛋霜淇淋，朝野立委罕見一致反對','Convenience store launches coriander-and-century-egg ice cream; all parties unite against it',''],
['台股重挫八百點，專家建議不要看','Stocks plunge 800 points; expert advises not looking','eco-1'],
['雞排漲破百元，網友：革命就是這樣開始的','Fried chicken cutlet passes NT$100. “This is how revolutions start”','live-1'],
['觀光署新標語上線，設計圈連夜開會','New tourism slogan launches; designers hold an emergency meeting',''],
['半導體大廠宣布擴廠，周邊房價先漲','Chipmaker announces new fab; house prices react first','eco+1 hous-1'],
['高鐵連假加開班次，仍有人站到左營','Extra trains for the long weekend; some still stand all the way to Zuoying',''],
['央行理監事會決議利率不變','Central bank holds rates','eco+0.5'],
['石虎出現在工業區預定地，環評重審','Leopard cat spotted on planned industrial site; review reopened','env+1'],
['離岸風場第三期併網','Third phase of offshore wind joins the grid','ener+1'],
['健保署提醒：請不要把急診當門診','Health insurer: please stop using A&E as a walk-in clinic','welf-1'],
['失業率降至新低，薪資中位數沒有跟上','Unemployment at a new low; median pay hasn’t noticed','eco+1 live-1'],
['立院會期延長，附近便當店業績成長三成','Legislative session extended; nearby lunchbox shops up 30%',''],
['中央山脈降下初雪，合歡山塞車八公里','First snow on the central range; eight-kilometre queue at Hehuanshan',''],
['口蹄疫非疫區資格維持，豬肉出口增加','Disease-free status kept; pork exports rise','farm+0.5'],
['行人事故下降，標線型人行道仍被停滿','Pedestrian accidents fall; painted pavements still full of parked scooters','live+0.5'],
['無人機國家隊拿下海外訂單','Home-grown drone makers win overseas order','def+1 eco+0.5'],
['共機擾台架次減少，專家解讀有七種','Fewer PLA sorties; experts offer seven explanations','ten-2'],
['海底電纜再度受損，離島網路變慢','Undersea cable damaged again; outlying islands slow down','ten+2 def-1'],
['友邦元首訪台，國宴端出割包','Visiting head of state served gua bao at the banquet','intl+1'],
['教育部研議延後上學時間，學生一致按讚','Later school start under study; students unanimously approve',''],
['長照專線等候時間破一小時','Care hotline wait passes one hour','welf-1'],
['社宅抽籤中籤率3%，比樂透好一點','Social housing lottery: 3% odds, slightly better than the real one','hous-0.5'],
['梅雨不來，水情燈號轉黃','Plum rains fail to show; water alert turns yellow','env-1'],
['國旅補助開跑，網站三分鐘當機','Travel vouchers open; website lasts three minutes','eco+0.5'],
['調查：六成民眾已經封鎖政治話題的親戚','Survey: 60% have muted a relative over politics',''],
['夜市老闆拒收百元以下鈔票以外的所有支付方式','Night-market stall owner refuses every form of payment except cash',''],
['黃色小鴨又來了，港口停車位又沒了','The giant rubber duck is back; the parking isn’t',''],
['電價審議會決議民生用電不調整','Panel freezes household electricity rates','live+1 ener-1 fisc-0.5'],
['台灣護照免簽國再加一','One more visa-free destination for the Taiwan passport','intl+0.5'],
['里長伯抓到偷倒垃圾的人，是隔壁里長','Village chief catches illegal dumper: the village chief next door','']];

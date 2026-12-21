// 行程資料：要修改內容只需要改這個檔案
// 地圖：map 欄位可放 Google Maps 短網址，或直接寫地名（會自動變成搜尋連結）

const TRIP = {
  title: "10周年四國旅",
  subtitle: "2026.12.16 – 12.23・關西・四國・廣島 8 天 7 夜",
  start: "2026-12-16",
  end: "2026-12-23",
};

const DAYS = [
  {
    date: "2026-12-16", dow: "三", city: "關西機場", title: "臨空城會合",
    hotel: "R Hotel Kansai Airport",
    items: [
      {
        t: "上午", title: "Paul 抵達臨空城",
        notes: [
          "12/15 深夜搭夜巴 OWL LINER 722 便（預約號 1021203367，3 列獨立座椅），終點りんくうタウン。",
          "幫Grace帶：餐具組、跑步灰色外套、鞋子組、可託運袋子。",
        ],
      },
      {
        t: "白天", title: "空檔：逛臨空城 Outlet", tag: "推薦",
        notes: ["Outlet 美食街或泉佐野車站周邊吃飯。"],
        map: "りんくうプレミアム・アウトレット",
      },
      {
        t: "傍晚", title: "Grace抵達關西機場 → JR 綠色窗口", important: true,
        notes: [
          "兌換瀨戶內地區鐵路周遊券（指定 12/17 啟用，12/17～12/23 共 7 天；需護照正本）。",
          "幫 Paul 買對應班次車票，請站務員劃相鄰座位。",
          "順便劃好 12/18 新幹線＋Marine Liner 指定席。",
        ],
        links: [["🎫 窗口用頁面", "window.html"]],
      },
      {
        t: "晚上", title: "入住 R Hotel Kansai Airport",
        map: "https://maps.app.goo.gl/z75dUzXLQ3bfXWGE9",
      },
    ],
  },
  {
    date: "2026-12-17", dow: "四", city: "神戶", title: "神戶牛排・異人館・元町・夜景",
    hotel: "KOKO HOTEL 神戸三宮",
    items: [
      {
        t: "07:56–09:37", title: "Grace：關西機場 ➔ 神戶", train: true,
        notes: [
          "Grace 路線：JR 關西機場站 ➔（JR 關空特急 HARUKA）➔ JR 大阪站 ➔（JR 神戶線 新快速）➔ JR 三ノ宮站，全程周遊券可搭（第 1 天）。",
          "① 07:56 JR 關西機場站 4 番線，搭「關空特急 HARUKA 6 號」（はるか6号，往京都），坐劃好的指定席。",
          "② 09:00 抵 JR 大阪站 24 番線：這是大阪站西側的「うめきた」地下月台。在大阪下車，不要坐到新大阪。",
          "③ 轉乘：跟著「JR線 のりかえ」指標，從地下月台走到地面的 4 番線（JR 神戶線，往三ノ宮・姬路方向），約 8～10 分鐘。",
          "④ 09:15 JR 大阪站 4 番線，搭「JR 神戶線 新快速」（往姬路）➔ 09:37 抵 JR 三ノ宮站。這段周遊券就能搭，不用另外買票，也不用劃位，坐自由座即可。",
          "備案：HARUKA 8 號，關西機場 4 番線 08:41 ➔ 大阪 24 番線 09:32，一樣轉 4 番線新快速。更早：HARUKA 4 號 07:27 ➔ 大阪 08:25。",
        ],
      },
      {
        t: "07:50–10:00", title: "Paul：飯店 ➔ Bay Shuttle 高速船 ➔ 三宮", train: true,
        notes: [
          "Paul 路線：南海泉佐野站 ➔（南海空港急行）➔ 關西機場 ➔（Bay Shuttle 高速船）➔ 神戶機場 ➔（Port Liner）➔ 三宮。不能用周遊券。",
          "① 07:50 退房出發：R Hotel Kansai Airport 就在南海「泉佐野」站旁，走路約 2 分鐘。",
          "② 08:06 南海泉佐野站 2 番線，搭「南海空港線 空港急行」（往關西空港）➔ 08:15 抵關西空港站，520 円（可刷 IC 卡）。早一班：07:47 空港急行。",
          "③ 買票：出站走連絡橋進第 1 航廈，下到 1 樓，Bay Shuttle 售票櫃台在「A 出入口」旁（6:00～0:15，可刷卡）。",
          "買「ポートライナーセット券」大人 1,880 円：船＋Port Liner（神戶機場 ➔ 三宮）一起，跟單買船票同價，等於 Port Liner 免費。日文：「ポートライナーセット券を1枚お願いします。」",
          "如果 Paul 25 歲以下：可問「U25 応援割」，出示有照片的身分證件，船票單程 1,000 円（不能跟セット券併用，Port Liner 另付 340 円，合計 1,340 円）。官網寫的販售期間不一定是最新的，以櫃台為準。",
          "④ 08:50 第 1 航廈 1 樓「12 番」公車站，搭往碼頭的免費連絡巴士（已含在船票內；碼頭只能搭這台巴士進去，不能走路或搭計程車）。",
          "⚠️ 關西機場碼頭在施工，到 2027 年 1 月底巴士站暫時移位，下車後要自己提行李走 2～3 分鐘到船。",
          "⑤ 09:00 開船 ➔ 09:31 抵神戶機場「海上アクセスターミナル」（約 31 分鐘）。",
          "⑥ 走 5～6 分鐘（或搭免費連絡巴士）到 Port Liner「神戸空港」站，搭往三宮 ➔ 約 18 分鐘到終點「三宮」站，約 10:00 到。セット券直接用；沒買セット券就買 340 円車票。",
          "備案：下一班連絡巴士 09:50 ➔ 船 10:00 ➔ 神戶機場 10:31。",
          "行李：三邊和 2 公尺、30 公斤以內可以帶上船。船沒有站位，可以先上官網預約（預約者優先）。",
        ],
        map: "南海泉佐野駅",
        links: [
          ["Bay Shuttle 官網", "https://www.kobe-access.jp/"],
          ["時刻表 PDF", "https://www.kobe-access.jp/pdf/time2023.pdf"],
          ["票價", "https://www.kobe-access.jp/ticket"],
          ["網路預約", "https://www.kobe-access.jp/reserve"],
        ],
      },
      {
        t: "09:45–11:15", title: "寄放行李＆生田神社",
        notes: ["先到 KOKO HOTEL 神戸三宮寄放行李，再步行參拜生田神社。"],
        map: "https://maps.app.goo.gl/yeDeSK37ngB5GGBt5",
        links: [["生田神社地圖", "https://www.google.com/maps/place/Ikuta+Shrine/@34.6947159,135.1839875,16z"]],
      },
      {
        t: "11:30–13:00", title: "午餐：神戶牛排 TANRYU（已訂位）", important: true,
        notes: [
          "Kobe Beef TANRYU 三宮店（生田新道ビル 1 樓，阪急神戸三宮站西口步行 1 分）。",
          "11:30 訂位，建議提前 10～15 分鐘抵達。午餐沒有服務費（17:00 後加 5%）。",
          "想點的（每人，含稅）：",
          "① 最便宜：神戶牛赤身牛排 110g ¥4,235，午餐免費附 Set A（沙拉＋湯＋白飯）。",
          "② 套餐：Kobe Beef Standard Course 7 道 ¥5,280（神戶牛壽司 1 貫、兵庫蔬菜沙拉、鐵板赤身牛排 100g、季節烤蔬菜、有機白飯、神戶牛湯、雪酪）。",
          "升級：Tasting Course ¥7,480（赤身 50g＋稀少部位 50g 兩種吃比較）。",
          "點餐日文：「スタンダードコース（5,280円）を2つお願いします。」",
          "可刷卡、交通 IC 卡、PayPay。",
        ],
        map: "https://maps.app.goo.gl/Y27X8j9KCxn6gnJX9",
        links: [["官網菜單", "https://www.koubegyuu.com/zh-tw/restaurants/tanryu-sannomiya/"]],
      },
      {
        t: "13:15–15:30", title: "北野異人館街",
        notes: [
          "從三宮往北走上坡約 15 分鐘。",
          "異人館 3 館套票 1,540 日圓/人。",
          "備註：竹中大工道具館（新神戶站附近）這次先不去，太遠；時間有多再考慮，傍晚前就關門。",
        ],
        links: [["異人館官網", "https://kobe-ijinkan.net/md/"], ["竹中大工道具館（備註）", "https://maps.app.goo.gl/tTN2L6LZEzaFifnG9"]],
      },
      {
        t: "15:45–17:45", title: "元町商店街＆南京町",
        notes: [
          "交通：從北野走下坡到三宮，再搭 JR 一站到元町站（Grace 周遊券可搭），或從三宮步行約 10～15 分鐘。",
          "元町商店街：從 JR 元町站往西延伸約 1.2 公里的有頂棚老商店街，下雨也好逛，有老舖、咖啡店、雜貨和甜點。",
          "南京町（神戶中華街）：就在元町商店街南側，長安門一帶，邊走邊吃小籠包、豚饅頭等點心。",
          "下午茶：觀音屋起司蛋糕或神戶布丁。",
        ],
        links: [
          ["元町商店街", "https://www.feel-kobe.jp/tw/attractions/detail_1049.html"],
          ["元町散步路線", "https://maps.app.goo.gl/KRKkyQu2yLdLWg5D8"],
          ["南京町地圖", "https://www.google.com/maps/search/?api=1&query=南京町+神戸"],
        ],
      },
      {
        t: "18:00–21:00", title: "纜車夜景（二選一）＆晚餐", tag: "未定",
        notes: [
          "選項 A：六甲山夜景，視野開闊、設施較多。",
          "選項 B：摩耶山掬星台，離市區近，要注意冬季纜車末班時間。",
          "晚餐：三宮站周邊吃味噌醬煎餃、拉麵或居酒屋。",
        ],
        links: [
          ["A 六甲山", "https://maps.app.goo.gl/yS82bk5fju4vWCqy8"],
          ["B 摩耶山", "https://maps.app.goo.gl/PoDgqgqFPcMvvbV39"],
        ],
      },
    ],
  },
  {
    date: "2026-12-18", dow: "五", city: "高松", title: "前往四國・高松市區",
    hotel: "スーパーホテル高松・田町",
    items: [
      {
        t: "07:35–09:58", title: "新神戶 ➔ 岡山 ➔ 高松", train: true, important: true,
        notes: [
          "選擇 A：みずほ 603 號（新神戶 1 番線 07:35–岡山 08:08）➔ マリンライナー 11 號（岡山 8 番線 08:24–高松 09:18）。",
          "選擇 B：ひかり 731 號（07:47–08:23）➔ マリンライナー 13 號（08:40–09:39）。",
          "再晚一班：みずほ 605 號（08:02–08:34）／さくら 745 號（08:13–08:48）➔ マリンライナー 15 號（09:05–09:58）。",
          "以上班次已用 2026/12/18 日期查證（Yahoo!乗換案内、JR おでかけネット）。",
          "抵達後先到スーパーホテル高松・田町寄放行李。",
        ],
        links: [
          ["路線地圖", "https://maps.app.goo.gl/7RE7HEsEjWkvY5DK7"],
          ["e5489 訂票", "https://e5489.jr-odekake.net/e5489/cspc/CBTrainSimpleEntryPC"],
        ],
      },
      {
        t: "10:00–", title: "高松市區遊",
        notes: [
          "栗林公園、屋島（琴電屋島站搭接駁巴士上山）、高松城跡玉藻公園、高松中央商店街。",
        ],
        links: [
          ["栗林公園", "https://maps.app.goo.gl/uSkf5yUmVviB6a6P7"],
          ["琴電屋島站", "https://maps.app.goo.gl/D41414rpMLMDj3SS6"],
          ["屋島影片", "https://www.youtube.com/watch?v=dwN1G8Y0yME"],
          ["玉藻公園", "https://maps.app.goo.gl/XY962cM6ytCJT9U66"],
          ["中央商店街", "https://maps.app.goo.gl/fdSTLe8iUEbbFa8Q9"],
        ],
      },
      {
        t: "午餐", title: "讚岐烏龍麵",
        notes: [
          "味庄：高松站步行 2 分，老店，自己從水龍頭加鰹魚醬汁。",
          "めりけんや 高松駅前店：步行 3 分，湯汁稍濃、麵條柔韌。",
          "川福本店：片原町站步行 3 分（商店街附近），麵條較粗、很有嚼勁。",
          "手打ちうどん 鶴丸：瓦町站步行 5 分，咖哩烏龍麵有名。",
          "ざいごうどん本家 わら家：在屋島，大盆裝烏龍麵，可以和屋島行程排在一起。",
        ],
        links: [
          ["味庄", "https://maps.app.goo.gl/UhuDqniKo25QDWgHA"],
          ["めりけんや", "https://maps.app.goo.gl/i4rKMFGs2pcGvMzo9"],
          ["川福本店", "https://maps.app.goo.gl/pukgCors52j9FmH46"],
          ["鶴丸", "https://maps.app.goo.gl/4yAg1sRLMcQRxBG59"],
          ["わら家", "https://www.google.com/maps/search/?api=1&query=ざいごうどん本家+わら家"],
          ["わら家介紹", "https://matcha-jp.com/tw/1754"],
        ],
      },
      {
        t: "17:00", title: "Sunport 高松 聖誕市集點燈", tag: "推薦",
        notes: ["KAGAWA Christmas Market 2026，17:00 點燈（12/19 晚上也可以去）。"],
        map: "サンポート高松",
      },
      {
        t: "晚上", title: "晚餐：居酒屋",
        notes: ["已收藏的居酒屋，或瓦町／丸龜町一帶。"],
        map: "https://maps.app.goo.gl/Y52oNVJeKqDp3T5s8",
      },
    ],
  },
  {
    date: "2026-12-19", dow: "六", city: "直島", title: "直島藝術之島",
    hotel: "KOKO HOTEL 高松",
    items: [
      {
        t: "早上", title: "⚠️ 退房換住宿", important: true,
        notes: ["從スーパーホテル退房，把行李移到 KOKO HOTEL 高松寄放（就在高松站／高松港附近）。"],
        map: "https://maps.app.goo.gl/8dB9Ys3SoYpfB7XN8",
      },
      {
        t: "上午", title: "高松港 ➔ 直島 宮浦港", train: true,
        notes: [
          "去程：渡輪 08:12→09:02（680 日圓）、10:14→11:04；高速船 07:20→07:50、09:20→09:50（1,590 日圓）。",
          "回程：渡輪 14:20→15:20、17:00→18:00；高速船 19:45→20:15。",
          "⚠️ 周遊券不含直島渡輪，兩人都自費。出發前 1～2 天再看官網公告。",
        ],
        links: [
          ["高松⇄直島 航路／時刻", "https://shikokukisen.com/takamatsu-miyanoura/"],
          ["直島交通（中文）", "https://naoshima.net/zh_tw/access/access_from/"],
        ],
      },
      {
        t: "白天", title: "直島參觀美術館", important: true,
        notes: [
          "地中美術館要先線上預約買票，現場買比較貴（也可能額滿）。",
          "島內交通：町營巴士＋美術館區的免費接駁巴士（時刻表在 Notion 的 PDF）。",
          "午餐在島上解決。冬季天黑早，注意回程船班。",
        ],
        links: [
          ["地中美術館", "https://benesse-artsite.jp/art/chichu.html"],
          ["島內交通", "https://naoshima.net/zh_tw/access/access_from/#tyoei"],
        ],
      },
      {
        t: "傍晚", title: "直島 ➔ 高松港", train: true,
        notes: ["回到高松後先到 KOKO HOTEL 高松辦入住。"],
      },
      {
        t: "晚上", title: "聖誕市集＆骨付鳥",
        notes: [
          "① KAGAWA Christmas Market：Sunport 高松多目的廣場（港口旁，下船就到），15:00–21:00，17:00 點燈，免費入場。12 公尺聖誕樹、熱紅酒、溜冰場；16:00–20:00 每整點聖誕老人見面會（15:00 起發整理券）。",
          "② 丸龜町 Green 聖誕市集：高松中央商店街內，德式木屋、熱紅酒、香腸。",
          "晚餐：旁邊就是骨付鳥「一鶴」高松店。",
          "③ 加碼：彩虹大道燈光祭（約 15 萬顆 LED），18:00 點燈，搭琴電到伏石站或太田站。",
          "動線：港口聖誕市集 ➔ 散步到丸龜町 ➔ 一鶴晚餐，不走回頭路。",
        ],
        links: [
          ["Sunport 高松", "https://www.google.com/maps/search/?api=1&query=サンポート高松"],
          ["丸龜町 Green", "https://www.google.com/maps/search/?api=1&query=丸亀町グリーン"],
          ["一鶴 高松", "https://www.google.com/maps/search/?api=1&query=骨付鳥+一鶴+高松店"],
          ["彩虹大道", "https://www.google.com/maps/search/?api=1&query=高松市レインボーロード"],
        ],
      },
    ],
  },
  {
    date: "2026-12-20", dow: "日", city: "松山", title: "松山城・道後溫泉",
    hotel: "コンフォートホテル松山（第 1 晚）",
    items: [
      {
        t: "08:45–11:15", title: "JR 高松 ➔ JR 松山", train: true, important: true,
        notes: [
          "特急いしづち 3 號（高松 8 番線），直達免轉車。備案：5 號 09:42→12:10、7 號 10:47→13:16。",
          "自由席最便宜，也可以先劃指定席。",
          "到站後先去コンフォートホテル松山寄放行李。",
        ],
        map: "https://maps.app.goo.gl/AYh67sf5SAbHWxL98",
      },
      {
        t: "12:00", title: "午餐：宇和島鯛魚飯",
        notes: ["大街道附近：かどや 大街道店／五志喜。"],
        links: [
          ["かどや", "https://www.google.com/maps/search/?api=1&query=かどや+大街道店"],
          ["五志喜", "https://www.google.com/maps/search/?api=1&query=五志喜+松山"],
        ],
      },
      {
        t: "下午", title: "松山城＆大街道",
        notes: ["登松山城、逛大街道商店街。週日美術館和博物館多數有開。"],
        map: "松山城",
        links: [["松山・道後介紹影片", "https://www.youtube.com/watch?v=v3I-jQ3ZfjE"]],
      },
      {
        t: "傍晚–晚上", title: "道後溫泉",
        notes: ["道後溫泉本館＋飛鳥乃湯泉泡湯，吃少爺糰子、喝蜜柑汁，順便吃晚餐。"],
        links: [
          ["道後溫泉本館", "https://maps.app.goo.gl/93upnTdL7E8t2XZd6"],
          ["飛鳥乃湯泉", "https://www.google.com/maps/search/?api=1&query=道後温泉別館+飛鳥乃湯泉"],
        ],
      },
    ],
  },
  {
    date: "2026-12-21", dow: "一", city: "大洲", title: "大洲一日遊（＋下灘站）",
    hotel: "コンフォートホテル松山（第 2 晚）",
    items: [
      {
        t: "09:00", title: "JR 松山 ➔ 伊予大洲", train: true,
        notes: [
          "特急宇和海 7 號：松山 09:07 → 伊予大洲 09:42（備案：5 號 08:11、9 號 10:30）。",
          "回程：宇和海每小時 1 班（14:34、15:34、16:34、17:34、18:34 發）。",
          "想去下灘：回程搭海線普通車 伊予大洲 16:21 → 下灘 17:07（停約 1 分）→ 松山 18:02，接近日落。",
          "⚠️ 松山 08:45 那班普通車走山線，不經下灘。",
        ],
      },
      {
        t: "白天", title: "大洲老街",
        notes: [
          "大洲老街、臥龍山莊、大洲城。",
          "午餐：油屋 栗子豬肉蓋飯。",
        ],
        links: [
          ["大洲觀光指南", "https://jp.visitozu.com/archives/5240?wovn=zh-CHT"],
          ["臥龍山莊", "https://www.google.com/maps/search/?api=1&query=臥龍山荘"],
          ["大洲城", "https://www.google.com/maps/search/?api=1&query=大洲城"],
          ["下灘站", "https://www.google.com/maps/search/?api=1&query=下灘駅"],
        ],
      },
      {
        t: "備選", title: "改去溫泉一日遊", tag: "未定",
        notes: [
          "鈍川溫泉：經今治轉路線巴士，順遊今治城、吃燒豚玉子飯。",
          "奧道後溫泉：市郊搭巴士比較近。",
        ],
      },
      {
        t: "晚上", title: "回松山吃晚餐",
        notes: ["鍋燒烏龍麵或瀨戶內海鮮。"],
      },
    ],
  },
  {
    date: "2026-12-22", dow: "二", city: "宮島・廣島", title: "坐船去宮島・廣島市區",
    hotel: "グランドプリンスホテル広島",
    items: [
      {
        t: "07:35 ➔ 08:09", title: "飯店 ➔ 松山觀光港（伊予鐵高濱線＋連絡巴士）", train: true, important: true,
        notes: [
          "目標：08:35 前到觀光港（開船前 30 分鐘），Grace 要用周遊券換船票。12/22 是週二，看「平日」時刻表。",
          "06:30–07:10 飯店吃早餐 ➔ 07:10–07:30 回房收行李、退房。",
          "① 07:35 從 Comfort Hotel 松山出發，走到伊予鐵「松山市站」約 4 分鐘（約 250 公尺）。",
          "② 07:45 松山市站 搭「伊予鐵 高濱線」往「高浜（たかはま）」➔ 08:06 抵高浜站（終點站，不怕坐過頭），約 21 分鐘，520 円。周遊券不能用；可刷 ICOCA 等交通 IC 卡。",
          "③ 08:07 高浜站前 搭「觀光港連絡巴士」➔ 08:09 抵松山觀光港，270 円。巴士配合電車班次，出站就在站前。",
          "　或走路：高浜站 ➔ 觀光港約 10 分鐘（約 700～800 公尺），08:17 到，免費。",
          "備案（晚一班）：07:48 出門 ➔ 07:58 松山市站 ➔ 08:20 高浜 ➔ 08:21 連絡巴士 ➔ 08:23 觀光港（走路約 08:31）。",
          "更早一班：07:35 松山市站 ➔ 07:56 高浜 ➔ 07:57 連絡巴士 ➔ 07:59 觀光港。",
          "⚠️ 08:11 那班電車到港 08:36，就超過開船前 30 分鐘，不要搭。",
          "08:10–08:35 到港後先買票／換票（Grace 周遊券換票、Paul 買クルーズパス只收現金），09:05 開船，10:35 到廣島港。",
        ],
        map: "伊予鉄 松山市駅",
        links: [["高濱線＋觀光港連絡巴士時刻表（PDF）", "https://www.iyotetsu.co.jp/railbus/timetable/time/kankoukou.pdf"]],
      },
      {
        t: "09:05 ➔ 10:35", title: "松山觀光港 ➔ 廣島港（高速船リニアジェット）", train: true, important: true,
        notes: [
          "瀨戶內海汽船・石崎汽船聯營，這班中途停吳港（10:10），10:35 到廣島港。",
          "Grace：可以搭！瀨戶內海汽船英文官網 Linear Jet、渡輪頁面都寫「The Setouchi Area Pass is available.（Unlimited pass）」。到窗口出示實體周遊券換乘船券，開船前 30 分鐘（08:35）到。",
          "日文：「このパスでリニアジェットに乗りたいです。」",
          "Paul：買「宮島・松山クルーズパス」¥10,000（只收現金），一張包含這班船＋廣島港→宮島高速船，比分開買（¥9,000＋¥2,500）省 ¥1,500。購買日起 3 天有效，各段限搭一次；松山～廣島只能搭 Linear Jet，不能搭渡輪。",
          "日文：「宮島・松山クルーズパスを1枚お願いします。」",
          "如果沒趕上：下一班 Linear Jet 10:50 ➔ 12:10。",
        ],
        links: [
          ["Linear Jet 時刻", "https://setonaikaikisen.co.jp/kouro/jet/"],
          ["官網：周遊券可搭（英文）", "https://setonaikaikisen.co.jp/language/en/jet/"],
          ["クルーズパス說明", "https://setonaikaikisen.co.jp/archives/news/394"],
        ],
      },
      {
        t: "11:25 ➔ 11:54", title: "廣島港 ➔ 宮島（瀨戶內海汽船 高速船）", train: true, important: true,
        notes: [
          "10:35 到廣島港後，在港口等約 50 分鐘（10:25 那班趕不上；12:25 那班 12 月不開）。",
          "「広島－宮島航路 高速船」，途中 11:30 停飯店碼頭「プリンスホテル前」。",
          "⚠️ 這條船不能用周遊券。",
          "Grace：買「來回票」¥4,900（含宮島訪問稅，2 天內有效），回程可以直接坐到飯店碼頭。廣島港窗口只收現金，也有自動售票機。",
          "Paul：用クルーズパス坐這一段。",
          "再下一班：14:25 ➔ 14:57（就太晚了）。",
          "背包可以直接帶上船（每人 2 件免費）。",
        ],
        links: [["廣島港⇄宮島 高速船時刻", "https://setonaikaikisen.co.jp/kouro/highspeedship/"]],
      },
      {
        t: "12:00–13:45", title: "宮島觀光",
        notes: [
          "先去嚴島神社：12/22 滿潮約 08:19、乾潮 14:21，中午已在退潮，越晚潮越低，可以走近大鳥居。只有不到 2 小時，想多待可改搭 15:00 的回程船。",
          "嚴島神社 12 月 6:30–17:00，成人 ¥300。",
          "路線：棧橋 ➔ 表參道商店街 ➔ 嚴島神社 ➔ 大願寺／豐國神社（千疊閣）➔ 町家通回棧橋。",
          "午餐：烤牡蠣或星鰻飯（あなごめし）。",
        ],
        links: [
          ["嚴島神社", "https://www.google.com/maps/search/?api=1&query=厳島神社"],
          ["宮島棧橋", "https://www.google.com/maps/search/?api=1&query=宮島桟橋"],
        ],
      },
      {
        t: "13:55 ➔ 14:31", title: "宮島 ➔ 飯店碼頭「プリンスホテル前」", train: true, important: true,
        notes: [
          "Grace 用來回票的回程；Paul 在宮島港窗口買單程 ¥2,500（另付宮島訪問稅 ¥100）。",
          "下船就是飯店，check-in 或先寄放背包（提早入住請先打給飯店 082-256-1111）。",
          "下一班：15:00 ➔ 15:31。",
        ],
        map: "https://maps.app.goo.gl/kGZt9MnXpw2WEuQm9",
      },
      {
        t: "15:02 ➔ 15:32", title: "飯店 ➔ 紙屋町（廣島巴士 21 號）", train: true,
        notes: [
          "飯店門口搭，¥240（周遊券不能用），到紙屋町就在原爆圓頂旁。",
          "也可以搭飯店免費接駁車到廣島站（14:40、16:00 發，約 30 分），但離和平公園約 2 km，要再轉路面電車。",
        ],
      },
      {
        t: "15:30–", title: "廣島市區",
        notes: [
          "原爆圓頂、和平紀念公園、和平紀念資料館（12 月 7:30–18:00，¥200；16:30 以後入館要上網預約）。",
          "17:04 日落。",
          "晚餐：烤牡蠣、廣島燒、廣島沾麵。",
          "伴手禮（楓葉饅頭、檸檬蛋糕）今晚先買齊。",
        ],
        links: [
          ["原爆圓頂館", "https://www.google.com/maps/search/?api=1&query=原爆ドーム"],
          ["和平紀念資料館", "https://www.google.com/maps/search/?api=1&query=広島平和記念資料館"],
        ],
      },
      {
        t: "晚上", title: "回飯店",
        notes: [
          "廣島站新幹線口搭免費接駁車：18:00、19:20（末班），約 30 分鐘。",
          "或紙屋町搭巴士 21 號，末班 20:33 ➔ 21:09 到飯店。",
        ],
      },
    ],
  },
  {
    date: "2026-12-23", dow: "三", city: "廣島 ➔ 東京", title: "返程",
    hotel: "",
    items: [
      {
        t: "07:00 前", title: "Paul：飯店 ➔ 廣島站", train: true, important: true,
        notes: [
          "⚠️ 飯店免費接駁車第一班 09:50，趕不上 10:30 的 ANA。",
          "電車：走約 20 分鐘到「元宇品口」站 ➔ 廣電 5 號線約 25 分鐘到廣島站（電車站在車站大樓 2F）。",
          "或計程車：07:30 出門，約 20 分鐘、2,400～2,700 日圓。平日早上會塞車，多抓緩衝。",
          "周遊券不能搭廣電路面電車。",
        ],
        links: [
          ["元宇品口站", "https://www.google.com/maps/search/?api=1&query=元宇品口+電停"],
          ["飯店交通說明", "https://www.princehotels.co.jp/hiroshima/access/"],
        ],
      },
      {
        t: "08:15 ➔ 09:05", title: "Paul：利木津巴士 廣島站 ➔ 廣島機場", train: true, important: true,
        notes: [
          "廣島站新幹線口 5 號乘車處（新站體啟用後的位置請看現場指標）。",
          "大人 1,500 日圓，不用預約，坐滿改搭下一班。可刷交通 IC 卡、信用卡感應；周遊券不能用。",
          "備案：08:30 ➔ 09:20。其他早班：07:50、08:00、08:40、08:50。",
        ],
        links: [
          ["利木津時刻表（12/23 起）", "https://www.hij.airport.jp/access/timetable/next_2.html"],
          ["乘車處說明", "https://www.hij.airport.jp/access/noriba.html"],
        ],
      },
      {
        t: "10:30", title: "Paul：ANA NH676", important: true,
        notes: ["10:30 廣島起飛 ➔ 11:50 抵東京羽田。", "ANA 預約號：DEYLUV"],
      },
      {
        t: "09:50 ➔ 10:20", title: "Grace：飯店免費接駁車 ➔ 廣島站", train: true,
        notes: [
          "飯店大廳正門上車，到廣島站新幹線口（觀光巴士 8、9 號乘車處附近），約 30 分鐘，免費，45 人座，坐滿就不能上車。",
          "下一班 11:10 ➔ 11:40。",
          "到站後搭利木津：10:30 ➔ 11:20 等班次（10:30 以後的班次以時刻表為準）。",
          "前提是 JAL 258 下午起飛（見下方）。",
        ],
        links: [["接駁車時刻", "https://www.princehotels.co.jp/hiroshima/informations/shuttlebus/"]],
      },
      {
        t: "13:45？", title: "Grace：JAL 258", important: true,
        notes: [
          "廣島 ➔ 東京羽田。查到的資料是 13:45 起飛 ➔ 15:05 抵達（2026/10/25 起的時刻），12 月是否相同未確認，請以 JAL 訂位紀錄為準。",
          "如果是 13:45 起飛，最晚 12:30 前到機場。",
        ],
      },
    ],
  },
];

const HOTELS = [
  { date: "12/16（三）", nights: 1, name: "R Hotel Kansai Airport", jp: "アールホテル関西エアポート", map: "https://maps.app.goo.gl/z75dUzXLQ3bfXWGE9", note: "關西機場周邊。" },
  { date: "12/17（四）", nights: 1, name: "KOKO HOTEL 神戸三宮", jp: "KOKO HOTEL Kobe Sannomiya", map: "https://maps.app.goo.gl/yeDeSK37ngB5GGBt5", note: "上午先寄放行李。" },
  { date: "12/18（五）", nights: 1, name: "スーパーホテル高松・田町", jp: "天然温泉 讃岐の湯", map: "https://maps.app.goo.gl/925XpVYncwoS7R6T6", note: "高松第 1 晚，抵達後先寄放行李。" },
  { date: "12/19（六）", nights: 1, name: "KOKO HOTEL 高松", jp: "KOKO HOTEL Takamatsu", map: "https://maps.app.goo.gl/8dB9Ys3SoYpfB7XN8", note: "⚠️ 換住宿：早上退房後把行李移過來。" },
  { date: "12/20（日）～ 12/21（一）", nights: 2, name: "コンフォートホテル松山", jp: "Comfort Hotel Matsuyama", map: "https://maps.app.goo.gl/AYh67sf5SAbHWxL98", note: "連住 2 晚，離松山城很近。" },
  { date: "12/22（二）", nights: 1, name: "グランドプリンスホテル広島", jp: "Grand Prince Hotel Hiroshima", map: "https://maps.app.goo.gl/kGZt9MnXpw2WEuQm9", note: "免費接駁車往返廣島站（約 30 分鐘），12/23 早上第一班 09:50，Paul 趕不上，要自己去車站。" },
];

const RESERVATIONS = [
  {
    title: "夜行巴士（Paul）", code: "1021203367",
    rows: [
      ["便名", "(特割) OWL LINER 722 便（便コード OWB722）"],
      ["路線", "バスターミナル東京(B)・新宿 ➔ 大阪・天王寺・りんくうタウン"],
      ["出發", "2026/12/15（二）"],
      ["抵達", "2026/12/16（三）"],
      ["座位", "3 列獨立座椅"],
      ["營運", "アウル交通"],
    ],
  },
  {
    title: "ANA NH676（Paul）", code: "DEYLUV",
    rows: [
      ["日期", "2026/12/23（三）"],
      ["航段", "廣島 10:30 ➔ 東京羽田 11:50"],
    ],
    link: ["ANA 預約查詢", "https://aswbe.ana.co.jp/webapps/servicing/booking-search?CONNECTION_KIND=JPN&LANG=ja"],
    link2: ["免費行李額度", "https://www.ana.co.jp/other/int/meta/0739.html?CONNECTION_KIND=jp&LANG=j"],
  },
  {
    title: "JAL 258（Grace）", code: "待補",
    rows: [["日期", "2026/12/23（三）廣島 ➔ 東京羽田"], ["時間", "13:45 ➔ 15:05？（12 月未確認）"]],
  },
  {
    title: "神戶牛排 TANRYU", code: "12/17 11:30",
    rows: [["地點", "Kobe Beef TANRYU 三宮店（生田新道ビル 1 樓）"]],
    link: ["📍 地圖", "https://maps.app.goo.gl/Y27X8j9KCxn6gnJX9"],
  },
];

const DRIVE_LINK = ["📁 票券與住宿檔案（Google Drive）", "https://drive.google.com/drive/folders/1Dit5JzQn3kt7R6fxRKLPI7O8sqPlWdGe?usp=sharing"];

const TRANSPORT_NOTES = [
  "Grace：JR 瀨戶內地區鐵路周遊券（Setouchi Area Pass，7 日券 22,000 日圓，指定 12/17 啟用，有效到 12/23）。",
  "Paul：沒有 Pass 資格，在綠色窗口買同班次一般車票，請站務員劃相鄰座位。",
  "松山 ⇄ 廣島：周遊券可搭高速船リニアジェット和渡輪（瀨戶內海汽船英文官網寫明 Setouchi Area Pass 可用），到窗口出示周遊券換票。",
  "廣島港 ⇄ 宮島的瀨戶內海汽船高速船不能用周遊券（只有 JR 宮島渡輪可以）。",
  "廣島電鐵路面電車不在周遊券範圍內。",
];

const TRANSPORT_LINKS = [
  ["e5489（JR 西日本訂票）", "https://e5489.jr-odekake.net/e5489/cspc/CBTrainSimpleEntryPC"],
  ["石崎汽船時刻表（松山 ➔ 廣島）", "https://www.ishizakikisen.co.jp/contents/timetable.shtml"],
  ["瀨戶內海汽船 Linear Jet（松山 ➔ 廣島）", "https://setonaikaikisen.co.jp/kouro/jet/"],
  ["瀨戶內海汽船 高速船（廣島港・飯店碼頭 ⇄ 宮島）", "https://setonaikaikisen.co.jp/kouro/highspeedship/"],
  ["四國汽船（高松 ⇄ 直島）", "https://www.shikokukisen.com/"],
  ["Bay Shuttle（關西機場 ➔ 神戶）", "https://www.kobe-access.jp/"],
  ["四國鐵路周遊券參考頁面", "https://www.kkday.com/zh-tw/product/125457-jr-all-shikoku-rail-pass-eticket"],
];

const CHECKLISTS = [
  {
    title: "Paul 幫Grace帶的東西",
    items: ["餐具組", "跑步灰色外套", "鞋子組", "可以託運的袋子"],
  },
  {
    title: "重要文件",
    items: [
      "Grace：護照正本（兌換周遊券必備）",
      "Grace：周遊券兌換憑證",
      "Grace：12/23 JAL 258 機票",
      "Paul：12/15 夜巴預約（1021203367）",
      "Paul：12/23 ANA NH676 機票",
    ],
  },
  {
    title: "出發前待辦",
    items: [
      "地中美術館線上預約（12/19）",
      "查直島渡輪去回程時刻",
      "決定 12/17 夜景：六甲山 or 摩耶山",
      "決定 12/22 下午：市區 or 宮島",
      "確認 Grace JAL 258 起降時間（查到 13:45，未確認）",
      "手機修改測試成功 🎉",
    ],
  },
];

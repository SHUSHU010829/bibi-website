// 更新日誌的資料來源。bot 功能上線時在最上面加一筆，/changelog 會自動呈現。
// main 分支只寫已上線的更新；還沒上線的寫在 develop 分支。

export type ChangeKind = "new" | "tune" | "fix";

export const CHANGE_KIND_LABELS: Record<ChangeKind, string> = {
  new: "新功能",
  tune: "調整",
  fix: "修正",
};

export type Release = {
  /** 上線日期，YYYY-MM-DD；還沒上線就不填（只在 develop 出現） */
  date?: string;
  title: string;
  items: { kind: ChangeKind; text: string }[];
  /** 相關文件頁 */
  docs?: { label: string; href: string };
};

export const RELEASES: Release[] = [
  {
    title: "🍲 我請客",
    items: [
      { kind: "new", text: "/活動 請客：出錢開一桌，大家按按鈕入座，坐的人越多，上的菜越好。" },
      { kind: "new", text: "三種檔次：小菜 5 萬、辦桌 20 萬、流水席 100 萬。流水席可以自己取桌名。" },
      { kind: "new", text: "別人開的小菜可以補差價加菜，一起升級成辦桌。" },
      { kind: "new", text: "本週金主榜，每週一重新計算。" },
    ],
    docs: { label: "請客", href: "/docs/activities#請客" },
  },
  {
    title: "🛒 公會商店",
    items: [
      { kind: "new", text: "公會面板多了商店，每週一換三樣，成員付大約七折，差額由公會金庫出。" },
      { kind: "new", text: "公會限定：稀有魚餌整包買、30 天公會限定顏色。" },
      { kind: "new", text: "入會滿 72 小時就能買，每人每週有限購。" },
    ],
    docs: { label: "公會商店", href: "/docs/guild/shop" },
  },
  {
    title: "🧨 春節與元宵活動",
    items: [
      { kind: "new", text: "新指令 /年獸（2/5–2/12）：每晚拿一條線索，跟大家交換，推出年獸走哪個門、怕什麼，一起守城。" },
      { kind: "new", text: "參加守城滿 3 晚可以拿限定稱號「守歲人」和寶箱逼幣（寶箱要加入伺服器滿 7 天、等級 5 以上才能領）。" },
      { kind: "new", text: "新指令 /燈謎（2/13–2/20）：自己出題考大家，也猜別人的題目，總分第一名拿限定稱號「燈謎狀元」。" },
    ],
    docs: { label: "春節與元宵", href: "/docs/spring-festival" },
  },
  {
    title: "🏘️ 逼逼鎮開張",
    items: [
      { kind: "new", text: "新指令 /鎮：用行動力出勤，挖礦、釣魚、地下城、打工都在這裡，不用再等冷卻。" },
      { kind: "new", text: "出勤分三段，看清楚風險再決定要不要深入。" },
      { kind: "new", text: "任務板、委託版（代修、便當、收購）、商隊，以及盜賊／捕快／良民身分。" },
      { kind: "new", text: "挑戰出勤與週排行，第一名拿一週限定稱號。" },
      { kind: "new", text: "四種職業：工匠、廚師、冒險者、行商，各有等級、天賦和專屬好處，練滿拿稱號「鎮上大師」。" },
      { kind: "new", text: "接力遠征：三個人接力打一趟地城，走完一起分收穫。" },
      { kind: "tune", text: "CD 縮短券與體力藥水下架，連續通行證改成行動力補給。" },
      { kind: "tune", text: "作物熟後至少 24 小時才腐壞；同一物品大量賣給系統會逐步打折。" },
    ],
    docs: { label: "逼逼鎮", href: "/docs/town" },
  },
  {
    date: "2026-12-26",
    title: "賭場下注上限與定存利率",
    items: [
      { kind: "tune", text: "賭場一局最多下注 100 萬逼幣，梭哈與百分比下注會自動降到上限。" },
      { kind: "tune", text: "逼幣定存與黃金定存的利率調整，已開立的定存照原約定。" },
    ],
    docs: { label: "銀行系統", href: "/docs/economy/transfer-deposit" },
  },
  {
    date: "2026-12-26",
    title: "指令整理，更好找了",
    items: [
      { kind: "new", text: "/help 改成依「想做什麼」分類，指令名稱可以直接點來用。輸入舊指令名稱，會告訴你搬到哪裡。" },
      { kind: "new", text: "/倒數 開放給所有人使用，可以在頻道倒數某一天，或在一段期間內定時提醒。每人最多 3 個。" },
      { kind: "tune", text: "挖礦、釣魚、農場、賭場這些常用指令名稱都不變，只把比較少用的收在一起。" },
      { kind: "tune", text: "/抽籤 收進「籤詩」「二選一」「我想問」；/情勒文 收進「生成」「新增」；/問答 收進「出題」「預測」。" },
      { kind: "tune", text: "金流與稅務紀錄搬到 /銀行，待收搬到 /信箱，通知與個人設定搬到 /設定，贊助卡號搬到 /稱號。" },
      { kind: "tune", text: "開房、關房改成 /遊戲房 開、/遊戲房 關；辦活動改成 /活動 自辦、/活動 募資。" },
      { kind: "tune", text: "/天氣 不填縣市就是全台天氣。食物清單、排行榜與飲料店改成 /吃什麼 下方的按鈕。" },
      { kind: "tune", text: "自首改成 /通緝榜 上的按鈕，按下後會再確認一次。決鬥紀錄改成決鬥訊息下方的「我的戰績」按鈕，只能看自己的。" },
      { kind: "tune", text: "/交易所 下架，物物交換請用 /市集。" },
      { kind: "fix", text: "/help 選「實用工具」分類沒有反應的問題。" },
    ],
  },
  {
    date: "2026-12-26",
    title: "調整射龍門賠率",
    items: [{ kind: "tune", text: "射龍門調整了賠率。" }],
    docs: { label: "射龍門", href: "/docs/casino/dragon-gate" },
  },
  {
    date: "2026-12-24",
    title: "🎄 聖誕挖礦節",
    items: [
      { kind: "new", text: "限定礦石「❄️ 雪晶石」混入礦坑，挖礦幸運 +5%，掉落到 12/26 晚上 12 點為止。" },
      { kind: "new", text: "雪晶石可到 /兌換所 換鑽石、CD 縮短券、連續通行證、逼幣與限定稱號「Merry Christmas」，兌換到 12/31 截止。" },
      { kind: "new", text: "兌換所新增「自訂數量」按鈕，想換幾份自己填。" },
      { kind: "tune", text: "黃金存摺調整金價波動範圍，每日價格改在基準價上下 4% 之間。" },
      { kind: "fix", text: "雪晶石在背包看不到、/賣出 選不到的問題。" },
      { kind: "fix", text: "兌換到限定稱號的公告，顯示成回覆一則「無法載入訊息」的問題。" },
    ],
    docs: { label: "黃金存摺", href: "/docs/economy/transfer-deposit" },
  },
  {
    date: "2026-12-22",
    title: "穩定性修正",
    items: [
      { kind: "fix", text: "賭場圖片有時出不來的問題。" },
      { kind: "fix", text: "樂透開獎時就算圖片畫不出來，也會改用文字公告中獎號碼。" },
      { kind: "fix", text: "部分食物效果顯示成英文代碼的問題。" },
    ],
  },
  {
    date: "2026-12-21",
    title: "每日 99 書單加入 Readmoo",
    items: [{ kind: "new", text: "每天的 99 元書單除了 Kobo，現在也會推播 Readmoo。" }],
  },
  {
    date: "2026-12-16",
    title: "魔王難度自動調整",
    items: [
      { kind: "tune", text: "魔王血量會依大家實際打得多輕鬆慢慢加碼，打不贏就退回一些。" },
      { kind: "tune", text: "預估血量時，平日場與週末場的出席率分開計算，沒趕上出手的常客也會算進去。" },
    ],
  },
  {
    date: "2026-12-11",
    title: "Kobo 每日 99 書單推播",
    items: [{ kind: "new", text: "每天把當天的 Kobo 99 元電子書推播到頻道。" }],
  },
  {
    date: "2026-11-15",
    title: "/提醒 上線",
    items: [
      { kind: "new", text: "/提醒 新增：時間到私訊你，支援「30分鐘後」「明天 9:00」這類說法，也能重複、提前提醒與追加提醒。" },
      { kind: "new", text: "/提醒 揪團：公開活動訊息，按鈕加入，時間到一起提醒。" },
      { kind: "new", text: "/提醒 列表：查看、調整、刪除或退出提醒。" },
    ],
  },
  {
    date: "2026-11-09",
    title: "魔王改版",
    items: [
      { kind: "new", text: "魔王改為分段血條，每打爆一條立刻分獎勵，並觸發 60 秒「破條爆發」增傷。" },
      { kind: "new", text: "新增 /魔王 戰績，可看自己最近 10 場的輸出與出席率。" },
      { kind: "tune", text: "移除出刀冷卻，連擊上限由 3 提高到 5。" },
      { kind: "tune", text: "魔王逃走時，仍會依打爆的血條比例發排名獎勵。" },
      { kind: "tune", text: "11/10 起，魔王戰訊息提到玩家時不再發出通知。" },
    ],
  },
  {
    date: "2026-10-30",
    title: "/分享 支援 X 與 IG",
    items: [
      { kind: "tune", text: "/脆 改名為 /分享。" },
      { kind: "new", text: "/分享 支援 X 與 Instagram 連結，會去掉追蹤碼並顯示預覽。" },
    ],
  },
  {
    date: "2026-10-20",
    title: "魔王血量與討伐道具調整",
    items: [
      { kind: "tune", text: "魔王血量大幅調高，10/26 再回調一部分。" },
      { kind: "tune", text: "熔岩燃燒彈等討伐道具改為固定傷害，粗製炸藥包的庫存與單場上限改為 3 個。" },
    ],
  },
  {
    date: "2026-10-17",
    title: "背包修正",
    items: [{ kind: "fix", text: "活動限定魚太多時，背包無法切換到釣魚分類的問題。" }],
  },
  {
    date: "2026-10-02",
    title: "倒數新增期間提醒",
    items: [
      { kind: "new", text: "/倒數 新增「期間提醒」：在指定期間內固定間隔提醒，預設只在 09:00–22:00 發送。" },
    ],
  },
  {
    date: "2026-09-25",
    title: "兌換所一鍵換完",
    items: [{ kind: "new", text: "兌換所新增「全部換」按鈕。" }],
  },
  {
    date: "2026-09-21",
    title: "討伐道具",
    items: [
      { kind: "new", text: "新增討伐道具：粗製炸藥包、熔岩燃燒彈、封魔雷符，與封魔彈藥一起放在 /合成 的「討伐」分類。" },
      { kind: "new", text: "個人攻擊事件更容易觸發，新增「爆氣全開」與「戰神附體」。" },
      { kind: "tune", text: "魔王怒氣累積變慢，改為每 40 刀升 1 級。" },
      { kind: "tune", text: "9/29 起，道具的弱化效果同一種不疊加，不同種相乘。" },
    ],
  },
  {
    date: "2026-09-15",
    title: "魔王戰調整",
    items: [
      { kind: "new", text: "召喚場新增「反攻號角」與隨機攻擊事件。" },
      { kind: "tune", text: "封魔彈藥改為身上最多存 1 個，用掉就能再做。" },
      { kind: "tune", text: "魔王回血的頻率降低，脫戰回血每場最多 5 次。" },
    ],
  },
];

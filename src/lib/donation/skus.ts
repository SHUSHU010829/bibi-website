// 獨立小額商品（SKU）— 顯示用資料；權威定義在 bot 的 src/config/donation.json 的 donation.skus。
// 走與贊助相同的綠界／歐付寶抖內連結付款（付固定金額 + 填 code 對帳），
// 但發放只給該商品的道具，不套依金額換算的方案回饋。

export type DonationSku = {
  id: string;
  emoji: string;
  name: string;
  amount: number;
  qty: number;
  perks: string[];
};

// id 沿用舊的 batch_pass_*（bot 用它對帳）；改版後實際發放的是行動力補給。
export const DONATION_SKUS: DonationSku[] = [
  {
    id: "batch_pass_x1",
    emoji: "🍱",
    name: "行動力補給 ×5",
    amount: 50,
    qty: 1,
    perks: ["行動力補給 × 5", "每個回復 4 點行動力，每天最多用 2 個"],
  },
  {
    id: "batch_pass_x3",
    emoji: "🍱",
    name: "行動力補給 ×15",
    amount: 100,
    qty: 3,
    perks: ["行動力補給 × 15", "比買一份省更多，適合常出勤"],
  },
  {
    id: "batch_pass_x5",
    emoji: "🍱",
    name: "行動力補給 ×25",
    amount: 150,
    qty: 5,
    perks: ["行動力補給 × 25", "每個最划算"],
  },
];

export function skuById(id: string): DonationSku | null {
  return DONATION_SKUS.find((s) => s.id === id) ?? null;
}

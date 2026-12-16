/**
 * 収益化（アフィリエイト・AdSense）の一括管理ファイル
 *
 * ASP（A8.net / もしもアフィリエイト / バリューコマース等）で提携承認された後、
 * `url` にアフィリエイトリンクを貼り、`enabled: true` にするだけで
 * 各シミュレーターの結果下部に自動でPR案内カードが表示されます。
 *
 * ※審査前（URL未設定）の段階では `enabled: false` のままにしておくことで、
 *   リンク切れや未完成表記によるAdSense/ASP審査の減点を防ぎます。
 */

export interface AffiliateBanner {
  href: string;
  imgSrc: string;
  width: number;
  height: number;
  pixelSrc: string;
}

export interface AffiliateOffer {
  id: string;
  enabled: boolean;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
  banner?: AffiliateBanner;
  note: string;
}

export const ADSENSE_PUBLISHER_ID = "ca-pub-5467841136914389";

export const AFFILIATE_OFFERS: Record<
  "carAppraisal" | "tireOnline" | "mycarLoan" | "carInsurance",
  AffiliateOffer
> = {
  carAppraisal: {
    id: "car-appraisal",
    enabled: false,
    badge: "PR・買取相場チェック",
    title: "まずは今の車の「正確な買取相場」を確認しておく",
    description:
      "ディーラー下取りと買取専門店では10万〜30万円以上差がつくことも珍しくありません。車検を通す前に相場だけ把握しておくと、乗り換え判断の精度が一気に上がります。",
    ctaLabel: "無料で買取相場を調べてみる",
    url: "",
    note: "※アフィリエイトリンク設定後にボタンが表示されます（src/config/monetization.ts）",
  },
  tireOnline: {
    id: "tire-online",
    enabled: false,
    badge: "PR・タイヤ通販＆取付予約",
    title: "タイヤはネット購入＋近所の取付店予約で数万円安くなる",
    description:
      "適合サイズが決まったら、タイヤ通販と提携工場への直送取付予約をセットで使うと、店頭定価より2〜4万円ほど安く済むケースが多くあります。",
    ctaLabel: "適合サイズのタイヤ価格を見る",
    url: "",
    note: "※アフィリエイトリンク設定後にボタンが表示されます（src/config/monetization.ts）",
  },
  mycarLoan: {
    id: "mycar-loan",
    enabled: false,
    badge: "PR・低金利マイカーローン",
    title: "ディーラー契約前に銀行系マイカーローンの仮審査で金利比較",
    description:
      "残クレやディーラーローン（年利4〜8%）と銀行系（年利1.5〜3%）では総利息が大きく変わります。仮審査は無料で、見積もり段階の比較材料として使えます。",
    ctaLabel: "低金利マイカーローンを比較する",
    url: "",
    note: "※アフィリエイトリンク設定後にボタンが表示されます（src/config/monetization.ts）",
  },
  carInsurance: {
    id: "car-insurance",
    enabled: true,
    badge: "PR・自動車保険の見直し",
    title: "乗り換え・更新タイミングで自動車保険を一括比較",
    description:
      "車両入替やハイブリッド・EVへの乗り換え時は保険料が大きく変わりやすいタイミングです。同条件で複数社を比べると年間1〜3万円下がるケースがあります。",
    ctaLabel: "自動車保険を無料で一括見積もり",
    url: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+1I6GTU+3RU+BZGEP",
    banner: {
      href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+1I6GTU+3RU+BZGEP",
      imgSrc:
        "https://www24.a8.net/svt/bgt?aid=261215658091&wid=001&eno=01&mid=s00000000489002013000&mc=1",
      width: 468,
      height: 60,
      pixelSrc: "https://www17.a8.net/0.gif?a8mat=4BIRAI+1I6GTU+3RU+BZGEP",
    },
    note: "※A8.net自動車保険一括見積もりバナー設定済み",
  },
};

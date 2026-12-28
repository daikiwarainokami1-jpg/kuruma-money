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
  alt: string;
}

export interface AffiliateOffer {
  id: string;
  enabled: boolean;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
  secondaryCtaLabel?: string;
  secondaryUrl?: string;
  secondaryPixelSrc?: string;
  banner?: AffiliateBanner;
  prNote: string;
}

export const ADSENSE_PUBLISHER_ID = "ca-pub-5467841136914389";

export const AFFILIATE_OFFERS: Record<
  | "carAppraisal"
  | "tireOnline"
  | "tireGuide"
  | "mycarLoan"
  | "carInsurance"
  | "carInsuranceSquare",
  AffiliateOffer
> = {
  carAppraisal: {
    id: "car-appraisal",
    enabled: false,
    badge: "PR・買取相場チェック",
    title: "まずは今の車の「正確な買取相場」を確認しておく",
    description:
      "ディーラー下取りと買取専門店では10万〜30万円以上差がつくことも珍しくありません。車検を通す前に相場だけ把握しておくと、乗り換え判断の精度が一気に上がります。",
    ctaLabel: "この売却額が本当か、無料査定で確認する",
    url: "",
    prNote: "PR｜査定額は車両状態で変わります。まずは相場確認だけでもOK",
  },
  tireOnline: {
    id: "tire-online",
    enabled: true,
    badge: "PR・楽天タイヤ＆取付予約",
    title: "適合サイズが決まったら、楽天のタイヤ価格＆取付店予約をチェック",
    description:
      "楽天市場でのタイヤ購入と「楽天Carタイヤ交換（近所の提携工場へ直送＆定額取付）」を組み合わせると、店頭定価より2〜4万円ほど安く済むケースが多くあります。",
    ctaLabel: "楽天市場でタイヤ価格を見る",
    url: "https://a.r10.to/hg98i5",
    secondaryCtaLabel: "楽天Carタイヤ交換（取付店予約）を見る",
    secondaryUrl: "https://a.r10.to/hgtkAz",
    prNote: "PR｜楽天アフィリエイトを利用しています。タイヤ直送＋定額取付予約で総額を抑えられます",
  },
  tireGuide: {
    id: "tire-guide",
    enabled: true,
    badge: "PR・楽天タイヤ＆取付予約",
    title: "タイヤ通販＋近所の取付店予約で交換費用をまとめて節約",
    description:
      "楽天市場で適合サイズのタイヤを選び、楽天Carタイヤ交換で近所の整備工場・スタンドへ直送予約すれば、持ち込み割増なしで交換できます。",
    ctaLabel: "楽天市場でタイヤを探す",
    url: "https://a.r10.to/hPZzFl",
    secondaryCtaLabel: "楽天Carタイヤ交換の対応店を見る",
    secondaryUrl: "https://a.r10.to/hYGms5",
    prNote: "PR｜楽天アフィリエイトを利用しています。購入前に純正サイズ・ロードインデックスをご確認ください",
  },
  mycarLoan: {
    id: "mycar-loan",
    enabled: false,
    badge: "PR・低金利マイカーローン",
    title: "ディーラー契約前に銀行系マイカーローンの仮審査で金利比較",
    description:
      "残クレやディーラーローン（年利4〜8%）と銀行系（年利1.5〜3%）では総利息が大きく変わります。仮審査は無料で、見積もり段階の比較材料として使えます。",
    ctaLabel: "銀行マイカーローンの金利を比較する",
    url: "",
    prNote: "PR｜総利息の差は借入前に比べるのが一番効きます",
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
    secondaryCtaLabel: "【法人向け】自動車保険を比較する",
    secondaryUrl: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+1MCI2A+3RU+744GQA",
    secondaryPixelSrc: "https://www13.a8.net/0.gif?a8mat=4BIRAI+1MCI2A+3RU+744GQA",
    banner: {
      href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+1I6GTU+3RU+BZGEP",
      imgSrc:
        "https://www24.a8.net/svt/bgt?aid=261215658091&wid=001&eno=01&mid=s00000000489002013000&mc=1",
      width: 468,
      height: 60,
      pixelSrc: "https://www17.a8.net/0.gif?a8mat=4BIRAI+1I6GTU+3RU+BZGEP",
      alt: "PR：自動車保険一括見積もりサービス公式サイト",
    },
    prNote: "PR｜個人・法人どちらも、車両入替・更新前に複数社の保険料を無料比較できます",
  },
  carInsuranceSquare: {
    id: "car-insurance-square",
    enabled: true,
    badge: "PR・自動車保険の見直し",
    title: "買い替え・ローン契約と同時に「自動車保険」も見直して固定費を圧縮",
    description:
      "車を変えるタイミングは車両保険の条件を見直す絶好のチャンス。同じ補償内容でも保険会社を変えるだけで毎年の固定費を大きく下げられることがあります。",
    ctaLabel: "自動車保険の見積もりをチェック",
    url: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+H9LBM+5TH4+C1LKH",
    secondaryCtaLabel: "【法人向け】自動車保険を比較する",
    secondaryUrl: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+1MCI2A+3RU+744GQA",
    secondaryPixelSrc: "https://www13.a8.net/0.gif?a8mat=4BIRAI+1MCI2A+3RU+744GQA",
    banner: {
      href: "https://px.a8.net/svt/ejp?a8mat=4BIRAI+H9LBM+5TH4+C1LKH",
      imgSrc:
        "https://www28.a8.net/svt/bgt?aid=261215658029&wid=001&eno=01&mid=s00000027148002023000&mc=1",
      width: 300,
      height: 250,
      pixelSrc: "https://www19.a8.net/0.gif?a8mat=4BIRAI+H9LBM+5TH4+C1LKH",
      alt: "PR：自動車保険の見直し・比較サービス公式サイト",
    },
    prNote: "PR｜個人・法人どちらも、買い替え・更新前に保険料を無料チェックできます",
  },
};

export interface CarGearOffer {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
}

export const CAR_GEAR_OFFERS: CarGearOffer[] = [
  {
    id: "charging-stand",
    badge: "車内快適・PR",
    title: "車載充電スタンド",
    description:
      "ナビ代わりにスマホを使うなら必須。配線が散らからず、片手でスッと固定＆充電できて毎日の運転が快適になります。",
    ctaLabel: "楽天で詳細を見る",
    url: "https://a.r10.to/hgmByF",
  },
  {
    id: "steering-cover",
    badge: "内装ケア・PR",
    title: "ハンドルカバー",
    description:
      "経年劣化でテカリやスレが出やすい純正ハンドルを保護。握りやすさアップ＋売却時の内装コンディション維持にも役立ちます。",
    ctaLabel: "楽天で詳細を見る",
    url: "https://a.r10.to/h5uhtQ",
  },
  {
    id: "jump-starter",
    badge: "緊急対策・PR",
    title: "ジャンプスターター",
    description:
      "冬場や年式が古い車の急なバッテリー上がりに。ロードサービス待ちなしで自力始動でき、モバイルバッテリー兼用で1台あると安心です。",
    ctaLabel: "楽天で詳細を見る",
    url: "https://a.r10.to/hYnECg",
  },
];

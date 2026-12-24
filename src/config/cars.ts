import type { TireInput } from "@/lib/calculators";

export interface CarFaqItem {
  question: string;
  answer: string;
}

export interface CarGradeSizeRow {
  grade: string;
  tireSize: string;
  wheelSpec: string;
  note: string;
}

export interface CarModelGuide {
  slug: string;
  name: string;
  modelCodes: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  lead: string;
  oemSizeLabel: string;
  altSizeLabel: string;
  minLoadIndex: string;
  annualTaxLabel: string;
  tireChangeScenario: string;
  initialTireInput: Partial<TireInput>;
  gradeSizes: CarGradeSizeRow[];
  proPoints: string[];
  resaleNote: string;
  recommendedToolHref: string;
  recommendedToolLabel: string;
  faqs: CarFaqItem[];
}

export const CAR_MODELS: CarModelGuide[] = [
  {
    slug: "n-box",
    name: "N-BOX",
    modelCodes: "JF3 / JF4 / JF5 / JF6",
    category: "軽ハイトワゴン",
    seoTitle: "N-BOX タイヤサイズ互換・インチアップ車検＆交換費用比較",
    seoDescription:
      "ホンダ N-BOX（JF3/JF4/JF5/JF6）の純正タイヤ155/65R14から165/55R15へのインチアップ外径差（+5.4mm/+0.97%）・車検適合目安・店頭vsネット交換の節約額を即計算。高リセール売却のコツも解説。",
    headline: "N-BOX（JF3/JF4/JF5/JF6）タイヤ互換＆維持費・売り時ガイド",
    lead: "N-BOXの定番純正サイズ（155/65R14）からカスタム系15インチ（165/55R15）への互換・車検目安と、タイヤ4本交換の節約額をそのまま計算できます。",
    oemSizeLabel: "155/65R14 75S（標準）",
    altSizeLabel: "165/55R15 75V（カスタム・インチアップ）",
    minLoadIndex: "75以上",
    annualTaxLabel: "10,800円/年（軽自動車税）",
    tireChangeScenario: "14インチ → 15インチ（インチアップ）",
    initialTireInput: {
      baseWidth: 155,
      baseAspect: 65,
      baseRim: 14,
      targetWidth: 165,
      targetAspect: 55,
      targetRim: 15,
      shopTirePriceYen: 11000,
      shopLaborTotalYen: 10000,
      onlineTirePriceYen: 6200,
      bringInLaborTotalYen: 12000,
    },
    gradeSizes: [
      {
        grade: "N-BOX 標準（G / L / EX・NA）",
        tireSize: "155/65R14 75S",
        wheelSpec: "14×4.5J +40 / 4H-100",
        note: "最も流通量が多く4本セット価格が安い定番サイズ",
      },
      {
        grade: "N-BOX カスタム NA（L等）",
        tireSize: "155/65R14 75S",
        wheelSpec: "14×4.5J +40 / 4H-100",
        note: "15インチ化すると見た目が引き締まり外径差+0.97%で適合",
      },
      {
        grade: "N-BOX カスタム ターボ",
        tireSize: "165/55R15 75V",
        wheelSpec: "15×4.5J +45 / 4H-100",
        note: "スタッドレスは14インチへダウンすると約2〜3万円節約可能",
      },
    ],
    proPoints: [
      "N-BOXの標準14インチ（155/65R14）とカスタム純正15インチ（165/55R15）は外径差が+5.4mm（+0.97%）と小さく、メーター誤差の観点では理想的な互換サイズです。40km/h表示時の実速度は約40.4km/hです。",
      "カスタム15インチからスタッドレスで14インチへインチダウンすると、4本合計で2万〜3万円ほど安く抑えられます（※ターボ車はブレーキ干渉がない適合ホイール選択が必須）。",
      "背が高い軽ハイトワゴンは前輪の外側（ショルダー）が偏摩耗しやすいため、5,000kmごとのローテーションと軽ハイト専用タイヤ選びで持ちが大きく変わります。",
    ],
    resaleNote:
      "N-BOXは軽自動車の中でトップクラスのリセールバリューを誇ります。特に5年落ち・5万km前後までは買取専門店で驚くほど高値がつきやすいため、車検前に一度査定相場を確認する価値が大きい車種です。",
    recommendedToolHref: "/tools/replace-vs-keep",
    recommendedToolLabel: "N-BOXの乗り続け vs 乗り換えを試算する",
    faqs: [
      {
        question: "N-BOXの155/65R14から165/55R15へ変えると車検に通りますか？",
        answer:
          "外径差は+5.4mm（+0.97%）と小さく、ロードインデックス75以上・フェンダーからのはみ出しなしを満たせば、車検適合の目安範囲内です。最終的には装着するホイールのオフセットと実車での干渉確認が必要です。",
      },
      {
        question: "N-BOXカスタムの15インチに14インチのスタッドレスは履けますか？",
        answer:
          "多くのグレードで155/65R14へインチダウン可能です。ただし年式やターボ仕様によってキャリパー周りのクリアランスが異なるため、購入前に必ず適合ホイールを確認してください。",
      },
    ],
  },
  {
    slug: "prius",
    name: "プリウス",
    modelCodes: "30系 / 50系 / 60系",
    category: "ハイブリッドセダン",
    seoTitle: "プリウス タイヤサイズ互換（15/17/19インチ）車検＆交換費用比較",
    seoDescription:
      "トヨタ プリウス（30系/50系/60系）の195/65R15→215/45R17など定番タイヤ互換・車検適合誤差・ネット交換の節約額を即計算。10万km売却ラインも解説。",
    headline: "プリウス（30/50/60系）タイヤ互換＆買い替え判断ガイド",
    lead: "プリウス定番の15インチ（195/65R15）と17インチ（215/45R17）の外径互換・車検誤差・交換費用の差額をあらかじめセットした専用チェッカーです。",
    oemSizeLabel: "195/65R15 91S（30/50系標準）",
    altSizeLabel: "215/45R17 87W（ツーリング純正）",
    minLoadIndex: "87〜91以上（グレード要確認）",
    annualTaxLabel: "36,000円/年（1.8L・旧39,500円）",
    tireChangeScenario: "15インチ → 17インチ（ツーリング仕様互換）",
    initialTireInput: {
      baseWidth: 195,
      baseAspect: 65,
      baseRim: 15,
      targetWidth: 215,
      targetAspect: 45,
      targetRim: 17,
      shopTirePriceYen: 19000,
      shopLaborTotalYen: 12000,
      onlineTirePriceYen: 10500,
      bringInLaborTotalYen: 14000,
    },
    gradeSizes: [
      {
        grade: "30系・50系 標準（S / A / E）",
        tireSize: "195/65R15 91S",
        wheelSpec: "15×6.5J +40 / 5H-100",
        note: "燃費性能とタイヤ価格の安さが最強の定番サイズ",
      },
      {
        grade: "30系・50系 ツーリングセレクション",
        tireSize: "215/45R17 87W",
        wheelSpec: "17×7J +50 / 5H-100",
        note: "15インチからの換装はLI 91（XL規格）を選ぶと安心",
      },
      {
        grade: "60系（現行）U / Xグレード",
        tireSize: "195/60R17 90H",
        wheelSpec: "17×6.5J +40 / 5H-114.3",
        note: "PCDが114.3へ変更されたため50系以前のホイール流用不可",
      },
      {
        grade: "60系（現行）G / Zグレード",
        tireSize: "195/50R19 88H",
        wheelSpec: "19×6.5J +40 / 5H-114.3",
        note: "特殊サイズで高価なため冬用は17インチへダウンが鉄板",
      },
    ],
    proPoints: [
      "30/50系プリウスの195/65R15（外径634.5mm）と215/45R17（外径625.3mm）は差が-1.45%で、どちらも純正採用されている定番の互換サイズです。",
      "60系プリウスの19インチ（195/50R19）は特殊サイズで店頭価格が非常に高いため、冬用スタッドレスは17インチ（195/60R17）へインチダウンするのが圧倒的にお得です。",
      "17インチ化すると見た目が引き締まる一方、転がり抵抗が増えて実燃費が1〜2km/Lほど落ちる傾向があります。燃費重視なら15インチ低燃費タイヤが有利です。",
    ],
    resaleNote:
      "プリウスは海外輸出需要が極めて強いため、10万kmを超えた30系・50系でも意外な高値がつきます。逆にハイブリッドバッテリー交換（15〜20万円）が必要になったタイミングは乗り換えの大きな分岐点です。",
    recommendedToolHref: "/tools/fuel-compare",
    recommendedToolLabel: "ガソリン車 vs ハイブリッドの維持費を比較する",
    faqs: [
      {
        question: "プリウスの195/65R15を215/45R17に変えても車検は大丈夫ですか？",
        answer:
          "外径差-1.45%で車検目安内です。ただし純正15インチ車（LI 91）から17インチ（LI 87）へ変える場合は、エクストラロード（XL）規格のLI 91を選ぶと耐荷重面でも万全です。",
      },
      {
        question: "プリウスは10万kmを超えると売れなくなりますか？",
        answer:
          "いいえ、プリウスは海外輸出で人気があるため10万〜15万kmでも買取値がつくケースが多いです。ディーラー下取りだと0円査定になりやすいため、買取専門店での比較が重要です。",
      },
    ],
  },
  {
    slug: "harrier",
    name: "ハリアー",
    modelCodes: "60系 / 80系",
    category: "ミドルサイズSUV",
    seoTitle: "ハリアー スタッドレス インチダウン（18→17インチ）外径・費用比較",
    seoDescription:
      "トヨタ ハリアー（60系/80系）の225/60R18→225/65R17インチダウン外径差・車検適合・タイヤ4本交換の節約額を即計算。高リセール売却タイミングも解説。",
    headline: "ハリアー（60/80系）タイヤ互換・インチダウン＆売却ガイド",
    lead: "ハリアーで最も相談が多い「18インチ（225/60R18）→ 17インチ（225/65R17）スタッドレスへのインチダウン」の適合と交換費用の差額を即チェックできます。",
    oemSizeLabel: "225/60R18 100H（80系Gグレード等）",
    altSizeLabel: "225/65R17 102H（スタッドレス定番ダウン）",
    minLoadIndex: "100以上",
    annualTaxLabel: "36,000円〜43,500円/年（2.0L / 2.5L HV）",
    tireChangeScenario: "18インチ → 17インチ（スタッドレス節約ダウン）",
    initialTireInput: {
      baseWidth: 225,
      baseAspect: 60,
      baseRim: 18,
      targetWidth: 225,
      targetAspect: 65,
      targetRim: 17,
      shopTirePriceYen: 26000,
      shopLaborTotalYen: 14000,
      onlineTirePriceYen: 15500,
      bringInLaborTotalYen: 16000,
    },
    gradeSizes: [
      {
        grade: "80系 S / 60系 エレガンス",
        tireSize: "225/65R17 102H",
        wheelSpec: "17×7J +35 / 5H-114.3",
        note: "SUVスタッドレスの王道サイズ。流通量が多く最も安価",
      },
      {
        grade: "80系 G / 60系 プレミアム",
        tireSize: "225/60R18 100H",
        wheelSpec: "18×7J +35 / 5H-114.3",
        note: "17インチ（225/65R17）との外径差はわずか-2.9mm（-0.4%）",
      },
      {
        grade: "80系 Z / Z Leather Package",
        tireSize: "225/55R19 99V",
        wheelSpec: "19×7J +35 / 5H-114.3",
        note: "19インチ夏タイヤは高価。冬は17〜18インチへのダウン推奨",
      },
    ],
    proPoints: [
      "225/60R18（外径727.2mm）と225/65R17（外径724.3mm）は外径差わずか-2.9mm（-0.4%）。Zグレードの19インチ（225/55R19）からも17インチへのダウンが可能です。",
      "18・19インチのSUVスタッドレスは店頭で15万〜20万円超になりますが、17インチ（225/65R17）はRAV4・CX-5等と共通の超定番サイズのため流通量が多く、4本で4万〜6万円ほど節約できます。",
      "SUVは車重があるため、必ずロードインデックス100以上（225/65R17なら102）のSUV専用設計タイヤを選んでください。",
    ],
    resaleNote:
      "ハリアー（特にパールホワイト・ブラック、調光パノラマルーフ付き）は輸出・国内ともに超人気車種です。残クレで返却するより、銀行ローン購入＋買取専門店売却の方が数十万円手元に残るケースが多くあります。",
    recommendedToolHref: "/tools/loan-compare",
    recommendedToolLabel: "ハリアーの残クレ vs 銀行ローン総利息を比較する",
    faqs: [
      {
        question: "80系ハリアーZ（19インチ）に17インチのスタッドレスは装着できますか？",
        answer:
          "はい、Gグレードと同じ225/65R17への2インチダウンが定番です（PHEV等の一部ブレーキ大型仕様は事前適合確認が必要です）。",
      },
      {
        question: "ハリアーのタイヤ交換を一番安く済ませる方法は？",
        answer:
          "225/65R17や225/60R18はネット通販での価格競争が激しいため、ネット購入＋提携工場直送取付を使うと量販店より3万〜5万円ほど抑えられます。",
      },
    ],
  },
  {
    slug: "noah-voxy",
    name: "ノア・ヴォクシー",
    modelCodes: "80系 / 90系",
    category: "ミドルサイズミニバン",
    seoTitle: "ノア・ヴォクシー タイヤサイズ互換＆ミニバン交換費用シミュレーター",
    seoDescription:
      "トヨタ ノア・ヴォクシー（80系/90系）の205/60R16→205/55R17外径互換・車検適合目安・ミニバンタイヤ交換の節約額を即計算。",
    headline: "ノア・ヴォクシー（80/90系）タイヤ互換＆維持費ガイド",
    lead: "90系ノア・ヴォクシーの純正16インチ（205/60R16）と17インチ（205/55R17）の外径差・車検適合と、ミニバンタイヤ4本交換の節約額を計算できます。",
    oemSizeLabel: "205/60R16 92H（90系標準）",
    altSizeLabel: "205/55R17 91V（90系S-Z等）",
    minLoadIndex: "91〜92以上（ミニバン専用推奨）",
    annualTaxLabel: "36,000円/年（1.8L HV / 2.0L）",
    tireChangeScenario: "16インチ → 17インチ（上位グレード互換）",
    initialTireInput: {
      baseWidth: 205,
      baseAspect: 60,
      baseRim: 16,
      targetWidth: 205,
      targetAspect: 55,
      targetRim: 17,
      shopTirePriceYen: 19500,
      shopLaborTotalYen: 12000,
      onlineTirePriceYen: 11800,
      bringInLaborTotalYen: 14000,
    },
    gradeSizes: [
      {
        grade: "80系 標準（X / G / V）",
        tireSize: "195/65R15 91H",
        wheelSpec: "15×6J +50 / 5H-114.3（ナット）",
        note: "90系とは外径・固定方式ともに異なるため流用不可",
      },
      {
        grade: "80系 エアロ（Si / ZS）",
        tireSize: "205/60R16 92H",
        wheelSpec: "16×6J +50 / 5H-114.3（ナット）",
        note: "3ナンバーボディ標準。ミニバン専用タイヤで偏摩耗対策",
      },
      {
        grade: "90系 標準（X / G / S-G）",
        tireSize: "205/60R16 92H",
        wheelSpec: "16×6J +40 / 5H-114.3（M14ボルト）",
        note: "90系はハブボルト式へ変更。16インチがコスパ最良",
      },
      {
        grade: "90系 上位（S-Z / Z）",
        tireSize: "205/55R17 91V",
        wheelSpec: "17×6J +40 / 5H-114.3（M14ボルト）",
        note: "16インチとの外径差+0.75%。冬用は16インチへダウン定番",
      },
    ],
    proPoints: [
      "90系ノア・ヴォクシーの205/60R16（652.4mm）と205/55R17（657.3mm）は外径差+0.75%で互換性良好です。80系（195/65R15 / 205/55R16）とは外径が異なるため流用時は要注意です。",
      "ミニバンは重心が高くカーブで外側タイヤに強い負荷がかかるため、サイドウォールを強化した「ミニバン専用タイヤ」を選ぶとふらつきが減り寿命も伸びます。",
      "90系はホイール取付が「ボルト式（M14）」へ変更されたため、80系以前のナット式ホイールはそのまま流用できません。",
    ],
    resaleNote:
      "ノア・ヴォクシーはファミリー層からの中古需要が常に高く、5年落ちでも高水準の買取相場を維持します。購入時は残クレの金利（4〜5%台）と銀行マイカーローン（2%前後）の総利息差を必ず比べておきましょう。",
    recommendedToolHref: "/tools/loan-compare",
    recommendedToolLabel: "ノア・ヴォクシーの残クレ vs 銀行ローンを比較する",
    faqs: [
      {
        question: "80系ノア・ヴォクシーのスタッドレスを90系に流用できますか？",
        answer:
          "90系はタイヤ外径が一回り大きくなり、ホイール固定方式もナットからボルトへ変更されたため、80系用のタイヤ・ホイールセットは原則そのまま流用できません。",
      },
      {
        question: "ノア・ヴォクシーに普通車用の安いタイヤを履いても大丈夫？",
        answer:
          "サイズとロードインデックスが合っていれば車検は通りますが、ミニバンは肩減り（外側摩耗）が早いため、結果的にミニバン専用タイヤの方が長持ちしてコスパが良くなることが多いです。",
      },
    ],
  },
  {
    slug: "alphard",
    name: "アルファード・ヴェルファイア",
    modelCodes: "30系 / 40系",
    category: "Lサイズミニバン",
    seoTitle: "アルファード・ヴェルファイア タイヤ互換（17/18/19インチ）＆ローン比較",
    seoDescription:
      "アルファード・ヴェルファイア（30系/40系）の225/60R17→235/50R18外径差・車検適合・耐荷重（LI）チェックと4本交換節約額を即計算。",
    headline: "アルファード・ヴェルファイア（30/40系）タイヤ互換＆資金計画ガイド",
    lead: "車重2トン超のアルファード・ヴェルファイアで最重要となる「外径差＋ロードインデックス」の目安と、高額になりやすい大径タイヤの交換節約額を計算できます。",
    oemSizeLabel: "225/60R17 99H（30系標準）",
    altSizeLabel: "235/50R18 97V（30系SCパッケージ等）",
    minLoadIndex: "97〜99以上（40系は100以上）",
    annualTaxLabel: "43,500円/年（2.5L）",
    tireChangeScenario: "17インチ → 18インチ（上位グレード互換）",
    initialTireInput: {
      baseWidth: 225,
      baseAspect: 60,
      baseRim: 17,
      targetWidth: 235,
      targetAspect: 50,
      targetRim: 18,
      shopTirePriceYen: 28000,
      shopLaborTotalYen: 14000,
      onlineTirePriceYen: 16500,
      bringInLaborTotalYen: 16000,
    },
    gradeSizes: [
      {
        grade: "30系 標準（X / S / G / Executive Lounge）",
        tireSize: "225/60R17 99H",
        wheelSpec: "17×6.5J +33 / 5H-114.3",
        note: "乗り心地と交換コストのバランスが最良。冬タイヤ定番",
      },
      {
        grade: "30系 上位（S Cパッケージ / Z G等）",
        tireSize: "235/50R18 97V",
        wheelSpec: "18×7.5J +45 / 5H-114.3",
        note: "17インチとの外径差-1.37%。LI 97〜101（XL）推奨",
      },
      {
        grade: "40系（現行）Zグレード",
        tireSize: "225/60R18 100H",
        wheelSpec: "18×7J +40 / 5H-120（ボルト）",
        note: "PCD120へ変更されたため30系用ホイールは流用不可",
      },
      {
        grade: "40系（現行）ヴェルファイア Z Premier",
        tireSize: "225/55R19 103H XL",
        wheelSpec: "19×7J +40 / 5H-120（ボルト）",
        note: "高耐荷重XL規格必須。冬は17〜18インチへのダウンで大幅節約",
      },
    ],
    proPoints: [
      "30系の225/60R17（701.8mm）と235/50R18（692.2mm）は外径差-1.37%で定番互換です。なお40系は225/65R17・225/60R18・225/55R19へと外径が大型化しています。",
      "車両重量が2トンを超えるため、ロードインデックス不足の格安タイヤを履くと車検不適合・異常摩耗・バーストのリスクが一気に高まります。純正以上のLI（またはXL規格）が絶対条件です。",
      "18〜19インチのプレミアムタイヤはディーラーだと4本16万〜20万円以上かかりますが、ネット購入＋提携店取付なら同じ国産銘柄でも4万〜6万円以上安く交換できます。",
    ],
    resaleNote:
      "アルファードは国内屈指の超高リセール車種のため、車両価格500万〜700万円クラスでは残クレと銀行ローンの「総利息差」が50万〜80万円規模になります。契約前のローン比較が必須です。",
    recommendedToolHref: "/tools/loan-compare",
    recommendedToolLabel: "アルファードの残クレ vs 銀行ローン総利息を計算する",
    faqs: [
      {
        question: "30系アルファードのタイヤ・ホイールは40系に使えますか？",
        answer:
          "40系はPCDが114.3→120へ変更され、タイヤ外径も大きくなったため、30系用のタイヤ・ホイールは流用できません。",
      },
      {
        question: "アルファードのタイヤはどれくらいの距離で交換時期になりますか？",
        answer:
          "車重が重く特に前輪への負担が大きいため、2.5万〜3.5万km程度で交換目安を迎えるケースが多いです。こまめな空気圧チェックとローテーションが寿命を延ばします。",
      },
    ],
  },
  {
    slug: "yaris-cross",
    name: "ヤリスクロス",
    modelCodes: "MXPB10 / MXPJ10系",
    category: "コンパクトSUV",
    seoTitle: "ヤリスクロス タイヤ互換・16インチダウン車検＆ガソリンvsHV比較",
    seoDescription:
      "トヨタ ヤリスクロスの215/55R17→215/60R16・205/65R16スタッドレスインチダウン外径差と交換費用節約額を即計算。ガソリンとハイブリッドの比較も。",
    headline: "ヤリスクロス タイヤ互換・インチダウン＆燃費比較ガイド",
    lead: "ヤリスクロスの18/17インチから16インチ（205/65R16・215/60R16）へのスタッドレスダウン適合と交換費用節約額を即シミュレーションできます。",
    oemSizeLabel: "215/55R17 94V（G / Z系参考）",
    altSizeLabel: "205/65R16 95H（Xグレード純正・冬定番）",
    minLoadIndex: "94以上",
    annualTaxLabel: "30,500円/年（1.5L）",
    tireChangeScenario: "17インチ → 16インチ（スタッドレス定番ダウン）",
    initialTireInput: {
      baseWidth: 215,
      baseAspect: 55,
      baseRim: 17,
      targetWidth: 205,
      targetAspect: 65,
      targetRim: 16,
      shopTirePriceYen: 19000,
      shopLaborTotalYen: 12000,
      onlineTirePriceYen: 11000,
      bringInLaborTotalYen: 14000,
    },
    gradeSizes: [
      {
        grade: "X / G（標準16インチ仕様）",
        tireSize: "205/65R16 95H",
        wheelSpec: "16×6.5J +45 / 5H-114.3",
        note: "外径672.9mm。スタッドレスのダウン先として最安・最有力",
      },
      {
        grade: "Z / Z Adventure / GR SPORT",
        tireSize: "215/50R18 92V",
        wheelSpec: "18×7J +50 / 5H-114.3",
        note: "外径672.2mm。205/65R16と外径差わずか+0.1%で理想互換",
      },
      {
        grade: "社外17インチ運用（参考互換）",
        tireSize: "215/55R17 94V",
        wheelSpec: "17×7J +45〜50 / 5H-114.3",
        note: "外径668.3mm。18インチより乗り心地重視にしたい方に人気",
      },
    ],
    proPoints: [
      "ヤリスクロスZの18インチ（215/50R18：外径672.2mm）や215/55R17（668.3mm）から、Xグレード純正の205/65R16（672.9mm）へのインチダウンは外径差+0.7%以内と非常に優秀です。",
      "215/50R18はやや特殊でタイヤ代が高くなりがちですが、スタッドレスを205/65R16に落とすだけで4本あたり3万〜5万円の節約になります。",
      "1.5Lクラスで自動車税が安く、タイヤ代も16インチ運用なら軽自動車並みに維持しやすいコスパ優秀SUVです。",
    ],
    resaleNote:
      "ヤリスクロスはガソリン車とハイブリッド車の価格差が約35万〜40万円です。年間走行距離が5,000km以下か1万km以上かで損得が変わるため、下の燃費比較ツールで回収年数をチェックしてみてください。",
    recommendedToolHref: "/tools/fuel-compare",
    recommendedToolLabel: "ヤリスクロスのガソリン vs ハイブリッド回収年数を計算する",
    faqs: [
      {
        question: "ヤリスクロスZ（18インチ）は16インチにインチダウンできますか？",
        answer:
          "はい、下位グレード純正の205/65R16へ2インチダウン可能です。外径差も+0.1%とほぼ同一で、冬用スタッドレスのコストを大幅に下げられます。",
      },
      {
        question: "ヤリスクロスはガソリンとハイブリッドどっちがお得ですか？",
        answer:
          "年間1万km走るなら約7〜8年で車両価格差を回収でき、リセールも高いハイブリッドが有利です。近所の買い物中心（年間3,000〜5,000km）ならガソリン車も十分コスパに優れます。",
      },
    ],
  },
];

export function getCarModelBySlug(slug: string): CarModelGuide | undefined {
  return CAR_MODELS.find((c) => c.slug === slug);
}

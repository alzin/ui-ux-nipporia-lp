import type { Translations } from "./types";
import type { LocalizedPageContent } from "@/i18n/translations/types";

const ja: Translations = {
  // Header nav
  nav: {
    home: "ホーム",
    problems: "課題",
    transformation: "実績",
    visualExamples: "実績",
    services: "サービス",
    process: "進め方？",
    pricing: "料金プラン",
    contact: "お問い合わせ",
    blog: "ブログ",
    templates: "テンプレート",
    businessOverview: "事業概要",
    menu: {
      open: "メニューを開く",
      close: "メニューを閉じる",
    },
  },

  templatesPage: {
    title: "テンプレート一覧",
    subtitle: "Nipporiaが手がけたプレミアムWebサイトテンプレートをご覧ください。モダンなデザインと最新技術で制作しています。",
    viewLive: "ライブで見る",
    category: "カテゴリ",
    items: [
      {
        title: "LuxEstate — 不動産サイト",
        description: "ダークでプレミアムな高級不動産プラットフォーム。物件検索フィルター、エレガントなタイポグラフィ、深いチャコールにゴールド/ベージュのアクセントが特徴です。",
        category: "不動産",
        tags: ["HTML/CSS/JS", "ダークテーマ", "レスポンシブ", "ラグジュアリー"],
      },
      {
        title: "JSOMS — 医療ポータル リデザイン",
        description: "日本口腔外科学会の医療ポータルをプロフェッショナルにリニューアル。モダンなナビゲーションとヒーロー画像スライダーを備えたクリーンな制度的レイアウト。",
        category: "医療 / ヘルスケア",
        tags: ["HTML/CSS/JS", "ライトテーマ", "制度的", "リデザイン"],
      },
    ],
  },

  // Hero
  hero: {
    title: "プロの伴走で、\nAI・Webシステムを\n最短ルートで実用化",
    titleTagline: "要件定義・小規模PoC・本格開発まで対応",
    subtitle: "内製化で進まないプロジェクトや、\n検証だけで止まったPoCを再設計。\n確かな技術力と事業視点で、企画から\n開発・改善までゴールに向けて伴走します。",
    cta: "",
    primaryButton: "無料相談",
    secondaryButton: "実績",
    stickyConsultation: "無料相談",
    stickyPortfolio: "制作実績",
    accepting: "無料相談受付中",
    services: ["モバイルアプリ", "ウェブサイト", "AIソリューション", "UI/UXデザイン"],
  },

  heroWorkflow: {
    steps: [
      { label: "お打ち合わせ", notification: "お打ち合わせ開始", detail: "参加者：4名" },
      { label: "要件定義", notification: "要件整理完了", detail: "優先度：高" },
      { label: "UI/UX設計", notification: "デザイン案を提出", detail: "モバイル・デスクトップ対応" },
      { label: "ご確認・FB", notification: "フィードバックを反映中", detail: "コメント：3件" },
      { label: "開発", notification: "開発進行中", detail: "進捗：67%" },
      { label: "レビュー", notification: "承認済み", detail: "評価：★★★★★" },
      { label: "テスト", notification: "テスト完了", detail: "カバレッジ：94%" },
      { label: "公開", notification: "公開完了", detail: "ステータス：稼働中" },
    ],
  },

  // Problems
  problems: {
    sectionTitle: "課題と解決策",
    problemLabel: "課題",
    solutionLabel: "解決",
    items: [
      {
        problem:
          "AIやWebシステムを\n活用したいが、\n何から始めればよいかわからない…",
        solution: {
          title: "課題整理から最適な進め方を設計",
          description:
            "現状の課題や事業目標、ユーザーの導線を整理し、AI・Web・アプリ・SaaSの中から最適な解決策をご提案します。アイデアがまだ曖昧な段階でも、必要な機能や優先順位を明確にし、実行しやすい開発計画へ落とし込みます。",
        },
      },
      {
        problem:
          "作りたいサービスの\nイメージはあるが、\n実現できるか不安がある…",
        solution: {
          title: "実現可能性を見極める設計・提案",
          description:
            "ご要望をもとに、必要な機能、UXフロー、技術構成を整理し、無理のない形で実現可能性を検証します。MVPやPoCの設計にも対応し、最初に何をどこまで作るべきかを明確にすることで、開発リスクを抑えます。",
        },
      },
      {
        problem:
          "初期費用を抑えながら、\n効果のある\nシステムを作りたい…",
        solution: {
          title: "段階的に始められる費用設計",
          description:
            "必要な機能を優先度ごとに整理し、小規模な開発から段階的に拡張できる進め方をご提案します。初期投資を抑えつつ、公開後の改善や機能追加を見据えた構成にすることで、無理なく事業成長につなげます。",
        },
      },
    ],
  },

  // Transformation
  transformation: {
    sectionTitle: "導入企業の実績",
    before: "導入前",
    after: "導入後",
    metrics: {
      monthlyLeads: "月間リード数",
      acquisitionCost: "顧客獲得コスト",
      conversionRate: "コンバージョン率",
      digitalChannels: "デジタルチャネル数",
      automationRate: "業務自動化率",
    },
  },

  // Visual Transformation
  visualTransformation: {
    sectionTitle: "実績",
    description: "これまでの制作実績をご紹介します",
    prevProject: "前の実績",
    nextProject: "次の実績",
    laptop: "PC",
    phone: "Phone",
    viewLiveSite: "サイトを見る",
    loadingPreview: "プレビューを読み込んでいます...",
    desktopPreview: "PCプレビュー",
    mobilePreview: "スマートフォンプレビュー",
  },

  // Projects
  projects: [
    {
      description:
        "プロフェッショナルなサービスと専門知識を紹介する、クリーンでモダンなデザインのウェブサイト。",
      tags: ["コーポレート", "レスポンシブ", "Next.js"],
    },
    {
      description:
        "日本での生活や機会をサポートする総合プラットフォーム。豊富なコンテンツとリソースを提供。",
      tags: ["プラットフォーム", "多言語対応", "コンテンツ"],
    },
    {
      description:
        "モダンなインターフェースを持つ革新的な日本語プラットフォーム。すべてのデバイスでシームレスな体験を提供。",
      tags: ["UI/UXデザイン", "イノベーション", "SEO"],
    },
  ],

  // Services
  services: {
    sectionTitle: "提供サービス",
    items: [
      {
        title: "UI/UXデザイン",
        description:
          "ユーザー体験を重視した美しく使いやすいデザインで、訪問者を顧客に変えます。",
      },
      {
        title: "モバイルアプリ開発",
        description:
          "iOS・Android向けに、高速で使いやすいモバイルアプリを設計・開発します。",
      },
      {
        title: "SaaSアプリケーション開発",
        description:
          "サブスクリプション運用、管理ダッシュボード、マルチテナント構成に対応したSaaSを構築します。",
      },
      {
        title: "AIソリューション",
        description:
          "業務効率を高める自動化やチャットアシスタントなど、実用的なAI機能を導入します。",
      },
      {
        title: "デジタルマーケティング",
        description:
          "検索・SNS・コンテンツ施策を組み合わせ、見込み顧客の獲得につながる施策を実行します。",
      },
      {
        title: "SEO最適化",
        description:
          "検索エンジンでの上位表示を実現し、オーガニックトラフィックを大幅に向上させます。",
      },
      {
        title: "Google広告運用",
        description:
          "効果的な広告キャンペーンを設計・運用し、即効性のある集客を実現します。",
      },
      {
        title: "ブログ運用",
        description:
          "月次でプロフェッショナルなブログ記事を作成・公開し、継続的な集客を実現します。",
      },
      {
        title: "保守・改善",
        description:
          "納品後も継続的なサポートで、新機能追加や改善要望に迅速に対応します。",
      },
    ],
  },

  // Process
  process: {
    sectionTitle: "進め方",
    steps: [
      {
        title: "無料相談・ヒアリング",
        description:
          "現状の課題やご要望、目標をお伺いし、プロジェクトの方向性を整理します。",
      },
      {
        title: "課題整理・ご提案",
        description:
          "必要な機能や施策を整理したうえで、進め方・スケジュール・お見積もりをご提示します。",
      },
      {
        title: "設計・デザイン・開発",
        description:
          "要件に沿って、Webサイト・アプリ・SaaS・AI機能の設計、デザイン、開発を進めます。",
      },
      {
        title: "公開・運用改善",
        description:
          "公開後も、保守・分析・改善提案を通じて、継続的な成果向上を支援します。",
      },
    ],
  },

  // Pricing
  pricing: {
    sectionTitle: "プラン & 料金",
    sectionDescription:
      "開発プロジェクトから継続的な運用まで、ワンストップでお客様のデジタル成長をサポートします",
    websiteDev: {
      title: "プロジェクト開発",
      description:
        "ウェブサイト・アプリ・SaaS・AIソリューションの企画から実装・デプロイまで一貫対応",
      priceLabel: "料金",
      priceNote: "プロジェクトの複雑さにより変動",
      durationLabel: "制作期間",
      duration: "1〜3ヶ月",
      durationNote: "プロジェクトの規模により調整",
      includedLabel: "含まれるサービス",
      includedItems: [
        "UI/UXデザイン",
        "フロントエンド・バックエンド開発",
        "テスト・品質保証",
        "デプロイメント・運用引き継ぎ",
      ],
      ctaText: "お申し込み",
    },
    monthlyPlansTitle: "月額サポートプラン",
    monthlyPlansDescription: "継続的な改善と成長をサポート",
    popularBadge: "✨ 人気プラン ✨",
    plans: [
      {
        description:
          "プロジェクト納品後の基本的な保守・運用サポート。安定した運営を実現",
        features: [
          "バグ修正対応",
          "アップタイムモニタリング",
          "Google広告サポート（基本）",
          "月2件のコンテンツ・機能追加",
          "月2件のブログ記事作成",
          "SEO基本サポート",
          "最大4件の変更リクエスト対応",
          "パフォーマンス改善",
          "SLA/レスポンスタイム: 48時間",
        ],
        ctaText: "お申し込み",
      },
      {
        description:
          "継続的な改善と成長を目指すビジネスに最適。より充実したサポートを提供",
        features: [
          "Basicプランの全機能",
          "Google広告サポート（中級）",
          "月4件のコンテンツ・機能追加",
          "月4件のブログ記事作成",
          "SEO中級サポート",
          "最大6件の変更リクエスト対応",
          "UI/UXエンハンスメント",
          "SLA/レスポンスタイム: 24時間",
        ],
        ctaText: "お申し込み",
      },
      {
        description:
          "大規模な運用と戦略的成長をサポート。専任チームによる包括的なサービス",
        features: [
          "Growthプランの全機能",
          "Google広告サポート（上級）",
          "SEO上級サポート",
          "無制限の変更リクエスト対応",
          "新機能実装（LiveChat等）",
          "SNSマーケティングサポート",
          "戦略的成長コンサルティング",
          "24/7サポート",
          "専任PM配置",
          "SLA/レスポンスタイム: 2時間",
        ],
        ctaText: "お問い合わせ",
      },
    ],
    customizePlan: {
      title: "またはカスタムプランを作成しましょう！",
      description: "あなたの目標に合ったプランをカスタマイズするためにお問い合わせください",
      ctaText: "お問い合わせ",
    },
  },

  // CTA / Contact
  contact: {
    sectionTitle: "ご相談・お見積りフォーム",
    sectionDescription:
      "課題やご要望をお伺いしたうえで、最適な進め方や必要な施策をご提案します。",
    companyLabel: "会社名",
    nameLabel: "お名前",
    emailLabel: "メールアドレス",
    websiteLabel: "WebサイトURL（任意）",
    messageLabel: "お問い合わせ内容",
    submitButton: "送信する",
    submitting: "送信中...",
  },

  // Form handler messages
  form: {
    sendingTitle: "送信しています...",
    sendingMessage: "そのままお待ちください。",
    successTitle: "送信が完了しました",
    successMessage:
      "メールを送信しました。<br />確認メールをお送りしましたので、<br />ご確認ください。",
    errorTitle: "エラー発生！",
    errorMessage: "送信中にエラーが発生しました",
    serverError: "サーバーエラーが発生しました。もう一度お試しください。",
  },

  // Footer
  footer: {
    tagline:
      "事業成長につながるAI ・ Web・アプリ・SaaS開発を、戦略設計から運用改善まで一貫支援",
    quickLinks: "クイックリンク",
    quickLinkItems: {
      services: "サービス",
      pricing: "料金プラン",
      transformation: "変革事例",
      blog: "ブログ",
      contact: "お問い合わせ",
    },
    legalTitle: "法的情報",
    legalItems: {
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      commerce: "特定商取引法に基づく表記",
    },
  },
  languageSwitcher: {
    switcher: "言語切替",
    selectLanguage: "言語を選択",
    switchTo: "切り替え",
    options: {
      ja: "日本語",
      en: "English",
      ar: "العربية",
    },
  },
  blogUi: {
    allBlogsTitle: "ブログ一覧",
    allBlogsAria: "すべてのブログ記事",
    blogPost: "ブログ記事",
    untitled: "無題",
    noDescription: "説明はありません",
    noDate: "日付なし",
    noTags: "タグなし",
    blogImage: "ブログ画像",
    readPost: "ブログ記事を読む",
    tableOfContents: "目次",
  },
  requirementsSheet: {
    tag: "無料テンプレート",
    title: "要件整理シート",
    description:
      "開発会社へのご相談前に、課題・利用者・必要な機能・希望時期・予算感などを整理できるテンプレートです。下のプレビューで内容を確認し、ダウンロードしてご利用ください。",
    viewOnly: "閲覧専用",
    viewOnlyNote:
      "このプレビューは閲覧専用です。文書の内容の編集・コピーはできません。ご記入にはダウンロードしたファイルをご利用ください。",
    downloadButton: "ダウンロードする",
    pageLabel: "ページ",
    previous: "前へ",
    next: "次へ",
    zoomIn: "拡大",
    zoomOut: "縮小",
    modal: {
      emailLabel: "メールアドレス",
      emailPlaceholder: "you@example.com",
      submit: "ダウンロード",
      submitting: "送信中…",
      cancel: "キャンセル",
      privacyNote:
        "入力された情報はプライバシーポリシーに基づき適切に管理され、営業目的で第三者に提供されることはありません。",
      successTitle: "ダウンロードを開始しました",
      successMessage:
        "ファイルが自動的にダウンロードされます。開始されない場合は再度お試しください。",
      errorMessage:
        "送信に失敗しました。時間をおいて再度お試しください。",
      invalidEmail: "有効なメールアドレスを入力してください。",
      close: "閉じる",
    },
  },
  businessOverview: {
    pageTitle: "事業概要",
    heroDescription:
      "2024年4月に埼玉県で始めたスタジオです。ゲーム、AI、Web、モバイルアプリ、デジタルマーケティング、ドローンとロボットのソフトウェアを、企画から公開後の改善まで少人数のチームで手がけています。",
    breadcrumbHome: "トップ",
    breadcrumbBusinessOverview: "事業概要",
    companyName: { label: "事業者名", value: "Nipporia" },
    established: { label: "設立", value: "2024年4月" },
    capital: { label: "資本金", value: "" },
    representative: { label: "代表者", value: "アルジンムハンマドガイス" },
    employees: { label: "社員数", value: "" },
    business: {
      label: "事業内容",
      values: [
        "ゲーム開発",
        "AIの活用・開発（AIエージェント、業務の自動化、生成AIの組み込み）",
        "Webサイト・Webアプリの制作（3D・インタラクティブな表現を含む）",
        "モバイルアプリ開発（iOS・Android）",
        "デジタルマーケティング（SEO、広告運用、コンテンツ）",
        "ドローン向けソフトウェア開発",
        "ロボット向けソフトウェア開発",
      ],
    },
    address: {
      label: "本社所在地",
      postalCode: "〒346-0003",
      value: "埼玉県久喜市久喜中央1丁目9番4-902号",
    },
  },
  notFoundPage: {
    message: "お探しのページが見つかりませんでした。",
    backHome: "ホームに戻る",
  },
};

export const jaPageContent: LocalizedPageContent = {
  layout: {
    titleDefault:
      "Nipporia｜ゲーム・AI・Web・アプリ・集客・ドローン・ロボットのスタジオ",
    titleTemplate: "%s | Nipporia",
    description:
      "Nipporiaは、ゲーム開発、AIエージェントと生成AIの活用、3Dを含むWeb制作、モバイルアプリ開発、デジタルマーケティング、ドローンとロボットのソフトウェア開発を手がける日本のスタジオです。",
    applicationName: "Nipporia",
    keywords: [
      "ゲーム開発",
      "AI開発",
      "生成AI",
      "Web制作",
      "モバイルアプリ開発",
      "デジタルマーケティング",
      "ドローン ソフトウェア開発",
      "ロボット ソフトウェア開発",
      "Next.js",
    ],
    ogTitle: "Nipporia｜ゲーム・AI・Web・アプリ・集客・ドローン・ロボットのスタジオ",
    ogDescription:
      "ゲーム、AI、Web、アプリ、デジタルマーケティング、ドローンとロボットのソフトウェア。企画から公開後の改善まで、少人数のチームで手がけています。",
    ogImageAlt: "NipporiaのOG画像",
  },
  notFound: {
    title: "404 - ページが見つかりません",
    description:
      "お探しのページは見つかりませんでした。ホームページをご確認ください。",
  },
  blogs: {
    title: "ブログ一覧",
    description: "当サイトのブログ記事を一覧でご覧いただけます。",
  },
  missingBlog: {
    title: "記事が見つかりません",
    description: "指定されたブログ記事は存在しません。",
  },
  templates: {
    title: "テンプレート",
    description: "Nipporiaが制作したプレミアムWebサイトテンプレートをご覧ください。モダンなデザインと最新技術。",
  },
  businessOverview: {
    metadataTitle: "事業概要",
    metadataDescription: "Nipporiaの事業概要。ゲーム、AI、Web、モバイルアプリ、デジタルマーケティング、ドローンとロボットのソフトウェア開発を手がけています。",
  },
  privacyPolicy: {
    metadataTitle: "プライバシーポリシー",
    metadataDescription: "Nipporiaのプライバシーポリシーについてご説明します。",
    pageTitle: "プライバシーポリシー",
    sections: [
      {
        title: "1. 個人情報の収集について",
        paragraphs: [
          "当サイトでは、お問い合わせフォームをご利用いただく際に、お名前、メールアドレス、会社名等の個人情報をご入力いただいております。これらの情報は、お問い合わせへの対応およびサービスの提供のために使用いたします。",
        ],
      },
      {
        title: "2. 個人情報の利用目的",
        paragraphs: ["収集した個人情報は、以下の目的で利用いたします："],
        listItems: [
          "お問い合わせへの回答",
          "サービスの提供・改善",
          "新サービスや更新情報のご案内",
          "契約・請求に関するご連絡",
        ],
      },
      {
        title: "3. 個人情報の第三者提供",
        paragraphs: [
          "当社は、法令に基づく場合を除き、お客様の同意なく個人情報を第三者に提供することはありません。ただし、業務委託先に対して必要な範囲で提供する場合があります。",
        ],
      },
      {
        title: "4. 個人情報の管理",
        paragraphs: [
          "当社は、お客様の個人情報を正確かつ最新の状態に保ち、不正アクセス・紛失・破損・改ざん・漏洩などを防止するため、セキュリティシステムの維持・管理体制の整備等、必要な措置を講じます。",
        ],
      },
      {
        title: "5. Cookieの使用について",
        paragraphs: [
          "当サイトでは、ユーザー体験の向上およびアクセス解析のためにCookieを使用しています。ブラウザの設定によりCookieを無効にすることも可能ですが、一部のサービスが正常に機能しない場合があります。",
        ],
      },
      {
        title: "6. お問い合わせ窓口",
        paragraphs: [
          "個人情報の取扱いに関するお問い合わせは、当サイトのお問い合わせフォームよりご連絡ください。",
        ],
      },
      {
        title: "7. プライバシーポリシーの変更",
        paragraphs: [
          "当社は、必要に応じて本プライバシーポリシーを変更することがあります。変更後のプライバシーポリシーは、当サイトに掲載した時点から効力を生じるものとします。",
        ],
      },
    ],
    establishedDate: "制定日：2025年1月1日",
    updatedDate: "最終更新日：2025年2月1日",
  },
  termsOfService: {
    metadataTitle: "利用規約",
    metadataDescription: "Nipporiaのサービス利用規約についてご説明します。",
    pageTitle: "利用規約",
    sections: [
      {
        title: "第1条（適用）",
        paragraphs: [
          "本規約は、当社が提供するすべてのサービス（以下「本サービス」といいます）の利用条件を定めるものです。ユーザーの皆様には、本規約に従って本サービスをご利用いただきます。",
        ],
      },
      {
        title: "第2条（サービス内容）",
        paragraphs: ["当社は以下のサービスを提供します："],
        listItems: [
          "ゲームの企画・開発",
          "AIの活用・開発（AIエージェント、業務の自動化、生成AIの組み込み）",
          "Webサイト・Webアプリの企画・デザイン・開発",
          "モバイルアプリの開発",
          "デジタルマーケティング（SEO、広告運用、コンテンツ）",
          "ドローン・ロボット向けソフトウェアの開発",
          "保守・運用サポート",
          "その他付随するサービス",
        ],
      },
      {
        title: "第3条（契約の成立）",
        paragraphs: [
          "サービス契約は、お客様からのお申し込みに対し、当社が承諾の意思表示をした時点で成立するものとします。契約内容は、別途締結する個別契約書または見積書に記載された内容に従います。",
        ],
      },
      {
        title: "第4条（料金および支払い）",
        paragraphs: [
          "サービス料金は、個別契約書または見積書に記載された金額とします。支払い条件は以下の通りです：",
        ],
        listItems: [
          "初期制作費用：契約時に50%、納品時に50%",
          "月額サポート費用：毎月末締め、翌月末払い",
          "支払い方法：銀行振込またはクレジットカード決済",
        ],
      },
      {
        title: "第5条（禁止事項）",
        paragraphs: [
          "ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません：",
        ],
        listItems: [
          "法令または公序良俗に違反する行為",
          "当社または第三者の知的財産権を侵害する行為",
          "当社のサービス運営を妨害する行為",
          "虚偽の情報を提供する行為",
          "その他、当社が不適切と判断する行為",
        ],
      },
      {
        title: "第6条（知的財産権）",
        paragraphs: [
          "本サービスにより制作された成果物の著作権は、料金の全額支払い完了後にお客様に帰属します。ただし、当社が独自に開発したプログラムやライブラリについては、当社に帰属するものとします。",
        ],
      },
      {
        title: "第7条（免責事項）",
        paragraphs: [
          "当社は、本サービスに関して、その完全性、正確性、確実性、有用性等について、いかなる保証も行いません。また、お客様が本サービスを利用したことにより生じた損害について、当社の故意または重大な過失による場合を除き、責任を負いません。",
        ],
      },
      {
        title: "第8条（契約の解除）",
        paragraphs: [
          "当社は、お客様が本規約に違反した場合、事前の通知なく契約を解除することができます。この場合、既に支払われた料金の返金は行いません。",
        ],
      },
      {
        title: "第9条（規約の変更）",
        paragraphs: [
          "当社は、必要と判断した場合には、ユーザーに通知することなく本規約を変更することができるものとします。変更後の規約は、当サイトに掲載した時点から効力を生じるものとします。",
        ],
      },
      {
        title: "第10条（準拠法・管轄裁判所）",
        paragraphs: [
          "本規約の解釈にあたっては、日本法を準拠法とします。本サービスに関して紛争が生じた場合には、東京地方裁判所を第一審の専属的合意管轄裁判所とします。",
        ],
      },
    ],
    establishedDate: "制定日：2025年1月1日",
    updatedDate: "最終更新日：2026年12月1日",
  },
  commerceDisclosure: {
    metadataTitle: "特定商取引法に基づく表記",
    metadataDescription: "特定商取引法に基づく表記についてご説明します。",
    pageTitle: "特定商取引法に基づく表記",
    rows: [
      { label: "販売事業者名", lines: ["Nipporia（ニッポリア）"] },
      { label: "代表者", lines: ["アルジンムハンマドガイス"] },
      {
        label: "所在地",
        lines: ["埼玉県久喜市久喜中央1丁目9番4-902号"],
      },
      { label: "電話番号", lines: ["(+81) 070-8905-8857"] },
      { label: "メールアドレス", lines: ["info@nipporia.com"] },
      {
        label: "サービス提供価格",
        lines: [
          "【初期制作費用】",
          "¥1,000,000〜¥3,000,000（税込）",
          "【月額サポート費用】",
          "Basic: ¥250,000/月（税込）",
          "Growth: ¥350,000/月（税込）",
          "Enterprise: ¥500,000/月（税込）",
          "【Website Care（LP向け保守プラン）】",
          "US$199/月",
          "【ゲーム・AI・ドローン・ロボットなどのソフトウェア開発】",
          "内容に応じて個別にお見積りします（見積書に税込金額を記載）",
        ],
      },
      {
        label: "サービス提供価格以外に必要な費用",
        listItems: [
          "ドメイン取得・維持費用（実費）",
          "サーバー利用料（実費）",
          "外部サービス利用料（実費）",
          "銀行振込手数料（お客様負担）",
        ],
      },
      {
        label: "支払方法",
        listItems: ["銀行振込", "クレジットカード決済（Stripe）"],
      },
      {
        label: "支払時期",
        lines: [
          "【初期制作費用】",
          "契約時に50%、納品時に50%",
          "【月額サポート費用】",
          "毎月末締め、翌月末払い",
        ],
      },
      {
        label: "サービス提供時期",
        lines: [
          "契約成立後、別途定める納期までに提供いたします。",
          "通常、初期制作は1〜3ヶ月程度を要します。",
        ],
      },
      {
        label: "返品・キャンセルについて",
        lines: [
          "【制作開始前】",
          "契約締結後7日以内であれば、全額返金いたします。",
          "【制作開始後】",
          "制作進捗に応じた費用をご請求いたします。",
          "【月額サポート】",
          "解約希望月の前月末までにお申し出ください。",
        ],
      },
      {
        label: "動作環境",
        lines: ["【推奨ブラウザ】"],
        listItems: [
          "Google Chrome（最新版）",
          "Safari（最新版）",
          "Firefox（最新版）",
          "Microsoft Edge（最新版）",
        ],
        linesAfter: ["アプリや機器向けのソフトウェアは、契約時に対応する環境を定めます。"],
      },
    ],
    establishedDate: "制定日：2025年1月1日",
    updatedDate: "最終更新日：2026年12月1日",
  },
};

export default ja;

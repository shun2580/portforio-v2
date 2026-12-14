import type { CareerEntry } from './types';

export const careerData: CareerEntry[] = [
  {
    company: '自治体向けのふるさと納税管理システムを提供する企業',
    period: '2023年5月 〜 現在',
    role: 'バックエンドエンジニア',
    description:
      'PHP / Laravel を主軸に、ふるさと納税ポータルサイトと管理 CMS の開発・保守を担当。\n決済機能の追加や不正検知サービスの導入も手がける。',
    highlights: [
      '入社直後に他社サービスとの OEM 連携機能をほぼ1人でリリース',
      'Next.js＋Laravel の BFF 構成での新規サイト開発',
      'ECS＋Laravel へのリアーキテクチャ',
    ],
  },
  {
    company: 'ITインフラ企業',
    period: '2020年1月 〜 2023年4月',
    role: 'インフラエンジニア（客先常駐・監視チームリーダー）',
    description:
      '客先常駐で、AWS / GCP 環境やデータセンターのサーバ・ネットワークの運用監視に従事し、8名チームのリーダーを担当。\n使用技術：Linux / AWS / GCP / MySQL / Datadog / Zabbix / Grafana',
    highlights: [
      'ログ・リソース監視、障害一次対応・エスカレーション',
      '既存 Slack Bot（GAS）の改修・保守',
      'Vue.js を用いた社内教育システム開発への参画（のち保守・機能追加）',
    ],
  },
  {
    company: 'ドラッグストアチェーン',
    period: '2016年4月 〜 2019年12月',
    role: '店長（薬局店舗経営・管理）',
    description:
      '2017年5月より店長として、約27名のスタッフが働く薬局店舗の運営を担当。',
    highlights: ['シフト管理・人件費の調整・定期面談など、チームの運営に携わった'],
  },
];

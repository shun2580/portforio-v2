import type { CareerEntry } from './types';

export const careerData: CareerEntry[] = [
  {
    company: '自治体向けのふるさと納税管理システムを提供する企業',
    period: '2023年5月 〜 現在',
    role: 'バックエンドエンジニア',
    description:
      'PHP / Laravel を主軸に、ふるさと納税ポータルサイトと管理 CMS の開発・保守を担当。入社直後に他社サービスとの OEM 連携機能をほぼ1人でリリースし、その後は ECS＋Laravel へのリアーキテクチャ、Next.js＋Laravel の BFF 構成での新規サイト開発、決済機能の追加や不正検知サービスの導入、二段階認証の実装と AI のセキュリティ診断にもとづく脆弱性対応、運用者が自分で復旧できる連携の仕様設計などを手がける。DevContainer などを提案・導入して開発環境を標準化し、GitLab CI の Pint / PHPStan ジョブを作成（全プロジェクトへの展開は上長）。',
  },
  {
    company: 'ITインフラ企業',
    period: '2020年1月 〜 2023年4月',
    role: 'インフラエンジニア（客先常駐・監視チームリーダー）',
    description:
      '客先常駐で、AWS / GCP 環境やデータセンターのサーバ・ネットワークの運用監視に従事し、8名チームのリーダーを担当。ログ・リソース監視、障害一次対応・エスカレーションのほか、既存 Slack Bot（GAS）の改修・保守や、Vue.js を用いた社内教育システム開発への参画（のち保守・機能追加）を担当。使用技術：Linux / AWS / GCP / MySQL / Datadog / Zabbix / Grafana。',
  },
  {
    company: 'ドラッグストアチェーン',
    period: '2016年4月 〜 2019年12月',
    role: '店長（薬局店舗経営・管理）',
    description:
      '2017年5月より店長として、約27名のスタッフが働く薬局店舗の運営を担当。シフト管理・人件費の調整・定期面談など、チームの運営に携わった。',
  },
];

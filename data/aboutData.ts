import type { AboutContent } from './types';

export const aboutData: AboutContent = {
  lead: '自治体向けのふるさと納税管理システムを提供する企業で、PHP / Laravel のバックエンドエンジニアとして、ふるさと納税ポータルサイトと管理 CMS の開発・保守を担当。',
  strengths: [
    {
      title: '性能改善',
      text: '計測用のログを入れて原因を調べ、インデックスや読み込み方を見直した',
    },
    {
      title: '失敗に強い連携処理',
      text: '一部のデータに不備があっても全体を止めない取り込みを実装。障害時に運用者が自分で復旧できる連携の仕様を設計',
    },
    {
      title: 'レガシーからの移行と設計',
      text: 'レガシーな PHP フレームワーク（Ethna）から ECS＋Laravel へのリアーキテクチャで、担当機能の移行、外部 API 呼び出しのクライアント層の新設を担当',
    },
  ],
};

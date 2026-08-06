const milestones = [
  {
    status: '已完成核心',
    title: 'Web 產品工作流',
    description: '市集、商品、成交、成本、分析、報告與團隊權限已進入完整測試與上架準備。',
  },
  {
    status: '目前優先',
    title: 'iOS 與 Android 訂閱',
    description: '帳號綁定與跨平台權限規則已建立，商店設定、原生介接與 sandbox 生命週期仍在準備。',
  },
  {
    status: '稍後開放',
    title: 'Web 定期訂閱',
    description: 'Web 付款將使用綠界並延後推出；不影響原生訂閱使用者登入 Web 使用同級功能。',
  },
];

export default function LaunchStatus() {
  return (
    <section id="roadmap" className="section-band section-ink">
      <div className="container-page roadmap-layout">
        <div className="roadmap-intro">
          <p className="eyebrow eyebrow-light">RELEASE READINESS</p>
          <h2>產品不是概念稿，<br />但正式發布仍要通過每一道驗證。</h2>
          <p>
            Féria 目前仍未正式對外收費。我們會先完成商店、權限、復原、取消與跨平台測試，
            再開放真實訂閱。
          </p>
        </div>

        <ol className="roadmap-list">
          {milestones.map((milestone, index) => (
            <li key={milestone.title}>
              <span className="roadmap-number">0{index + 1}</span>
              <div>
                <p className="roadmap-status">{milestone.status}</p>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

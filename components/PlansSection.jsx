const plans = [
  {
    name: 'Free',
    role: '開始記錄',
    description: '讓一個小品牌可以真的完成日常出攤，不只是短期試用。',
    features: ['市集與商品管理', '快速成交與成本紀錄', '基本雲端同步', '有限的週／月結算摘要'],
  },
  {
    name: 'Pro',
    role: '站穩腳步',
    description: '給想看懂市集與商品表現、開始建立決策節奏的品牌主。',
    features: ['單場分析與復盤', '跨場與商品分析', '行動建議與趨勢', '完整報告與設計版 PDF'],
    featured: true,
  },
  {
    name: 'Team',
    role: '一起營運',
    description: '給已有夥伴協助現場記錄、需要清楚角色與共同工作流的品牌。',
    features: ['包含 Pro 能力', '員工與 Manager 角色', '團隊協作流程', '銷售照片證據能力'],
  },
];

export default function PlansSection() {
  return (
    <section id="plans" className="section-band section-white">
      <div className="container-page">
        <div className="section-heading centered-heading">
          <p className="eyebrow">SUBSCRIPTION DIRECTION</p>
          <h2>從記錄、理解，到一起營運。</h2>
          <p>正式價格與商店訂閱仍在發布準備中。現在先公開每個方案要解決的問題。</p>
        </div>

        <div className="plan-grid">
          {plans.map((plan) => (
            <article key={plan.name} className={plan.featured ? 'plan-card plan-featured' : 'plan-card'}>
              <div className="plan-head">
                <span>{plan.role}</span>
                <h3>{plan.name}</h3>
              </div>
              <p>{plan.description}</p>
              <ul>
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="plan-status">訂閱方案準備中</div>
            </article>
          ))}
        </div>

        <p className="plan-note">
          訂閱會綁定 Féria 帳號，而不是單一裝置。完成商店與伺服器驗證後，
          在 iOS 訂閱的同級權限也能登入 Android 與 Web 使用，反之亦然。
        </p>
      </div>
    </section>
  );
}

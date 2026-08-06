const outcomes = [
  ['01', '現場先記得下來', '快速記錄成交、互動與市集狀態，網路不穩時也能先保留在裝置中。'],
  ['02', '收攤後看得明白', '把營收、成本、商品表現與資料完整度整理在同一個工作流程。'],
  ['03', '下一場更有方向', '用可解釋的分析與建議判斷市場是否值得再參加、商品該如何準備。'],
];

export default function ProblemSection() {
  return (
    <section id="product" className="section-band section-white">
      <div className="container-page">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">WHY FÉRIA</p>
            <h2>不是多一套記帳工具，<br />而是完整的出攤工作流。</h2>
          </div>
          <p>
            市集品牌需要的不只是總營收。場次是否適合、商品是否值得補貨、成本是否正在吃掉成果，
            都必須建立在平常願意持續記錄的資料上。
          </p>
        </div>

        <div className="outcome-grid">
          {outcomes.map(([number, title, description]) => (
            <article key={number} className="outcome-item">
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

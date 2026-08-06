import AppPreview from './AppPreview';

const recordFeatures = [
  '市集場次、攤費、租借與抽成',
  '商品、價格、成本、庫存與分類',
  '快速成交、手動總額與互動紀錄',
  '文字資料雲端同步與本機離線暫存',
];

const decisionFeatures = [
  '單場基本分析與復盤',
  '跨場市集比較與再參加建議',
  '商品排行、補貨與成本壓力提示',
  '週／月結算報告與設計版 PDF',
];

export default function FeaturePreview() {
  return (
    <section id="features" className="section-band section-mist">
      <div className="container-page feature-stack">
        <div className="feature-row">
          <div className="feature-copy">
            <p className="eyebrow">01 / RECORD</p>
            <h2>忙碌現場，先把重要的事記下來。</h2>
            <p>
              Free 版本保留最核心、最實用的市集營運紀錄，不用先付費才能完成一場出攤。
              照片與其他高成本能力則依方案與正式開放狀態提供。
            </p>
            <ul className="feature-list">
              {recordFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
          <AppPreview
            src="/screenshots/feria-home-desktop.png"
            alt="Féria 今日首頁，顯示進行中的市集與近期場次"
            caption="最新版公開展示資料，不含真實品牌或客戶資訊。"
          />
        </div>

        <div className="feature-row feature-row-reverse">
          <div className="feature-copy">
            <p className="eyebrow">02 / UNDERSTAND</p>
            <h2>付費的價值，是幫你做出下一個決定。</h2>
            <p>
              Pro 與 Team 聚焦決策價值，不只是增加圖表。分析會同時說明資料可靠度；
              當紀錄不足時，Féria 會誠實限制結論，而不是製造看似精準的答案。
            </p>
            <ul className="feature-list">
              {decisionFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
          <AppPreview
            src="/screenshots/feria-analytics-desktop.png"
            alt="Féria 分析頁，顯示資料可靠度與市集行動建議"
            caption="分析建議會隨資料完整度調整信心與可用範圍。"
          />
        </div>
      </div>
    </section>
  );
}

const latestPosts = [
  {
    title: '打造暗黑模式博客页动作感动效',
    date: '5 月 8 日',
    reading: '6 分钟',
  },
  {
    title: '用 CSS 变量实现可定制配色系统',
    date: '5 月 5 日',
    reading: '8 分钟',
  },
  {
    title: '高保真图表与数据可视化展示',
    date: '5 月 1 日',
    reading: '7 分钟',
  },
];

function LatestPosts() {
  return (
    <section className="section-card">
      <div className="section-head">
        <span className="section-label">最新发布</span>
        <h2>持续更新你的技术博客</h2>
      </div>
      <div className="latest-list">
        {latestPosts.map((post) => (
          <article key={post.title} className="latest-item">
            <div>
              <h3>{post.title}</h3>
              <p>{post.date} · {post.reading}</p>
            </div>
            <button className="icon-btn">→</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LatestPosts;

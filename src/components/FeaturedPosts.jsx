const featuredPosts = [
  {
    title: 'React 18 视觉交互新体验',
    category: 'React',
    summary: '用动画与卡片布局展示你的项目，让访客沉浸在高质量页面中。',
    tag: '交互设计',
  },
  {
    title: 'Tailwind 以外的纯 CSS 炫酷风',
    category: 'CSS',
    summary: '通过渐变、玻璃质感与微交互，打造现代网页视觉。',
    tag: '视觉特效',
  },
  {
    title: '博客首页的内容架构最佳实践',
    category: '前端架构',
    summary: '分类、侧边栏与推荐模块，让用户快速找到核心信息。',
    tag: '页面体验',
  },
];

function FeaturedPosts() {
  return (
    <section className="section-card glow-section">
      <div className="section-head">
        <span className="section-label">专题推荐</span>
        <h2>本周精选文章</h2>
      </div>
      <div className="card-grid">
        {featuredPosts.map((post) => (
          <article key={post.title} className="feature-card">
            <div className="feature-top">
              <span>{post.category}</span>
              <strong>{post.tag}</strong>
            </div>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
            <button className="link-btn">立即阅读 →</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedPosts;

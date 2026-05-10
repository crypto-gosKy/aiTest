function Sidebar() {
  return (
    <section className="sidebar-card">
      <div className="author-panel">
        <div className="author-avatar">小刘</div>
        <div>
          <p className="small-label">作者</p>
          <h3>小刘的前端笔记</h3>
          <p>专注于 React、交互设计与页面性能优化，用真实项目案例讲解前端实现。 </p>
        </div>
      </div>
      <div className="stats-grid">
        <div>
          <strong>158</strong>
          <p>文章</p>
        </div>
        <div>
          <strong>12K</strong>
          <p>阅读量</p>
        </div>
        <div>
          <strong>90%</strong>
          <p>读者满意度</p>
        </div>
      </div>
      <div className="sidebar-section">
        <p className="small-label">分类</p>
        <ul>
          <li>React 技术</li>
          <li>UI / UX</li>
          <li>CSS 动画</li>
          <li>性能优化</li>
        </ul>
      </div>
    </section>
  );
}

export default Sidebar;

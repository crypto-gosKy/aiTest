function Hero() {
  return (
    <section className="hero-block">
      <div className="hero-copy">
        <p className="eyebrow">前端博客 · 创意设计</p>
        <h1>用 React 打造你的专属技术主页</h1>
        <p className="hero-description">
          结合炫酷视觉、动态卡片与模块化布局，展示最新文章、专题推荐和创作者故事。
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary">查看最新文章</button>
          <button className="btn btn-secondary">订阅更新</button>
        </div>
      </div>
      <div className="hero-widgets">
        <div className="widget widget-glow">
          <span>9.8</span>
          <p>内容热度</p>
        </div>
        <div className="widget widget-glow">
          <span>12</span>
          <p>热门专题</p>
        </div>
        <div className="widget widget-glow">
          <span>24/7</span>
          <p>设计灵感</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;

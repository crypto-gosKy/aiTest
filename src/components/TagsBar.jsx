const tags = ['React', '前端', '交互设计', 'UI 动画', '博客架构', '性能优化', '组件化'];

function TagsBar() {
  return (
    <section className="sidebar-card tags-card">
      <p className="small-label">热门标签</p>
      <div className="tags-wrap">
        {tags.map((tag) => (
          <button key={tag} className="tag-pill">
            #{tag}
          </button>
        ))}
      </div>
    </section>
  );
}

export default TagsBar;

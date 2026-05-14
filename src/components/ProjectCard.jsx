function ProjectCard({ project, onClick }) {
    // Цвета фона по категориям
    const bgColorMap = {
        'tv': '#EFF6FF',
        'press': '#F0FDF4',
        'analytics': '#FEF3C7',
        'interview': '#EDE9FE',
        'news': '#FCE7F3',
        'crime': '#FEE2E2'
    };
    
    // Эмодзи по категориям
    const emojiMap = {
        'tv': '📺',
        'press': '📰',
        'analytics': '📊',
        'interview': '🎤',
        'news': '🎙️',
        'crime': '🚔'
    };
    
    const bgColor = bgColorMap[project.category] || '#EFF6FF';
    const emoji = emojiMap[project.category] || '📄';
    
    return (
        <div className="project-card" onClick={() => onClick(project)}>
            <div className="card-icon" style={{ backgroundColor: bgColor }}>
                <span className="card-icon-emoji">{emoji}</span>
            </div>
            <div className="card-content">
                <div className="card-category">{project.type}</div>
                <div className="card-title">{project.title}</div>
                <div className="card-desc">{project.shortDesc}</div>
                <div className="card-meta">📖 Подробнее →</div>
            </div>
        </div>
    );
}

export default ProjectCard;
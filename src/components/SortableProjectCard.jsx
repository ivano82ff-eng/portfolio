import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableProjectCard({ project, onClick }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: project.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
        cursor: isDragging ? 'grabbing' : 'grab',
    };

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
        <div 
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="project-card"
            onClick={() => onClick(project)}
        >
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

export default SortableProjectCard;
import { useEffect } from 'react';

function ProjectModal({ project, onClose }) {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!project) return null;

    return (
        <div className="modal active" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={onClose}>&times;</span>
                <div className="modal-title">{project.title}</div>
                <div className="modal-lead">{project.shortDesc}</div>
                
                <div className="modal-section">
                    <h4>🎯 Задача</h4>
                    <p>{project.goal}</p>
                </div>
                
                <div className="modal-section">
                    <h4>📝 Формат</h4>
                    <p>{project.format}</p>
                </div>
                
                <div className="modal-section">
                    <h4>🔍 Что сделал</h4>
                    <ul>
                        {project.whatDid.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>
                
                <div className="modal-section">
                    <h4>💡 Навыки</h4>
                    <div className="modal-skills">
                        {project.skills.split(',').map((skill, idx) => (
                            <span key={idx} className="skill">{skill.trim()}</span>
                        ))}
                    </div>
                </div>
                
                <div className="modal-section">
                    <h4>📄 Полный текст</h4>
                    <a href={project.fileLink} className="btn-download" target="_blank" rel="noopener noreferrer">
                        Открыть в Google Docs →
                    </a>
                </div>
            </div>
        </div>
    );
}

export default ProjectModal;
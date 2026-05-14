import { useState } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import './styles/App.scss';
import { projects as initialProjects } from './data/projects';
import Header from './components/Header';
import Filter from './components/Filter';
import SortableProjectCard from './components/SortableProjectCard';
import ProjectModal from './components/ProjectModal';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

function App() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);
    const [projects, setProjects] = useState(() => {
        // Загружаем сохранённый порядок из localStorage
        const saved = localStorage.getItem('projectsOrder');
        if (saved) {
            const order = JSON.parse(saved);
            return order.map(id => initialProjects.find(p => p.id === id)).filter(Boolean);
        }
        return [...initialProjects];
    });

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 8 }, // 8px задержка перед перетаскиванием
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (active.id !== over.id) {
            const oldIndex = projects.findIndex(p => p.id === active.id);
            const newIndex = projects.findIndex(p => p.id === over.id);
            const newOrder = arrayMove(projects, oldIndex, newIndex);
            setProjects(newOrder);
            // Сохраняем порядок в localStorage
            localStorage.setItem('projectsOrder', JSON.stringify(newOrder.map(p => p.id)));
        }
    };

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="container">
                <Header />
                <Filter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
                
                <SortableContext items={filteredProjects.map(p => p.id)} strategy={verticalListSortingStrategy}>
                    <div className="projects-grid">
                        {filteredProjects.map(project => (
                            <SortableProjectCard
                                key={project.id}
                                project={project}
                                onClick={setSelectedProject}
                            />
                        ))}
                    </div>
                </SortableContext>
                
                <Contacts />
                <Footer />
                
                <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
            </div>
        </DndContext>
    );
}

export default App;
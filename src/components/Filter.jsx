function Filter({ activeFilter, onFilterChange }) {
    const filters = [
        { key: 'all', label: 'Все работы' },
        { key: 'tv', label: 'ТВ сюжет' },
        { key: 'press', label: 'Пресс-релиз' },
        { key: 'analytics', label: 'Аналитика' },
        { key: 'interview', label: 'Интервью' },
        { key: 'news', label: 'Новости' },
        { key: 'crime', label: 'Криминал' }
    ];

    return (
        <div className="filter-bar">
            {filters.map(filter => (
                <button
                    key={filter.key}
                    className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                    onClick={() => onFilterChange(filter.key)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}

export default Filter;
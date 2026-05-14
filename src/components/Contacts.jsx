function Contacts() {
    const handleResume = (e) => {
        e.preventDefault();
        alert('Добавьте сюда ссылку на ваш PDF-файл резюме');
    };

    return (
        <div className="info-section">
            <div className="info-grid">
                <div className="about">
                    <h3>О себе</h3>
                    <p>Копирайтер с 5-летним опытом. Специализируюсь на журналистике, B2B-аналитике, пресс-релизах и адаптации под разные каналы (ТВ, радио, соцсети, Telegram). Умею объяснять сложное простым языком и добиваться измеримых результатов.</p>
                    <div className="skills-list">
                        <span className="skill">Журналистика</span>
                        <span className="skill">B2B-копирайтинг</span>
                        <span className="skill">Пресс-релизы</span>
                        <span className="skill">Контент-аудит</span>
                        <span className="skill">Инфостиль</span>
                    </div>
                    <a href="#" className="resume-btn" onClick={handleResume}>📄 Скачать резюме (PDF)</a>
                </div>
                <div className="contacts">
                    <h3>Контакты</h3>
                    <a href="mailto:pavel@ryzhikov.ru" className="contact-item">📧 rpp99@inbox.ru</a>
                    <a href="https://t.me/pavelryzhikov" target="_blank" rel="noopener noreferrer" className="contact-item">💬 Telegram: @Pavel_77777777</a>
                    <div className="contact-item">📞 +7 (915) 545-82-72</div>
                </div>
            </div>
        </div>
    );
}

export default Contacts;
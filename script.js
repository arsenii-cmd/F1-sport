// script.js

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('active'); // Убираем активный класс
    });
    const section = document.getElementById(sectionId);
    section.classList.remove('hidden');
    section.classList.add('active'); // Добавляем активный класс для анимации
}

// Полный fallback для гонок (24 этапа, на 1 ноября 2025)
const fallbackRaces = [
    { round: 1, date: '14-03', country: 'Австралия', circuit: 'Мельбурн', winner: 'Карлос Сайнс' },
    { round: 2, date: '21-03', country: 'Китай', circuit: 'Шанхай', winner: 'Макс Ферстаппен' },
    { round: 3, date: '04-04', country: 'Япония', circuit: 'Судзука', winner: 'Ландо Норрис' },
    { round: 4, date: '11-04', country: 'Бахрейн', circuit: 'Сахир', winner: 'Чарльз Леклер' },
    { round: 5, date: '18-04', country: 'Саудовская Аравия', circuit: 'Джидда', winner: 'Ландо Норрис' },
    { round: 6, date: '02-05', country: 'США', circuit: 'Майами', winner: 'Макс Ферстаппен' },
    { round: 7, date: '09-05', country: 'Италия', circuit: 'Имола', winner: 'Оскар Пиастри' },
    { round: 8, date: '23-05', country: 'Монако', circuit: 'Монако', winner: 'Чарльз Леклер' },
    { round: 9, date: '30-05', country: 'Испания', circuit: 'Барселона', winner: 'Ландо Норрис' },
    { round: 10, date: '13-06', country: 'Канада', circuit: 'Монреаль', winner: 'Макс Ферстаппен' },
    { round: 11, date: '27-06', country: 'Австрия', circuit: 'Шпильберг', winner: 'Джордж Расселл' },
    { round: 12, date: '04-07', country: 'Великобритания', circuit: 'Сильверстоун', winner: 'Льюис Хэмилтон' },
    { round: 13, date: '18-07', country: 'Бельгия', circuit: 'Спа-Франкоршам', winner: 'Оскар Пиастри' },
    { round: 14, date: '25-07', country: 'Венгрия', circuit: 'Хунгароринг', winner: 'Ландо Норрис' },
    { round: 15, date: '29-08', country: 'Нидерланды', circuit: 'Зандворт', winner: 'Макс Ферстаппен' },
    { round: 16, date: '05-09', country: 'Италия', circuit: 'Монца', winner: 'Чарльз Леклер' },
    { round: 17, date: '19-09', country: 'Азербайджан', circuit: 'Баку', winner: 'Оскар Пиастри' },
    { round: 18, date: '03-10', country: 'Сингапур', circuit: 'Сингапур', winner: 'Ландо Норрис' },
    { round: 19, date: '17-10', country: 'США', circuit: 'Остин', winner: 'Джордж Расселл' },
    { round: 20, date: '24-10', country: 'Мексика', circuit: 'Мехико-Сити', winner: 'Льюис Хэмилтон' },
    { round: 21, date: '07-11', country: 'Бразилия', circuit: 'Сан-Паулу', winner: 'Не проведена' },
    { round: 22, date: '20-11', country: 'США', circuit: 'Лас-Вегас', winner: 'Не проведена' },
    { round: 23, date: '28-11', country: 'Катар', circuit: 'Лусаил', winner: 'Не проведена' },
    { round: 24, date: '05-12', country: 'ОАЭ', circuit: 'Яс-Марина', winner: 'Не проведена' }
];

const fallbackDrivers = [
    { position: 1, givenName: 'Ландо', familyName: 'Норрис', nationality: 'Великобритания', constructor: 'McLaren', points: 357 },
    { position: 2, givenName: 'Оскар', familyName: 'Пиастри', nationality: 'Австралия', constructor: 'McLaren', points: 356 },
    { position: 3, givenName: 'Макс', familyName: 'Ферстаппен', nationality: 'Нидерланды', constructor: 'Red Bull', points: 321 },
    { position: 4, givenName: 'Джордж', familyName: 'Расселл', nationality: 'Великобритания', constructor: 'Mercedes', points: 265 },
    { position: 5, givenName: 'Чарльз', familyName: 'Леклер', nationality: 'Монако', constructor: 'Ferrari', points: 180 },
    { position: 6, givenName: 'Льюис', familyName: 'Хэмилтон', nationality: 'Великобритания', constructor: 'Ferrari', points: 176 },
    { position: 7, givenName: 'Карлос', familyName: 'Сайнс', nationality: 'Испания', constructor: 'Williams', points: 99 },
    { position: 8, givenName: 'Фернандо', familyName: 'Алонсо', nationality: 'Испания', constructor: 'Aston Martin', points: 69 },
    { position: 9, givenName: 'Серхио', familyName: 'Перес', nationality: 'Мексика', constructor: 'Red Bull', points: 25 },
    { position: 10, givenName: 'Ник', familyName: 'Хюлькенберг', nationality: 'Германия', constructor: 'Haas', points: 22 }
];

const fallbackConstructors = [
    { position: 1, name: 'McLaren', points: 713 },
    { position: 2, name: 'Ferrari', points: 356 },
    { position: 3, name: 'Mercedes', points: 355 },
    { position: 4, name: 'Red Bull Racing', points: 346 },
    { position: 5, name: 'Williams', points: 111 },
    { position: 6, name: 'Racing Bulls', points: 72 },
    { position: 7, name: 'Aston Martin', points: 69 },
    { position: 8, name: 'Haas', points: 41 },
    { position: 9, name: 'Alpine', points: 13 },
    { position: 10, name: 'Stake', points: 6 }
];

// Функция для загрузки гонок из Jolpica/Ergast API с отладкой
async function loadRaces() {
    const errorDiv = document.getElementById('racesError');
    errorDiv.style.display = 'none';
    const tableBody = document.getElementById('racesTableBody');
    tableBody.innerHTML = '';
    try {
        const scheduleResponse = await fetch('https://api.jolpi.ca/ergast/f1/2025.json');
        const scheduleData = await scheduleResponse.json();
        console.log('Schedule data:', scheduleData);
        const races = scheduleData.MRData.RaceTable.Races;

        const winnersResponse = await fetch('https://api.jolpi.ca/ergast/f1/2025/results/1.json');
        const winnersData = await winnersResponse.json();
        console.log('Winners data:', winnersData);
        const winnersMap = {};
        winnersData.MRData.RaceTable.Races.forEach(race => {
            const winner = race.Results[0].Driver;
            winnersMap[race.round] = `${winner.givenName} ${winner.familyName}`;
        });

        races.forEach(race => {
            const winner = winnersMap[race.round] || 'Не проведена';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${race.round}</td>
                <td>${formatDate(race.date)}</td>
                <td>${race.Circuit.Location.country || 'Неизвестно'}</td>
                <td>${race.Circuit.circuitName || 'Неизвестно'}</td>
                <td>${winner}</td>
            `;
            row.addEventListener('click', () => {
                console.log(`Clicked race: ${race.round}, ${race.raceName}`);
                loadRaceResults(race.round, race.raceName);
            });
            tableBody.appendChild(row);
        });
    } catch (error) {
        errorDiv.style.display = 'block';
        console.error('Ошибка Jolpica/Ergast API для гонок:', error);
        fallbackRaces.forEach(race => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${race.round}</td>
                <td>${race.date}</td>
                <td>${race.country}</td>
                <td>${race.circuit}</td>
                <td>${race.winner}</td>
            `;
            row.addEventListener('click', () => {
                console.log(`Clicked fallback race: ${race.round}, ${race.circuit}`);
                showFallbackRaceResults(race.round, race.circuit);
            });
            tableBody.appendChild(row);
        });
    }
}

// Функция форматирования даты (DD-MM из YYYY-MM-DD)
function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}`;
}

// Функция для загрузки результатов конкретной гонки
async function loadRaceResults(round, raceName) {
    const modal = document.getElementById('raceResultsModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalError = document.getElementById('modalError');
    const tableBody = document.getElementById('raceResultsTableBody');
    modalError.style.display = 'none';
    tableBody.innerHTML = '';
    modalTitle.textContent = `Результаты гонки: ${raceName || 'Неизвестно'}`;

    try {
        const response = await fetch(`https://api.jolpi.ca/ergast/f1/2025/${round}/results.json`);
        const data = await response.json();
        console.log('Race results data:', data);
        const results = data.MRData.RaceTable.Races[0]?.Results.slice(0, 10) || [];

        if (results.length === 0) {
            modalError.style.display = 'block';
            modalError.textContent = 'Результаты гонки не доступны.';
        } else {
            results.forEach(result => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${result.position}</td>
                    <td>${result.Driver.givenName} ${result.Driver.familyName}</td>
                    <td>${result.Constructor.name || 'Неизвестно'}</td>
                    <td>${result.points || 0}</td>
                `;
                tableBody.appendChild(row);
            });
        }
        modal.classList.add('active'); // Активируем модальное окно
    } catch (error) {
        modalError.style.display = 'block';
        modalError.textContent = 'Ошибка загрузки результатов гонки.';
        console.error('Ошибка Jolpica/Ergast API для результатов гонки:', error);
        showFallbackRaceResults(round, raceName);
    }
}

// Функция для fallback результатов гонки (заглушка)
function showFallbackRaceResults(round, raceName) {
    const modal = document.getElementById('raceResultsModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalError = document.getElementById('modalError');
    const tableBody = document.getElementById('raceResultsTableBody');
    modalError.style.display = 'none';
    tableBody.innerHTML = '';
    modalTitle.textContent = `Результаты гонки: ${raceName || 'Неизвестно'}`;

    const race = fallbackRaces.find(r => r.round === round);
    if (race && race.winner !== 'Не проведена') {
        const winner = race.winner;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>1</td>
            <td>${winner}</td>
            <td>Неизвестно</td>
            <td>25</td>
        `;
        tableBody.appendChild(row);
        for (let i = 2; i <= 10; i++) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${i}</td>
                <td>Неизвестно</td>
                <td>Неизвестно</td>
                <td>0</td>
            `;
            tableBody.appendChild(row);
        }
    } else {
        modalError.style.display = 'block';
        modalError.textContent = 'Результаты гонки не доступны (гонка не проведена).';
    }
    modal.classList.add('active'); // Активируем модальное окно
}

// Функция закрытия модального окна
function closeModal() {
    const modal = document.getElementById('raceResultsModal');
    modal.classList.remove('active');
}

// Инициализация модального окна при загрузке
function initializeModal() {
    const closeButton = document.querySelector('.close-button');
    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }
}

// Функция для загрузки личного зачёта
async function loadDrivers() {
    const errorDiv = document.getElementById('driversError');
    errorDiv.style.display = 'none';
    const tableBody = document.getElementById('driversTableBody');
    tableBody.innerHTML = '';
    try {
        const response = await fetch('https://api.jolpi.ca/ergast/f1/2025/driverStandings.json');
        const data = await response.json();
        console.log('Driver standings:', data);
        const standings = data.MRData.StandingsTable.StandingsLists[0].DriverStandings.slice(0, 10);
        standings.forEach(standing => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${standing.position}</td>
                <td>${standing.Driver.givenName} ${standing.Driver.familyName}</td>
                <td>${standing.Driver.nationality || 'Неизвестно'}</td>
                <td>${standing.Constructors[0].name || 'Неизвестно'}</td>
                <td>${standing.points || 0}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        errorDiv.style.display = 'block';
        console.error('Ошибка Jolpica/Ergast API для drivers:', error);
        fallbackDrivers.forEach(driver => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${driver.position}</td>
                <td>${driver.givenName} ${driver.familyName}</td>
                <td>${driver.nationality}</td>
                <td>${driver.constructor}</td>
                <td>${driver.points}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Функция для загрузки конструкторов
async function loadConstructors() {
    const errorDiv = document.getElementById('constructorsError');
    errorDiv.style.display = 'none';
    const tableBody = document.getElementById('constructorsTableBody');
    tableBody.innerHTML = '';
    try {
        const response = await fetch('https://api.jolpi.ca/ergast/f1/2025/constructorStandings.json');
        const data = await response.json();
        console.log('Constructor standings:', data);
        const standings = data.MRData.StandingsTable.StandingsLists[0].ConstructorStandings.slice(0, 10);
        standings.forEach(standing => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${standing.position}</td>
                <td>${standing.Constructor.name || 'Неизвестно'}</td>
                <td>${standing.points || 0}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        errorDiv.style.display = 'block';
        console.error('Ошибка Jolpica/Ergast API для constructors:', error);
        fallbackConstructors.forEach(constructor => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${constructor.position}</td>
                <td>${constructor.name}</td>
                <td>${constructor.points}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Функция обновления данных (БЕЗ уведомлений)
async function refreshData() {
    await Promise.all([loadRaces(), loadDrivers(), loadConstructors()]);
    // УДАЛЕНО: alert('Данные обновлены из Jolpica/Ergast API (или fallback при ошибке)');
    console.log('✅ Данные успешно обновлены');
}

// Загрузка при старте
window.onload = async () => {
    console.log('🚀 Сайт загружен, запускаем обновление из Jolpica/Ergast API');
    initializeModal(); // Инициализация модального окна
    await refreshData();
    showSection('races');
};

// Показать секцию "Трансляции"
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('active');
    });
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.remove('hidden');
        section.classList.add('active');
    }
}
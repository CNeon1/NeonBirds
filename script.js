// Основные переменные игры
        let canvas, ctx;
        let gameState = {
            screen: 'main',
            score: 0,
            attempts: 0,
            maxAttempts: 5,
            difficulty: '',
            playerName: '',
            blocks: [],
            ball: null,
            cannon: null,
            isBallFlying: false,
            gameWidth: 0,
            gameHeight: 0,
            soundEnabled: true,
            musicEnabled: true,
            tutorialShown: false,
            level: 1,
            combo: 0,
            comboMultiplier: 1,
            lastHitTime: 0,
            windStrength: 0,
            particles: [],
            boss: null,
            bossHealth: 0,
            maxBossHealth: 0,
            gameMode: '', // classic, timed, endless
            achievements: [],
            gameStartTime: 0,
            gameTime: 0,
            maxCombo: 0,
            blocksDestroyed: 0,
            totalShots: 0,
            successfulShots: 0,
            campaign: {
                levels: [],
                currentLevel: 1,
                completedLevels: 0,
                bestScores: {}
            },
            skins: {
                unlocked: {
                    cannon: ['default'],
                    ball: ['default']
                },
                current: {
                    cannon: 'default',
                    ball: 'default'
                }
            },
                        
            // Для режима на время
            timeLeft: 60,
            
            // Для бесконечного режима
            endlessLevel: 1,
            endlessScore: 0,
            currentTheme: 'cyber',
            themes: {
                cyber: {
                    name: 'КИБЕРПАНК',
                    colors: {
                        primary: '#ff00ff',
                        secondary: '#00f3ff', 
                        accent: '#ff9900',
                        background: '#0a0a16'
                    }
                },
            },
            totalGamesPlayed: 0,
            totalBlocksDestroyed: 0,
            highestCombo: 0,
            fastestWin: 0
        };

        let previousSettings = {
            musicVolume: 50,
            soundVolume: 50,
            showTrajectory: true
        };

        // Аудио переменные
        let currentMusicIndex = 0;
        let menuMusic = [];
        let hoverSound, errorSound;
        let playSound;

        // Аудио переменные для игры
        let gameMusic = [];
        let currentGameMusicIndex = 0;
        let shootSound, winSound, loseSound, exitSound, goodHitSound, badHitSound, sliderSound, boundarySound, selectModeSound, achievementsSound, timedEndSound, achievementUnlockSound;

        // Таблица лидеров
        let leaderboard = [];

        let isMenuMusicStarting = false;    

        // Сообщения при попадании
        const goodMessages = ["МОЛОДЕЦ!", "ОТЛИЧНО!", "ПРЕКРАСНО!", "ВЕЛИКОЛЕПНО!", "БРАВО!", "СУПЕР!", "ФАНТАСТИКА!", "ПОТРЯСАЮЩЕ!"];
        const badMessages = ["ОШИБКА!", "МИМО!", "НЕУДАЧА!", "ПРОМАХ!", "ОЙ!", "НЕ ТУДА!", "ВНИМАТЕЛЬНЕЕ!", "ПЕЧАЛЬ!"];

        // Конфигурация уровней кампании
        const campaignLevelsConfig = {
        1: {
            name: "Введение в киберпространство",
            difficulty: "easy",
            blocksCount: 12,
            maxAttempts: 12,
            description: "Начните ваше путешествие",
            blocksLayout: [
                // Синие блоки (9 штук) - легкий доступ, низко расположены
                { x: 400, y: 400, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 600, y: 450, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 800, y: 380, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 300, y: 350, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 700, y: 320, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 500, y: 280, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 900, y: 400, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1100, y: 350, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1200, y: 300, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (3 штуки) - далеко от пушки
                { x: 1400, y: 200, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1000, y: 150, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1600, y: 250, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        2: {
            name: "Путь неофита", 
            difficulty: "easy",
            blocksCount: 12,
            maxAttempts: 10,
            description: "Освойте основы",
            blocksLayout: [
                // Синие блоки (8 штук) - равномерно по карте
                { x: 350, y: 300, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 600, y: 350, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 850, y: 400, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1100, y: 320, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 280, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 450, y: 450, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 950, y: 250, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1300, y: 380, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (4 штуки) - ближе к синим
                { x: 500, y: 200, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 800, y: 180, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1200, y: 220, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1500, y: 150, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        3: {
            name: "Испытание точности",
            difficulty: "medium", 
            blocksCount: 10,
            maxAttempts: 8,
            description: "Требуется меткость",
            blocksLayout: [
                // Синие блоки (6 штук) - выше и дальше
                { x: 800, y: 200, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1000, y: 180, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1200, y: 220, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 250, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 600, y: 150, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1600, y: 180, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (4 штуки) - защищают подходы
                { x: 700, y: 280, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 900, y: 300, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1100, y: 320, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1300, y: 350, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        4: {
            name: "Лабиринт данных",
            difficulty: "medium",
            blocksCount: 11,
            maxAttempts: 7,
            description: "Сложная компоновка",
            blocksLayout: [
                // Синие блоки (7 штук) - сложные позиции
                { x: 500, y: 180, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 800, y: 220, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1100, y: 190, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 210, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 650, y: 280, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 950, y: 320, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1250, y: 350, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (4 штуки) - создают коридоры
                { x: 350, y: 250, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 700, y: 150, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1050, y: 270, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1500, y: 300, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        5: {
            name: "ХРАНИТЕЛЬ СЕТИ",
            difficulty: "hard",
            blocksCount: 12,
            maxAttempts: 6,
            description: "ПЕРВЫЙ БОСС",
            isBoss: true,
            bossHealth: 150,
            blocksLayout: [
                // Синие блоки (8 штук) - стратегические позиции
                { x: 700, y: 150, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 900, y: 180, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1100, y: 140, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1300, y: 160, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 600, y: 250, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1000, y: 280, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 240, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 800, y: 320, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (4 штуки) - плотная защита
                { x: 750, y: 200, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 950, y: 220, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1150, y: 190, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1350, y: 210, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        6: {
            name: "Глубины системы",
            difficulty: "medium",
            blocksCount: 10,
            maxAttempts: 6,
            description: "Погружение в ядро",
            blocksLayout: [
                // Синие блоки (6 штук) - глубокие позиции
                { x: 1000, y: 120, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1200, y: 100, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 130, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 800, y: 180, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1600, y: 150, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 600, y: 200, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (4 штуки) - перекрывают пути
                { x: 900, y: 250, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1100, y: 280, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1300, y: 300, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1500, y: 320, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        7: {
            name: "Испытание ветра", 
            difficulty: "medium",
            blocksCount: 11,
            maxAttempts: 6,
            description: "Сильные помехи",
            windStrength: 2.0,
            blocksLayout: [
                // Синие блоки (7 штук) - с учетом ветра (дальние цели)
                { x: 1100, y: 80, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1300, y: 100, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1500, y: 70, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 900, y: 120, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 700, y: 90, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1700, y: 110, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 500, y: 150, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (4 штуки) - создают турбулентность
                { x: 800, y: 200, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1000, y: 220, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1200, y: 240, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1400, y: 260, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        8: {
            name: "Фортрес данных",
            difficulty: "hard",
            blocksCount: 11,
            maxAttempts: 5,
            description: "Укрепленная позиция",
            blocksLayout: [
                // Синие блоки (6 штук) - хорошо защищенные
                { x: 1200, y: 60, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 80, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1600, y: 50, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1000, y: 100, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 800, y: 70, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 600, y: 90, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (5 штук) - крепостные стены
                { x: 1100, y: 150, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1300, y: 170, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1500, y: 190, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 900, y: 200, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 700, y: 220, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        9: {
            name: "Преддверие финала",
            difficulty: "hard", 
            blocksCount: 11,
            maxAttempts: 5,
            description: "Последняя преграда",
            blocksLayout: [
                // Синие блоки (6 штук) - экстремальные позиции
                { x: 1500, y: 40, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1300, y: 30, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1700, y: 20, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1100, y: 50, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 900, y: 40, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 700, y: 60, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (5 штуки) - смертельная защита
                { x: 1400, y: 120, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1200, y: 140, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1600, y: 100, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1000, y: 160, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 800, y: 180, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        },
        10: {
            name: "МЕГА-ПРОЦЕССОР",
            difficulty: "expert",
            blocksCount: 11,
            maxAttempts: 5,
            description: "ФИНАЛЬНЫЙ БОСС",
            isBoss: true,
            bossHealth: 300,
            blocksLayout: [
                // Синие блоки - ультимативные цели
                { x: 1600, y: 20, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1400, y: 10, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1800, y: 15, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1200, y: 25, width: 60, height: 40, color: '#00f3ff', isGood: true },
                { x: 1000, y: 30, width: 60, height: 40, color: '#00f3ff', isGood: true },
                // Красные блоки (6 штук) - финальная защита
                { x: 1500, y: 80, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1300, y: 90, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1700, y: 70, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1100, y: 100, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 900, y: 110, width: 60, height: 40, color: '#ff0000', isGood: false },
                { x: 1900, y: 60, width: 60, height: 40, color: '#ff0000', isGood: false }
            ]
        }
    };

    // === СИСТЕМА СКИНОВ ===
    // Определение скинов
    const skinDefinitions = {
        cannon: {
            'default': { 
                name: 'Обычная пушка', 
                icon: '🔫', 
                color: '#ff00ff', 
                condition: 'Начальный скин',
                decoration: null
            },
            'golden': { 
                name: 'Золотая пушка', 
                icon: '⭐', 
                color: '#ffd700', 
                condition: 'Достижение: Идеальный выстрел',
                decoration: 'golden'
            },
            'royal': { 
                name: 'Королевская пушка', 
                icon: '👑', 
                color: '#9400d3', 
                condition: 'Достижение: Убийца боссов',
                decoration: 'royal'
            },
            'exclusive': { 
                name: 'Неоновая легенда', 
                icon: '🐉', 
                color: '#00ff00', 
                condition: 'Достижение: Ветеран',
                decoration: 'exclusive'
            },
            'diamond': { 
                name: 'Алмазная пушка', 
                icon: '💎', 
                color: '#b9f2ff', 
                condition: 'Достижение: Перфекционист',
                decoration: 'diamond'
            },
            'space': { 
                name: 'Космическая пушка', 
                icon: '🚀', 
                color: '#00008b', 
                condition: 'Достижение: Завершитель кампании',
                decoration: 'space'
            },
            'nuclear': { 
                name: 'Ядерная пушка', 
                icon: '☢️', 
                color: '#ff4500', 
                condition: 'Достижение: Абсолютный разрушитель',
                decoration: 'nuclear'
            },
            'ghost': { 
                name: 'Призрачная пушка', 
                icon: '👻', 
                color: '#f0f8ff', 
                condition: '3 победы подряд без промахов',
                decoration: 'ghost'
            },
            'dragon': { 
                name: 'Драконья пушка', 
                icon: '🔥', 
                color: '#ff8c00', 
                condition: 'Уничтожьте 100 красных блоков',
                decoration: 'dragon'
            },
            'cyber': { 
                name: 'Кибер-пушка', 
                icon: '🤖', 
                color: '#00f3ff', 
                condition: 'Комбо x20 в одном раунде',
                decoration: 'cyber'
            }
        },
        ball: {
            'default': { name: 'Обычный мяч', icon: '⚪', color: '#ff9900', condition: 'Начальный скин' },
            'golden': { name: 'Золотой мяч', icon: '🟡', color: '#ffd700', condition: '50 точных попаданий' },
            'plasma': { name: 'Плазменный шар', icon: '🌀', color: '#ff00ff', condition: 'Уровень за 30 секунд' },
            'ice': { name: 'Ледяной шар', icon: '❄️', color: '#add8e6', condition: '10 попаданий подряд' },
            'fire': { name: 'Огненный шар', icon: '🔥', color: '#ff4500', condition: '5 блоков за выстрел' },
            'electric': { name: 'Электрический шар', icon: '⚡', color: '#ffff00', condition: 'Достижение: Мастер комбо' },
            'shadow': { name: 'Теневой шар', icon: '🌑', color: '#2f2f2f', condition: '150+ очков в режиме на время' },
            'rainbow': { name: 'Радужный шар', icon: '🌈', color: 'rainbow', condition: 'Все уровни кампании' },
            'galactic': { name: 'Галактический шар', icon: '🌌', color: '#4b0082', condition: '25 побед' },
            'vampire': { name: 'Вампирский шар', icon: '🦇', color: '#8b0000', condition: '3 красных блока подряд' }
        }
    };

        // Функция для очистки обучения при смене ника
        function clearTutorialOnNicknameChange() {
            const nicknameInput = document.getElementById('nickname-input');
            let lastNickname = nicknameInput.value;
            
            nicknameInput.addEventListener('input', function() {
                const currentNickname = this.value.trim();
                
                // Если ник изменился, очищаем все данные об обучении для старого ника
                if (currentNickname !== lastNickname && lastNickname !== '') {
                    // Удаляем данные обучения для всех режимов старого ника
                    const modes = ['classic', 'timed', 'endless'];
                    modes.forEach(mode => {
                        const tutorialKey = `neonBirdsTutorial_${mode}_${lastNickname}`;
                        localStorage.removeItem(tutorialKey);
                    });
                }
                
                lastNickname = currentNickname;
            });
        }

        // Инициализация игры
        function init() {
            // Получаем элементы
            canvas = document.getElementById('game-canvas');
            ctx = canvas.getContext('2d');
            
            // Инициализируем аудио
            initAudio();

            // Инициализируем достижения
            initAchievements();

            // Инициализируем скины
            initSkins();

            initCampaign(); // Инициализация кампании

            // Инициализируем настройки звука
            initAudioSettings();

            // Загружаем серию побед
            const savedWinStreak = localStorage.getItem('neonBirdsWinStreak');
            if (savedWinStreak) {
                gameState.winStreak = parseInt(savedWinStreak);
            }
            
            // Загружаем счетчик быстрых уровней
            const savedFastLevels = localStorage.getItem('neonBirdsFastLevels');
            if (savedFastLevels) {
                gameState.fastLevels = parseInt(savedFastLevels);
            }
            
            // Проверяем полуночное достижение при загрузке
            checkMidnightAchievement();
            
            // Инициализируем секретные достижения
            initSecretAchievements();

            // Обработка обновления страницы - очищаем обучение
            window.addEventListener('beforeunload', function() {
                // При обновлении страницы помечаем, что нужно показать обучение при следующем запуске
                const nickname = document.getElementById('nickname-input').value.trim();
                if (nickname) {
                    const modes = ['classic', 'timed', 'endless'];
                    modes.forEach(mode => {
                        const tutorialKey = `neonBirdsTutorial_${mode}_${nickname}`;
                        localStorage.removeItem(tutorialKey);
                    });
                }
            });
            
            // Инициализируем управление с клавиатуры
            initKeyboardControls();
            
            // Загружаем таблицу лидеров из localStorage
            loadLeaderboard();

            // ОБНОВЛЯЕМ ТАБЛИЦУ ЛИДЕРОВ ПРИ ЗАГРУЗКЕ
            updateLeaderboard();
            
            // Устанавливаем обработчики событий
            setupEventListeners();

            // Обновляем макет меню при загрузке с задержкой
            setTimeout(() => {
                updateMenuLayout();
            }, 100);

            // Создаем задний фон
            createCyberBackground();
            updateBackground();
            
            // Устанавливаем размеры canvas
            resizeCanvas();

            // Сбрасываем комбо при инициализации
            resetCombo();
            
            // Обновляем таблицу лидеров
            updateLeaderboard();
            
            // Запускаем музыку меню
            playMenuMusic();

            // Инициализируем закрытие достижений
            setupAchievementsClose();

            // Инициализируем отслеживание смены ника
            clearTutorialOnNicknameChange();

            // Загружаем глобальную статистику
            loadGlobalStats();
            
            // Инициализируем дополнительные достижения
            initAdditionalAchievements();

            // Сбрасываем выбранные значения - теперь они null по умолчанию
            gameState.gameMode = null;
            gameState.difficulty = null;

            // Принудительный запуск музыки меню после небольшой задержки
            setTimeout(() => {
                if (gameState.musicEnabled && gameState.screen === 'main') {
                    playMenuMusic();
                }
            }, 100);
        }

        // Инициализация аудио системы
        function initAudio() {
            // Инициализация игровой музыки
            gameMusic = [
                document.getElementById('game-music-1'),
                document.getElementById('game-music-2'),
                document.getElementById('game-music-3')
            ];
            
            // Настраиваем громкость игровой музыки
            gameMusic.forEach(music => {
                music.volume = 0.5;
            });

            // Настраиваем обработчики окончания игровой музыки
            gameMusic.forEach((music, index) => {
                music.addEventListener('ended', function() {
                    playNextGameMusic();
                });
            });

            // Инициализация игровых звуков
            shootSound = document.getElementById('shoot-sound');
            winSound = document.getElementById('win-sound');
            loseSound = document.getElementById('lose-sound');
            exitSound = document.getElementById('exit-sound');
            goodHitSound = document.getElementById('good-hit-sound');
            badHitSound = document.getElementById('bad-hit-sound');
            sliderSound = document.getElementById('slider-sound');
            boundarySound = document.getElementById('boundary-sound');
            selectModeSound = document.getElementById('select-mode-sound');
            achievementsSound = document.getElementById('achievements-sound');
            timedEndSound = document.getElementById('timed-end-sound');
            achievementUnlockSound = document.getElementById('achievement-unlock-sound');
            
            // Настраиваем громкость звуков
            boundarySound.volume = 0.5;
            shootSound.volume = 0.4;
            winSound.volume = 0.5;
            loseSound.volume = 0.3;
            exitSound.volume = 0.4;
            goodHitSound.volume = 0.5;
            badHitSound.volume = 0.5;
            sliderSound.volume = 0.6;
            selectModeSound.volume = 0.4;
            achievementsSound.volume = 0.33;
            timedEndSound.volume = 0.6;
            achievementUnlockSound.volume = 0.7;

            // Получаем аудио элементы
            menuMusic = [
                document.getElementById('menu-music-1'),
                document.getElementById('menu-music-2'),
                document.getElementById('menu-music-3')
            ];
            
            hoverSound = document.getElementById('hover-sound');
            errorSound = document.getElementById('error-sound');
            
            // Настраиваем громкость
            menuMusic.forEach(music => {
                music.volume = 0.5;
            });
            hoverSound.volume = 0.3;
            errorSound.volume = 0.5;

            // Инициализация звука кнопки "Играть"
            playSound = document.getElementById('play-sound');
            playSound.volume = 0.4;
            
            // Настраиваем обработчики окончания музыки
            menuMusic.forEach((music, index) => {
                music.addEventListener('ended', function() {
                    playNextMusic();
                });
            });
        }

        // Воспроизведение музыки меню
        function playMenuMusic() {
            if (!gameState.musicEnabled || isMenuMusicStarting) return;
            
            isMenuMusicStarting = true;
            
            // Сначала проверяем, не играет ли уже какая-то музыка меню
            let currentlyPlaying = false;
            menuMusic.forEach(music => {
                if (!music.paused) {
                    currentlyPlaying = true;
                }
            });
            
            if (currentlyPlaying) {
                isMenuMusicStarting = false;
                return;
            }
            
            // Останавливаем всю музыку меню
            menuMusic.forEach(music => {
                music.pause();
                music.currentTime = 0;
            });
            
            // Запоминаем предыдущий трек
            const previousMusicIndex = currentMusicIndex;
            
            // Выбираем случайный трек, который НЕ совпадает с предыдущим (если это не первый запуск)
            let newMusicIndex;
            do {
                newMusicIndex = Math.floor(Math.random() * menuMusic.length);
            } while (newMusicIndex === previousMusicIndex && menuMusic.length > 1);
            
            currentMusicIndex = newMusicIndex;
            
            // Воспроизводим выбранный трек с обработкой ошибок
            const playMusic = () => {
                // Дополнительная проверка - если музыка уже играет, не запускаем снова
                if (menuMusic[currentMusicIndex].paused) {
                    const playPromise = menuMusic[currentMusicIndex].play();
                    
                    if (playPromise !== undefined) {
                        playPromise.then(() => {
                            console.log("Музыка меню успешно запущена");
                            isMenuMusicStarting = false;
                        }).catch(error => {
                            console.log("Ошибка воспроизведения музыки меню:", error);
                            isMenuMusicStarting = false;
                            // Пытаемся снова через 250мс, но только один раз
                            setTimeout(() => {
                                if (gameState.musicEnabled && gameState.screen === 'main' && menuMusic[currentMusicIndex].paused) {
                                    playMusic();
                                }
                            }, 250);
                        });
                    } else {
                        isMenuMusicStarting = false;
                    }
                } else {
                    isMenuMusicStarting = false;
                }
            };
            
            playMusic();
        }

        // Воспроизведение следующей музыки
        function playNextMusic() {
            if (!gameState.musicEnabled) return;
            
            // Останавливаем текущую музыку
            menuMusic[currentMusicIndex].pause();
            menuMusic[currentMusicIndex].currentTime = 0;
            
            // Запоминаем предыдущий трек
            const previousMusicIndex = currentMusicIndex;
            
            // Выбираем случайный трек, который НЕ совпадает с предыдущим
            let newMusicIndex;
            do {
                newMusicIndex = Math.floor(Math.random() * menuMusic.length);
            } while (newMusicIndex === previousMusicIndex && menuMusic.length > 1);
            
            currentMusicIndex = newMusicIndex;
            
            // Воспроизводим выбранный трек
            menuMusic[currentMusicIndex].play().catch(e => {
                console.log("Ошибка воспроизведения музыки: ", e);
            });
        }
        
        // Воспроизведение звука наведения
        function playHoverSound() {
            if (!gameState.soundEnabled) return;
            hoverSound.currentTime = 0;
            hoverSound.play().catch(e => console.log("Ошибка воспроизведения звука наведения: ", e));
        }

        // Воспроизведение звука ошибки
        function playErrorSound() {
            if (!gameState.soundEnabled) return;
            errorSound.currentTime = 0;
            errorSound.play().catch(e => console.log("Ошибка воспроизведения звука ошибки: ", e));
        }

        // Воспроизведение звука кнопки "Играть"
        function playPlaySound() {
            if (!gameState.soundEnabled) return;
            playSound.currentTime = 0;
            playSound.play().catch(e => console.log("Ошибка воспроизведения звука кнопки Играть: ", e));
        }

        // Воспроизведение игровой музыки
        function playGameMusic() {
            if (!gameState.musicEnabled) return;
            
            // Останавливаем всю игровую музыку
            gameMusic.forEach(music => {
                music.pause();
                music.currentTime = 0;
            });
            
            // Выбираем случайный трек
            currentGameMusicIndex = Math.floor(Math.random() * gameMusic.length);
            
            // Воспроизводим выбранный трек с небольшой задержкой
            setTimeout(() => {
                if (gameState.screen === 'game' && gameState.musicEnabled) {
                    gameMusic[currentGameMusicIndex].play().catch(e => {
                        console.log("Ошибка воспроизведения игровой музыки: ", e);
                    });
                }
            }, 100); // Задержка 0.5 секунды
        }

        // Воспроизведение следующей игровой музыки
        function playNextGameMusic() {
            if (!gameState.musicEnabled) return;
            
            // Останавливаем текущую музыку
            gameMusic[currentGameMusicIndex].pause();
            gameMusic[currentGameMusicIndex].currentTime = 0;
            
            // Выбираем случайный трек
            let newMusicIndex;
            do {
                newMusicIndex = Math.floor(Math.random() * gameMusic.length);
            } while (newMusicIndex === currentGameMusicIndex && gameMusic.length > 1);
            
            currentGameMusicIndex = newMusicIndex;
            
            // Воспроизводим выбранный трек
            gameMusic[currentGameMusicIndex].play().catch(e => {
                console.log("Ошибка воспроизведения игровой музыки: ", e);
            });
        }

        // Остановка всей игровой музыки
        function stopAllGameMusic() {
            // Останавливаем только текущий активный игровой трек
            if (currentGameMusicIndex >= 0 && currentGameMusicIndex < gameMusic.length) {
                if (!gameMusic[currentGameMusicIndex].paused) {
                    gameMusic[currentGameMusicIndex].pause();
                    gameMusic[currentGameMusicIndex].currentTime = 0;
                }
            }
        }

        // Воспроизведение звука выстрела
        function playShootSound() {
            if (!gameState.soundEnabled) return;
            shootSound.currentTime = 0;
            shootSound.play().catch(e => console.log("Ошибка воспроизведения звука выстрела: ", e));
        }

        // Воспроизведение звука победы
        function playWinSound() {
            if (!gameState.soundEnabled) return;
            winSound.currentTime = 0;
            winSound.play().catch(e => console.log("Ошибка воспроизведения звука победы: ", e));
        }

        // Воспроизведение звука поражения
        function playLoseSound() {
            if (!gameState.soundEnabled) return;
            loseSound.currentTime = 0;
            loseSound.play().catch(e => console.log("Ошибка воспроизведения звука поражения: ", e));
        }

        // Воспроизведение звука выхода
        function playExitSound() {
            if (!gameState.soundEnabled) return;
            exitSound.currentTime = 0;
            exitSound.play().catch(e => console.log("Ошибка воспроизведения звука выхода: ", e));
        }

        // Воспроизведение звука попадания в хороший блок
        function playGoodHitSound() {
            if (!gameState.soundEnabled) return;
            goodHitSound.currentTime = 0;
            goodHitSound.play().catch(e => console.log("Ошибка воспроизведения звука попадания в хороший блок: ", e));
        }

        // Воспроизведение звука попадания в плохой блок
        function playBadHitSound() {
            if (!gameState.soundEnabled) return;
            badHitSound.currentTime = 0;
            badHitSound.play().catch(e => console.log("Ошибка воспроизведения звука попадания в плохой блок: ", e));
        }

        // Воспроизведение звука перемещения ползунка
        function playSliderSound() {
            if (!gameState.soundEnabled) return;
            
            // Останавливаем предыдущий звук и начинаем заново
            sliderSound.pause();
            sliderSound.currentTime = 0;
            sliderSound.play().catch(e => console.log("Ошибка воспроизведения звука ползунка: ", e));
        }

        // Воспроизведение звука столкновения с границей
        function playBoundarySound() {
            if (!gameState.soundEnabled) return;
            boundarySound.currentTime = 0;
            boundarySound.play().catch(e => console.log("Ошибка воспроизведения звука границы: ", e));
        }

        // Воспроизведение звука выбора режима
        function playSelectModeSound() {
            if (!gameState.soundEnabled) return;
            selectModeSound.currentTime = 0;
            selectModeSound.play().catch(e => console.log("Ошибка воспроизведения звука выбора режима: ", e));
        }

        // Воспроизведение звука достижений
        function playAchievementsSound() {
            if (!gameState.soundEnabled) return;
             if (!achievementsSound) return;
            achievementsSound.currentTime = 0;
            achievementsSound.play().catch(e => console.log("Ошибка воспроизведения звука достижений: ", e));
        }

        // Воспроизведение звука окончания времени
        function playTimedEndSound() {
            if (!gameState.soundEnabled) return;
            timedEndSound.currentTime = 0;
            timedEndSound.play().catch(e => console.log("Ошибка воспроизведения звука окончания времени: ", e));
        }

        // Воспроизведение звука разблокировки достижения
        function playAchievementUnlockSound() {
            if (!gameState.soundEnabled) return;
            achievementUnlockSound.currentTime = 0;
            achievementUnlockSound.play().catch(e => console.log("Ошибка воспроизведения звука достижения: ", e));
        }

        // Создание неонового фона для меню
        function createCyberBackground() {
            const particlesContainer = document.getElementById('floating-particles');
            particlesContainer.innerHTML = '';
            
            // Создаем плавающие частицы
            const particleCount = 25;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                // Случайный размер
                const size = Math.random() * 10 + 6;
                
                // Случайная начальная позиция
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${left}%`;
                particle.style.top = `${top}%`;
                
                // Случайная задержка анимации
                particle.style.animationDelay = `${Math.random() * 8}s`;
                particle.style.animationDuration = `${Math.random() * 4 + 6}s`;
                
                particlesContainer.appendChild(particle);
            }
        }

        // Показать/скрыть фон в зависимости от экрана
        function updateBackground() {
        const cyberBackground = document.getElementById('cyber-background');
        const neonGrid = document.getElementById('neon-grid');
        const floatingParticles = document.getElementById('floating-particles');
        
        if (gameState.screen === 'main') {
            // В меню - показываем полный фон с анимациями
            cyberBackground.style.display = 'block';
            neonGrid.style.display = 'block';
            floatingParticles.style.display = 'block';
        } else {
            // В игре - скрываем анимированные элементы, но оставляем основной фон
            cyberBackground.style.display = 'block';
            neonGrid.style.display = 'none';
            floatingParticles.style.display = 'none';
        }
    }

        // Остановка всей музыки
        function stopAllMusic() {
            menuMusic.forEach(music => {
                if (!music.paused) {
                    music.pause();
                    music.currentTime = 0;
                }
            });
        }

        // Генерация улучшенных блоков с разными типами
        function generateEnhancedBlocks() {
            gameState.blocks = [];

            // Получаем конфигурацию текущего уровня кампании
            let currentLevelConfig;
            if (gameState.gameMode === 'campaign' && gameState.currentCampaignLevel) {
                currentLevelConfig = campaignLevelsConfig[gameState.currentCampaignLevel];
            }

            // Если это кампания и есть фиксированное расположение, используем его
            if (gameState.gameMode === 'campaign' && currentLevelConfig && currentLevelConfig.blocksLayout) {
                gameState.blocks = currentLevelConfig.blocksLayout.map(block => ({
                    ...block,
                    isDestroyed: false
                }));
                return;
            }
                    
            // Количество блоков в зависимости от режима
            let blockCount;
            if (gameState.gameMode === 'campaign' && currentLevelConfig) {
                blockCount = currentLevelConfig.blocksCount;
            } else {
                // Старая логика для других режимов
                switch(gameState.difficulty) {
                    case 'easy': blockCount = 6; break;
                    case 'medium': blockCount = 9; break;
                    case 'hard': blockCount = 12; break;
                }
            }
            
            for (let i = 0; i < blockCount; i++) {
                let validPosition = false;
                let attempts = 0;
                let block;
                
                while (!validPosition && attempts < 100) {
                    attempts++;
                    
                    const width = 60;
                    const height = 40;
                    const minX = gameState.gameWidth * 0.3;
                    const maxX = gameState.gameWidth * 0.8 - width;
                    const minY = 100;
                    const maxY = gameState.gameHeight * 0.7 - height;
                    
                    const x = Math.random() * (maxX - minX) + minX;
                    const y = Math.random() * (maxY - minY) + minY;
                    
                    // Определяем тип блока в зависимости от уровня
                    const rand = Math.random();
                    let blockType = 'normal';
                    
                    if (gameState.level >= 3 && rand < 0.1) {
                        blockType = 'indestructible'; // 10% неразрушаемых
                    } else if (gameState.level >= 2 && rand < 0.2) {
                        blockType = 'multi-hit'; // 20% многоударных
                    } else if (rand < 0.7) {
                        blockType = 'normal'; // 70% обычных
                    }
                    
                    // Случайный цвет для обычных блоков (70% синие, 30% красные)
                    const isGood = Math.random() < 0.7;
                    
                    block = {
                        x: x,
                        y: y,
                        width: width,
                        height: height,
                        color: isGood ? '#00f3ff' : '#ff0000',
                        isGood: isGood,
                        isDestroyed: false,
                        type: blockType,
                        hitsRequired: blockType === 'multi-hit' ? 3 : 1,
                        hitsTaken: 0,
                    };
                    
                    // Проверяем пересечения
                    validPosition = true;
                    for (const otherBlock of gameState.blocks) {
                        if (blocksIntersect(block, otherBlock)) {
                            validPosition = false;
                            break;
                        }
                    }
                }
                
                if (validPosition) {
                    gameState.blocks.push(block);
                }
            }
            
            // Добавляем босса на каждом 5-м уровне
            if (currentLevel % 5 === 0) {
                createBoss();
            }
        }

        // Создание босса
        function createBoss() {
            const bossHealth = 100 + (gameState.level * 20);
            gameState.boss = {
                x: gameState.gameWidth * 0.7,
                y: gameState.gameHeight * 0.3,
                width: 120,
                height: 80,
                color: '#ff0000',
                health: bossHealth,
                maxHealth: bossHealth,
                isDestroyed: false
            };
            gameState.bossHealth = bossHealth;
            gameState.maxBossHealth = bossHealth;
            
            // Показываем индикатор здоровья босса
            document.getElementById('boss-health-bar').style.display = 'block';
            updateBossHealth();
        }

        // Обновление здоровья босса
        function updateBossHealth() {
            if (!gameState.boss) return;
            
            const healthPercent = (gameState.boss.health / gameState.maxBossHealth) * 100;
            document.getElementById('boss-health-fill').style.width = healthPercent + '%';
            document.getElementById('boss-health-text').textContent = `БОСС: ${Math.round(healthPercent)}%`;
        }

        // Система комбо
        function updateCombo(isGoodHit) {
            const now = Date.now();
            const timeSinceLastHit = now - gameState.lastHitTime;
            
            if (isGoodHit) {
                // Если прошло больше 3 секунд или комбо равно 0 - начинаем новое комбо
                if (timeSinceLastHit > 3000 || gameState.combo === 0) {
                    gameState.combo = 1;
                    gameState.comboMultiplier = 1;
                } else {
                    // Увеличиваем комбо если попадания идут подряд
                    gameState.combo++;
                    gameState.comboMultiplier = 1 + (gameState.combo * 0.1);
                }
                
                gameState.lastHitTime = now;
                
                // Обновляем максимальное комбо
                if (gameState.combo > gameState.maxCombo) {
                    gameState.maxCombo = gameState.combo;
                }
            } else {
                // Попадание в красный блок или промах - сбрасываем комбо
                gameState.combo = 0;
                gameState.comboMultiplier = 1;
            }
            
            // Всегда обновляем отображение комбо
            updateComboDisplay();
        }

        // Сброс комбо
        function resetCombo() {
            gameState.combo = 0;
            gameState.comboMultiplier = 1;
            updateComboDisplay();
        }

        // Обновленная функция отображения комбо
        function updateComboDisplay() {
            const comboDisplay = document.getElementById('combo-display');
            if (!comboDisplay) return;
            
            if (gameState.combo >= 2) {
                comboDisplay.textContent = `КОМБО: x${gameState.combo}`;
                comboDisplay.style.display = 'block';
                
                // Визуальные эффекты в зависимости от уровня комбо
                if (gameState.combo >= 10) {
                    comboDisplay.style.color = '#ff0000';
                    comboDisplay.style.textShadow = '0 0 15px #ff0000';
                } else if (gameState.combo >= 7) {
                    comboDisplay.style.color = '#ff9900';
                    comboDisplay.style.textShadow = '0 0 12px #ff9900';
                } else if (gameState.combo >= 5) {
                    comboDisplay.style.color = '#00ff00';
                    comboDisplay.style.textShadow = '0 0 10px #00ff00';
                } else {
                    comboDisplay.style.color = '#00f3ff';
                    comboDisplay.style.textShadow = '0 0 8px #00f3ff';
                }
            } else {
                comboDisplay.style.display = 'none';
            }
        }


        // Функция для обновления визуальных эффектов комбо
        function updateComboVisuals(comboDisplay, comboLevel) {
            switch(true) {
                case comboLevel >= 10:
                    comboDisplay.style.color = '#ff0000';
                    comboDisplay.style.textShadow = '0 0 15px #ff0000';
                    comboDisplay.style.borderColor = '#ff0000';
                    break;
                case comboLevel >= 7:
                    comboDisplay.style.color = '#ff9900';
                    comboDisplay.style.textShadow = '0 0 12px #ff9900';
                    comboDisplay.style.borderColor = '#ff9900';
                    break;
                case comboLevel >= 5:
                    comboDisplay.style.color = '#00ff00';
                    comboDisplay.style.textShadow = '0 0 10px #00ff00';
                    comboDisplay.style.borderColor = '#00ff00';
                    break;
                case comboLevel >= 3:
                    comboDisplay.style.color = '#00f3ff';
                    comboDisplay.style.textShadow = '0 0 8px #00f3ff';
                    comboDisplay.style.borderColor = '#00f3ff';
                    break;
                default: // x2
                    comboDisplay.style.color = '#ffffff';
                    comboDisplay.style.textShadow = '0 0 5px #ffffff';
                    comboDisplay.style.borderColor = '#ffffff';
            }
        }

        // Улучшенная функция показа попадания комбо
        function showComboPopup(combo) {
            // Показываем попап только для комбо >= 2
            if (combo < 2) return;
            
            const popup = document.createElement('div');
            popup.className = 'combo-popup';
            popup.textContent = `COMBO x${combo}!`;
            popup.style.color = '#00f3ff';
            popup.style.textShadow = '0 0 10px #00f3ff';
            popup.style.left = '50%';
            popup.style.top = '30%';
            popup.style.transform = 'translateX(-50%)';
            
            document.querySelector('.game-container').appendChild(popup);
            
            setTimeout(() => {
                if (popup.parentNode) {
                    popup.parentNode.removeChild(popup);
                }
            }, 1000);
        }

        // Система ветра
        function updateWind() {
            // Ветер меняется каждые 10 секунд
            if (Math.random() < 0.02) { // 2% шанс каждый кадр
                gameState.windStrength = (Math.random() - 0.5) * 4; // от -2 до +2
            }
            
            // Обновляем индикатор ветра
            const windIndicator = document.getElementById('wind-indicator');
            const windValue = document.getElementById('wind-value');
            const windArrow = document.getElementById('wind-arrow');
            
            if (Math.abs(gameState.windStrength) > 0.1) {
                windIndicator.style.display = 'block';
                windValue.textContent = Math.abs(gameState.windStrength).toFixed(1);
                
                if (gameState.windStrength > 0) {
                    windArrow.textContent = '→';
                    windArrow.style.color = '#ff9900';
                } else {
                    windArrow.textContent = '←';
                    windArrow.style.color = '#00f3ff';
                }
            } else {
                windIndicator.style.display = 'none';
            }
        }

        // Улучшенная физика с ветром
        function updateBallPosition() {
            if (!gameState.ball) return;
            
            // Базовая гравитация
            gameState.ball.velocityY += 0.3;
            
            // Влияние ветра
            gameState.ball.velocityX += gameState.windStrength * 0.0425;
            
            // Сохраняем предыдущую позицию
            const previousY = gameState.ball.y;
            
            // Обновляем позицию
            gameState.ball.x += gameState.ball.velocityX;
            gameState.ball.y += gameState.ball.velocityY;
            
            // Проверяем столкновение с нижней границей
            const panelTop = gameState.gameHeight;
            
            if (gameState.ball.y + gameState.ball.radius >= panelTop && previousY + gameState.ball.radius < panelTop) {
                if (!gameState.ball.hasHitBoundary) {
                    playBoundarySound();
                    gameState.ball.hasHitBoundary = true;
                }
                
                gameState.ball.velocityY = -gameState.ball.velocityY * 0.5;
                gameState.ball.y = panelTop - gameState.ball.radius;
            }
            
            // Проверяем выход за границы
            if (gameState.ball.x < -50 || gameState.ball.x > gameState.gameWidth + 50 || 
                gameState.ball.y > gameState.gameHeight + 50) {
                resetCombo();
                resetBall();
            }
        }

        // Создание эффектов частиц
        function createParticles(x, y, color, count = 10) {
            for (let i = 0; i < count; i++) {
                gameState.particles.push({
                    x: x,
                    y: y,
                    size: Math.random() * 4 + 2,
                    color: color,
                    velocityX: (Math.random() - 0.5) * 8,
                    velocityY: (Math.random() - 0.5) * 8,
                    life: 1.0
                });
            }
        }

        // Обновление частиц
        function updateParticles() {
            for (let i = gameState.particles.length - 1; i >= 0; i--) {
                const particle = gameState.particles[i];
                
                particle.x += particle.velocityX;
                particle.y += particle.velocityY;
                particle.life -= 0.02;
                
                if (particle.life <= 0) {
                    gameState.particles.splice(i, 1);
                }
            }
        }

        // Отрисовка частиц
        function drawParticles() {
            for (const particle of gameState.particles) {
                ctx.globalAlpha = particle.life;
                ctx.fillStyle = particle.color;
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1.0;
        }

        // Улучшенная отрисовка блоков с разными типами
        function drawEnhancedBlocks() {
            for (const block of gameState.blocks) {
                if (block.isDestroyed) continue;
                
                // Устанавливаем цвет и стиль в зависимости от типа блока
                let fillColor = block.color;
                let shadowColor = block.color;
                
                switch(block.type) {
                    case 'indestructible':
                        fillColor = '#666666';
                        shadowColor = '#999999';
                        break;
                    case 'multi-hit':
                        fillColor = '#ff9900';
                        shadowColor = '#ff6600';
                        break;
                    case 'bonus':
                        fillColor = '#ff00ff';
                        shadowColor = '#cc00ff';
                        break;
                }
                
                ctx.fillStyle = fillColor;
                ctx.fillRect(block.x, block.y, block.width, block.height);
                
                // Добавляем свечение
                ctx.shadowColor = shadowColor;
                ctx.shadowBlur = 15;
                ctx.fillRect(block.x, block.y, block.width, block.height);
                ctx.shadowBlur = 0;
                
                // Добавляем обводку
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.strokeRect(block.x, block.y, block.width, block.height);
                
                // Для многоударных блоков показываем здоровье
                if (block.type === 'multi-hit' && block.hitsRequired > 1) {
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText(
                        `${block.hitsRequired - block.hitsTaken}/${block.hitsRequired}`,
                        block.x + block.width / 2,
                        block.y + block.height / 2 + 4
                    );
                }
            }
        }

        // Отрисовка босса
        function drawBoss() {
            if (!gameState.boss || gameState.boss.isDestroyed) return;
            
            const boss = gameState.boss;
            
            ctx.fillStyle = boss.color;
            ctx.fillRect(boss.x, boss.y, boss.width, boss.height);
            
            // Добавляем свечение
            ctx.shadowColor = boss.color;
            ctx.shadowBlur = 20;
            ctx.fillRect(boss.x, boss.y, boss.width, boss.height);
            ctx.shadowBlur = 0;
            
            // Добавляем обводку
            ctx.strokeStyle = '#ff9900';
            ctx.lineWidth = 3;
            ctx.strokeRect(boss.x, boss.y, boss.width, boss.height);
            
            // Текст "БОСС"
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(
                'БОСС',
                boss.x + boss.width / 2,
                boss.y + boss.height / 2 + 5
            );
        }

        // Загрузка таблицы лидеров из localStorage
        function loadLeaderboard() {
            const savedLeaderboard = localStorage.getItem('neonBirdsLeaderboard');
            if (savedLeaderboard) {
                leaderboard = JSON.parse(savedLeaderboard);
            } else {
                // Заполняем РЕАЛИСТИЧНЫМИ демо-данными с правильным диапазоном попыток
                leaderboard = [
                    // Сложный уровень: всегда 5 попыток (максимум)
                    { nickname: "CYBER_NINJA", difficulty: "hard", attempts: 5 },
                    { nickname: "NEON_WARRIOR", difficulty: "hard", attempts: 5 },
                    { nickname: "GLITCH", difficulty: "hard", attempts: 5 },
                    { nickname: "QUANTUM", difficulty: "hard", attempts: 5 },
                    
                    // Средний уровень: от 5 до 7 попыток
                    { nickname: "MATRIX_MASTER", difficulty: "medium", attempts: 5 },
                    { nickname: "SYNTH", difficulty: "medium", attempts: 6 },
                    { nickname: "PIXEL", difficulty: "medium", attempts: 7 },
                    
                    // Легкий уровень: от 5 до 10 попыток
                    { nickname: "BINARY", difficulty: "easy", attempts: 5 },
                    { nickname: "VOID", difficulty: "easy", attempts: 8 },
                    { nickname: "ECHO", difficulty: "easy", attempts: 10 }
                ];
                saveLeaderboard();
            }
        }

        // Сохранение таблицы лидеров в localStorage
        function saveLeaderboard() {
            localStorage.setItem('neonBirdsLeaderboard', JSON.stringify(leaderboard));
        }

        // Обновление отображения таблицы лидеров
        function updateLeaderboard() {
            const leaderboardList = document.getElementById('leaderboard-list');
            leaderboardList.innerHTML = '';
            
            // Сортируем таблицу лидеров по количеству попыток (чем меньше, тем лучше)
            const sortedLeaderboard = [...leaderboard].sort((a, b) => a.attempts - b.attempts);
            
            // Отображаем топ-10
            for (let i = 0; i < Math.min(10, sortedLeaderboard.length); i++) {
                const player = sortedLeaderboard[i];
                const item = document.createElement('li');
                item.className = 'leaderboard-item';
                
                // Добавляем классы для первых трех мест
                if (i === 0) item.classList.add('first-place');
                else if (i === 1) item.classList.add('second-place');
                else if (i === 2) item.classList.add('third-place');
                
                item.innerHTML = `
                    <span>${i + 1}. ${player.nickname}</span>
                    <span>${getDifficultyText(player.difficulty)} - ${player.attempts}</span>
                `;
                leaderboardList.appendChild(item);
            }
        }

        // Получение текстового представления сложности
        function getDifficultyText(difficulty) {
            switch(difficulty) {
                case 'easy': return 'Легк';
                case 'medium': return 'Сред';
                case 'hard': return 'Слож';
                default: return 'Слож';
            }
        }

        // Функция паузы
        function togglePause() {
            const pauseOverlay = document.getElementById('pause-overlay');
            const isPaused = pauseOverlay.style.display === 'flex';
            
            if (isPaused) {
                // Продолжить игру
                pauseOverlay.style.display = 'none';
                gameState.screen = 'game';
                if (gameState.musicEnabled) {
                    if (currentGameMusicIndex >= 0 && currentGameMusicIndex < gameMusic.length) {
                        gameMusic[currentGameMusicIndex].play().catch(e => console.log("Ошибка возобновления музыки:", e));
                    }
                }
                // Возобновляем таймер для режима на время
                if (gameState.gameMode === 'timed') {
                    gameState.isTimerRunning = true;
                    // Корректируем время начала игры с учетом паузы
                    const currentTime = Date.now();
                    const pausedTime = currentTime - gameState.pauseStartTime;
                    gameState.gameStartTime += pausedTime;
                }
            } else {
                // Поставить на паузу
                pauseOverlay.style.display = 'flex';
                if (currentGameMusicIndex >= 0 && currentGameMusicIndex < gameMusic.length) {
                    gameMusic[currentGameMusicIndex].pause();
                }
                // Останавливаем таймер для режима на время
                if (gameState.gameMode === 'timed') {
                    gameState.isTimerRunning = false;
                    gameState.pauseStartTime = Date.now();
                }
            }
        }

        // Функция updateGameUI() для отображения уровня и комбо:
        function updateGameUI() {
            // Показываем отрицательные очки если они есть
            document.getElementById('score').textContent = gameState.score;
            document.getElementById('attempts').textContent = gameState.attempts;
            document.getElementById('max-attempts').textContent = gameState.maxAttempts;
            
            // Отображаем уровень в зависимости от режима
            if (gameState.gameMode === 'endless') {
                document.getElementById('level-display').textContent = gameState.endlessLevel;
                document.getElementById('progress-text').textContent = `Уровень ${gameState.endlessLevel}`;
            } else {
                document.getElementById('level-display').textContent = gameState.level;
                const progress = Math.min(gameState.score, 50);
                document.getElementById('progress-text').textContent = `${progress}/50`;
            }
            
            const progress = Math.min(gameState.score, 50);
            const percentage = (progress / 50) * 100;
            document.getElementById('level-progress-fill').style.width = percentage + '%';
            
            // Комбо отображается через updateComboDisplay()
        }

        function updateMenuProgress() {
            const progressFill = document.getElementById('level-progress-menu-fill');
            const progressText = document.getElementById('level-progress-menu-text');
                
            if (progressFill && progressText) {
                const levelProgress = (gameState.totalGamesPlayed % 10) * 10;
                progressFill.style.width = levelProgress + '%';
                progressText.textContent = `УРОВЕНЬ: ${Math.floor(gameState.totalGamesPlayed / 10) + 1}`;
            }
        }

        // Система достижений
        function initAchievements() {
            gameState.achievements = [
                // Базовые достижения (оставлены с улучшениями)
                {
                    id: 'first_blood',
                    name: 'Первая кровь',
                    description: 'Разрушьте первый блок',
                    icon: '🎯',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'basic',
                    reward: 'Открывает новые режимы'
                },
                {
                    id: 'combo_master',
                    name: 'Мастер комбо',
                    description: 'Соберите комбо x5',
                    icon: '🔥',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 5,
                    category: 'skill',
                    reward: '+10% к очкам за комбо'
                },
                {
                    id: 'perfect_shot',
                    name: 'Идеальный выстрел',
                    description: 'Попадите 10 раз подряд без промахов',
                    icon: '⭐',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 10,
                    category: 'skill',
                    reward: 'Золотая пушка'
                },
                {
                    id: 'block_destroyer',
                    name: 'Разрушитель блоков',
                    description: 'Разрушьте 50 блоков',
                    icon: '💥',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 50,
                    category: 'progress',
                    reward: 'Увеличивает урон на 20%'
                },
                {
                    id: 'speed_runner',
                    name: 'Спидраннер',
                    description: 'Пройдите уровень менее чем за 30 секунд',
                    icon: '⚡',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'skill',
                    reward: 'Постоянный буст скорости'
                },
                {
                    id: 'boss_slayer',
                    name: 'Убийца боссов',
                    description: 'Победите 2 боссов',
                    icon: '👑',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 2,
                    category: 'boss',
                    reward: 'Королевская пушка'
                },
                {
                    id: 'wind_walker',
                    name: 'Повелитель ветра',
                    description: 'Выиграйте уровень с сильным ветром',
                    icon: '💨',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'environment',
                    reward: 'Иммунитет к ветру'
                },

                // НОВЫЕ ДОСТИЖЕНИЯ - ПРОГРЕСС И СТАТИСТИКА
                {
                    id: 'veteran_player',
                    name: 'Ветеран',
                    description: 'Сыграйте 25 игр',
                    icon: '🎮',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 25,
                    category: 'progress',
                    reward: 'Эксклюзивный скин'
                },
                {
                    id: 'true_marksman',
                    name: 'Истинный снайпер',
                    description: 'Достигните точности 90% в одной игре',
                    icon: '🎯',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'skill',
                    reward: 'Прицел с лазером'
                },
                {
                    id: 'perfectionist',
                    name: 'Перфекционист',
                    description: 'Пройдите уровень без единого промаха',
                    icon: '🏆',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'skill',
                    reward: 'Алмазная пушка'
                },
                // НОВЫЕ ДОСТИЖЕНИЯ - КАМПАНИЯ
                {
                    id: 'campaign_complete',
                    name: 'Завершитель кампании',
                    description: 'Пройдите все 10 уровней кампании',
                    icon: '🚀',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 10,
                    category: 'campaign',
                    reward: 'Космическая пушка'
                },
                {
                    id: 'flawless_victory',
                    name: 'Безупречная победа',
                    description: 'Пройдите уровень кампании с максимальным счетом',
                    icon: '💎',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 5,
                    category: 'campaign',
                    reward: 'Бриллиантовый приз'
                },
                {
                    id: 'time_attacker',
                    name: 'Атакующий время',
                    description: 'Пройдите 5 уровней кампании менее чем за 2 минуты каждый',
                    icon: '⏱️',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 5,
                    category: 'campaign',
                    reward: 'Ускоренная перезарядка'
                },

                // НОВЫЕ ДОСТИЖЕНИЯ - РЕЖИМ НА ВРЕМЯ
                {
                    id: 'time_master',
                    name: 'Повелитель времени',
                    description: 'Наберите 200+ очков в режиме на время',
                    icon: '⌛',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'timed',
                    reward: 'Замедление времени'
                },
                {
                    id: 'rapid_fire',
                    name: 'Скорострел',
                    description: 'Сделайте 20 выстрелов в режиме на время',
                    icon: '🎪',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'timed',
                    reward: 'Ускоренная пушка'
                },
                {
                    id: 'efficiency_expert',
                    name: 'Эксперт эффективности',
                    description: 'Достигните 80% точности в режиме на время',
                    icon: '📊',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'timed',
                    reward: 'Двойные очки'
                },

                // НОВЫЕ ДОСТИЖЕНИЯ - СЕКРЕТНЫЕ
                {
                    id: 'secret_finder',
                    name: 'Искатель секретов',
                    description: 'Найдите скрытый Easter Egg',
                    icon: '🔍',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 3,
                    category: 'secret',
                    reward: 'Секретное оружие',
                    hidden: true
                },
                {
                    id: 'midnight_gamer',
                    name: 'Полуночный игрок',
                    description: 'Играйте между 00:00 и 04:00',
                    icon: '🌙',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'secret',
                    reward: 'Ночное видение',
                    hidden: true
                },
                {
                    id: 'lucky_shot',
                    name: 'Везучий выстрел',
                    description: 'Попадите в блок с максимального расстояния',
                    icon: '🍀',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'secret',
                    reward: 'Увеличивает удачу',
                    hidden: true
                },

                // НОВЫЕ ДОСТИЖЕНИЯ - СЕРИЙНЫЕ
                {
                    id: 'win_streak',
                    name: 'Серия побед',
                    description: 'Выиграйте 5 игр подряд',
                    icon: '📈',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 5,
                    category: 'streak',
                    reward: 'Множитель очков x2'
                },
                {
                    id: 'combo_god',
                    name: 'Бог комбо',
                    description: 'Соберите комбо x15',
                    icon: '👑',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 1,
                    category: 'skill',
                    reward: 'Бесконечное комбо'
                },
                {
                    id: 'ultimate_destroyer',
                    name: 'Абсолютный разрушитель',
                    description: 'Уничтожьте 500 блоков',
                    icon: '💣',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 500,
                    category: 'progress',
                    reward: 'Ядерная пушка'
                }
            ];
            
            // Загружаем прогресс из localStorage
            loadAchievementsProgress();
        }

        // === ФУНКЦИИ ДЛЯ СИСТЕМЫ СКИНОВ ===
        // Инициализация скинов
        function initSkins() {
            loadSkinsProgress();
            setupSkinsEventListeners();
        }

        // Загрузка прогресса скинов
        function loadSkinsProgress() {
            const savedSkins = localStorage.getItem('neonBirdsSkins');
            if (savedSkins) {
                const skinsData = JSON.parse(savedSkins);
                gameState.skins.unlocked = skinsData.unlocked || gameState.skins.unlocked;
                gameState.skins.current = skinsData.current || gameState.skins.current;
            }
        }

        // Сохранение прогресса скинов
        function saveSkinsProgress() {
            localStorage.setItem('neonBirdsSkins', JSON.stringify(gameState.skins));
        }

        // Разблокировка скина
        function unlockSkin(type, skinId) {
            if (!gameState.skins.unlocked[type].includes(skinId)) {
                gameState.skins.unlocked[type].push(skinId);
                saveSkinsProgress();
                
                // Показать уведомление о разблокировке
                showSkinUnlockNotification(type, skinId);
                
                // Обновить отображение скинов
                updateSkinsDisplay();
            }
        }

        // Показать уведомление о разблокировке скина
        function showSkinUnlockNotification(type, skinId) {
            const skin = skinDefinitions[type][skinId];
            const notification = document.createElement('div');
            notification.className = 'skin-unlock-notification';
            notification.innerHTML = `
                <div class="skin-unlock-icon">${skin.icon}</div>
                <div class="skin-unlock-text">
                    <div>НОВЫЙ СКИН!</div>
                    <div>${skin.name}</div>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }, 3000);
        }

        // Обновление отображения скинов
        function updateSkinsDisplay() {
            updateCannonSkinsGrid();
            updateBallSkinsGrid();
        }

        // Заполнение сетки пушек
        function updateCannonSkinsGrid() {
            const grid = document.getElementById('cannon-skins-grid');
            if (!grid) return;
            
            grid.innerHTML = '';
            
            Object.entries(skinDefinitions.cannon).forEach(([skinId, skin]) => {
                const isUnlocked = gameState.skins.unlocked.cannon.includes(skinId);
                const isCurrent = gameState.skins.current.cannon === skinId;
                
                const skinCard = document.createElement('div');
                skinCard.className = `skin-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}`;
                skinCard.innerHTML = `
                    <div class="skin-icon">${skin.icon}</div>
                    <div class="skin-name">${skin.name}</div>
                    <div class="skin-condition">${skin.condition}</div>
                `;
                
                if (isUnlocked) {
                    skinCard.addEventListener('click', () => {
                        selectSkin('cannon', skinId);
                    });
                }
                
                grid.appendChild(skinCard);
            });
        }

        // Заполнение сетки мячей
        function updateBallSkinsGrid() {
            const grid = document.getElementById('ball-skins-grid');
            if (!grid) return;
            
            grid.innerHTML = '';
            
            Object.entries(skinDefinitions.ball).forEach(([skinId, skin]) => {
                const isUnlocked = gameState.skins.unlocked.ball.includes(skinId);
                const isCurrent = gameState.skins.current.ball === skinId;
                
                const skinCard = document.createElement('div');
                skinCard.className = `skin-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}`;
                skinCard.innerHTML = `
                    <div class="skin-icon">${skin.icon}</div>
                    <div class="skin-name">${skin.name}</div>
                    <div class="skin-condition">${skin.condition}</div>
                `;
                
                if (isUnlocked) {
                    skinCard.addEventListener('click', () => {
                        selectSkin('ball', skinId);
                    });
                }
                
                grid.appendChild(skinCard);
            });
        }

        // Выбор скина
        function selectSkin(type, skinId) {
            gameState.skins.current[type] = skinId;
            saveSkinsProgress();
            updateSkinsDisplay();
            
            // Воспроизвести звук выбора
            if (gameState.soundEnabled) {
                playHoverSound();
            }
        }

        // Настройка обработчиков событий для скинов
        function setupSkinsEventListeners() {
            // Кнопка открытия коллекции
            const skinsBtn = document.getElementById('skins-btn');
            if (skinsBtn) {
                skinsBtn.addEventListener('click', function() {
                    playAchievementsSound();
                    document.getElementById('skins-modal').style.display = 'flex';
                    updateSkinsDisplay();
                });
            }
            
            // Кнопка закрытия
            const closeBtn = document.getElementById('skins-close-btn');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    document.getElementById('skins-modal').style.display = 'none';
                });
            }
            
            // Закрытие по клику вне окна
            const modal = document.getElementById('skins-modal');
            if (modal) {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        this.style.display = 'none';
                    }
                });
            }
            
            // Переключение вкладок
            document.querySelectorAll('.skin-tab').forEach(tab => {
                tab.addEventListener('click', function() {
                    document.querySelectorAll('.skin-tab').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    const tabType = this.getAttribute('data-tab');
                    document.getElementById('cannon-skins-grid').style.display = tabType === 'cannon' ? 'grid' : 'none';
                    document.getElementById('ball-skins-grid').style.display = tabType === 'ball' ? 'grid' : 'none';
                });
            });
        }

        // Функция инициализации кампании
        function initCampaign() {
            // Создаем 10 уровней
            gameState.campaign.levels = [];
            for (let i = 1; i <= 10; i++) {
                gameState.campaign.levels.push({
                    number: i,
                    isBoss: i % 5 === 0, // Каждый 5-й уровень - босс
                    locked: i > 1, // Все уровни кроме первого заблокированы
                    completed: false,
                    bestScore: 0
                });
            }
            
            // Загружаем прогресс из localStorage
            loadCampaignProgress();
        }

        // Загрузка прогресса кампании
        function loadCampaignProgress() {
            const savedProgress = localStorage.getItem('neonBirdsCampaignProgress');
            if (savedProgress) {
                const progress = JSON.parse(savedProgress);
                gameState.campaign.levels = progress.levels || gameState.campaign.levels;
                gameState.campaign.completedLevels = progress.completedLevels || 0;
                gameState.campaign.bestScores = progress.bestScores || {};
            }
        }

        // Сохранение прогресса кампании
        function saveCampaignProgress() {
            const progress = {
                levels: gameState.campaign.levels,
                completedLevels: gameState.campaign.completedLevels,
                bestScores: gameState.campaign.bestScores
            };
            localStorage.setItem('neonBirdsCampaignProgress', JSON.stringify(progress));
        }

        // Функция для загрузки блоков уровня кампании
        function loadCampaignBlocks(levelNumber) {
            const levelConfig = campaignLevelsConfig[levelNumber];
            if (!levelConfig || !levelConfig.blocksLayout) {
                console.error('Конфигурация уровня не найдена:', levelNumber);
                return;
            }
            
            // Очищаем существующие блоки
            gameState.blocks = [];
            
            // Создаем блоки из конфигурации
            gameState.blocks = levelConfig.blocksLayout.map(blockConfig => ({
                x: blockConfig.x,
                y: blockConfig.y,
                width: blockConfig.width,
                height: blockConfig.height,
                color: blockConfig.color,
                isGood: blockConfig.isGood,
                isDestroyed: false,
                type: 'normal', // Все блоки в кампании обычные
                hitsRequired: 1,
                hitsTaken: 0
            }));
        }

        function loadAchievementsProgress() {
            const savedProgress = localStorage.getItem('neonBirdsAchievements');
            if (savedProgress) {
                const progress = JSON.parse(savedProgress);
                gameState.achievements.forEach(achievement => {
                    if (progress[achievement.id]) {
                        achievement.progress = progress[achievement.id].progress;
                        achievement.unlocked = progress[achievement.id].unlocked;
                    }
                });
            }
        }

        function saveAchievementsProgress() {
            const progress = {};
            gameState.achievements.forEach(achievement => {
                progress[achievement.id] = {
                    progress: achievement.progress,
                    unlocked: achievement.unlocked
                };
            });
            localStorage.setItem('neonBirdsAchievements', JSON.stringify(progress));
        }

        function updateAchievement(achievementId, progress = 1) {
            const achievement = gameState.achievements.find(a => a.id === achievementId);
            if (!achievement || achievement.unlocked) return;
            
            achievement.progress += progress;
            
            if (achievement.progress >= achievement.maxProgress) {
                achievement.unlocked = true;
                unlockAchievement(achievement);
                
                // Разблокировка скинов по достижениям
                switch(achievementId) {
                    case 'perfect_shot':
                        unlockSkin('cannon', 'golden');
                        break;
                    case 'boss_slayer':
                        unlockSkin('cannon', 'royal');
                        break;
                    case 'veteran_player':
                        unlockSkin('cannon', 'exclusive');
                        break;
                    case 'perfectionist':
                        unlockSkin('cannon', 'diamond');
                        break;
                    case 'campaign_complete':
                        unlockSkin('cannon', 'space');
                        break;
                    case 'ultimate_destroyer':
                        unlockSkin('cannon', 'nuclear');
                        break;
                    case 'combo_master':
                        unlockSkin('ball', 'electric');
                        break;
                }
            }
            
            saveAchievementsProgress();
            updateAchievementsDisplay();
        }

        function unlockAchievement(achievement) {
            // Показываем уведомление
            const notification = document.getElementById('achievement-notification');
            const notificationText = document.getElementById('achievement-notification-text');
            
            notificationText.textContent = `Достижение разблокировано: ${achievement.name}`;
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);

            playAchievementUnlockSound();
            
            // Воспроизводим звук
            if (gameState.soundEnabled) {
                // Добавьте звук разблокировки достижения
            }
        }

        function updateAchievementsDisplay() {
            const achievementsList = document.getElementById('achievements-list');
            if (!achievementsList) return;
            
            achievementsList.innerHTML = '';
            
            gameState.achievements.forEach(achievement => {
                const achievementEl = document.createElement('div');
                achievementEl.className = `achievement-item ${achievement.unlocked ? 'unlocked' : ''}`;
                
                const progressPercent = (achievement.progress / achievement.maxProgress) * 100;
                
                achievementEl.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-info">
                        <div class="achievement-name">${achievement.name}</div>
                        <div class="achievement-desc">${achievement.description}</div>
                        <div class="achievement-progress">
                            <div class="achievement-progress-fill" style="width: ${progressPercent}%"></div>
                        </div>
                    </div>
                `;
                
                achievementsList.appendChild(achievementEl);
            });
        }

        // Игровые режимы
        function initGameMode() {
            switch(gameState.gameMode) {
                case 'classic':
                    gameState.maxAttempts = getMaxAttemptsByDifficulty();
                    gameState.timeLeft = 0;
                    document.getElementById('timer-display').style.display = 'none';
                    // Показываем только нужные элементы для классического режима
                    document.getElementById('level-display-container').style.display = 'none';
                    document.getElementById('progress-container').style.display = 'flex';
                    document.getElementById('attempts-display').style.display = 'block';
                    break;
                    
                case 'timed':
                    gameState.maxAttempts = 999; // Неограниченные попытки
                    gameState.timeLeft = 60; // 60 секунд
                    gameState.isTimerRunning = false; // Таймер не запущен до начала игры
                    document.getElementById('timer-display').style.display = 'block';
                    // Скрываем ненужные элементы для режима на время
                    document.getElementById('level-display-container').style.display = 'none';
                    document.getElementById('progress-container').style.display = 'none';
                    document.getElementById('attempts-display').style.display = 'none';
                    updateTimerDisplay();
                    break;
            }
        }

        function updateGameMode() {
            if (gameState.gameMode === 'timed') {
                gameState.timeLeft -= 0.016; // Примерно 60 FPS
                
                if (gameState.timeLeft <= 0) {
                    gameState.timeLeft = 0;
                    endTimedGame();
                }
                
                updateGameMode();
                updateTimerDisplay();
                
                // Обновляем время игры
                if (gameState.gameStartTime > 0) {
                    gameState.gameTime = (Date.now() - gameState.gameStartTime) / 1000;
                }
            }
        }

        function updateTimerDisplay() {
            const timerDisplay = document.getElementById('timer-display');
            const minutes = Math.floor(gameState.timeLeft / 60);
            const seconds = Math.floor(gameState.timeLeft % 60);
            timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            // Меняем цвет при малом времени
            if (gameState.timeLeft < 10) {
                timerDisplay.style.color = '#ff0000';
                timerDisplay.style.animation = 'pulse 0.5s infinite';
            } else {
                timerDisplay.style.color = '#ff9900';
                timerDisplay.style.animation = 'none';
            }
        }

        function getMaxAttemptsByDifficulty() {
            switch(gameState.difficulty) {
                case 'easy': return 10;
                case 'medium': return 7;
                case 'hard': return 5;
                default: return 5;
            }
        }

        function updateGameStats(isWin) {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            const minutes = Math.floor(gameState.gameTime / 60);
            const seconds = Math.floor(gameState.gameTime % 60);
            const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            // Обновляем статистику
            document.getElementById('stat-score').textContent = gameState.score;
            document.getElementById('stat-attempts').textContent = gameState.attempts;
            document.getElementById('stat-accuracy').textContent = accuracy + '%';
            document.getElementById('stat-time').textContent = timeString;
            document.getElementById('stat-max-combo').textContent = gameState.maxCombo;
            document.getElementById('stat-blocks-destroyed').textContent = gameState.blocksDestroyed;

            // Добавляем расширенную статистику
            updateAdvancedStats();
            
            // Обновляем сообщение
            const winMessage = document.getElementById('win-message');
            const loseMessage = document.getElementById('lose-message');
            
            if (isWin) {
                winMessage.textContent = getWinMessage();
            } else {
                loseMessage.textContent = getLoseMessage();
            }
        }

        function getWinMessage() {
            const messages = [
                'Отличная работа! Вы настоящий мастер!',
                'Победа! Ваши навыки впечатляют!',
                'Уровень пройден! Продолжайте в том же духе!',
                'Идеальное исполнение! Вы великолепны!'
            ];
            return messages[Math.floor(Math.random() * messages.length)];
        }

        function getLoseMessage() {
            const messages = [
                'Не сдавайтесь! Попробуйте еще раз!',
                'Практика ведет к совершенству!',
                'В следующий раз получится лучше!',
                'Проанализируйте свои ошибки и попробуйте снова!'
            ];
            return messages[Math.floor(Math.random() * messages.length)];
        }

        // Установка обработчиков событий
        function setupEventListeners() {
            // Переменные для управления звуком ползунков
            let sliderSoundTimeout = null;

            // Обработчик для ползунка силы
            document.getElementById('power-slider').addEventListener('input', function() {
                document.getElementById('power-value').textContent = this.value + '%';
                
                // Воспроизводим звук сразу при изменении
                playSliderSound();
            });

            document.getElementById('power-slider').addEventListener('mousedown', function() {
                // При начале перемещения ползунка
                playSliderSound();
            });

            // Обработчик для ползунка угла
            document.getElementById('angle-slider').addEventListener('input', function() {
                document.getElementById('angle-value').textContent = this.value + '°';
                if (gameState.cannon) {
                    gameState.cannon.angle = parseInt(this.value);
                }

            // Обработчики для всех кнопок главного меню
            const menuButtons = document.querySelectorAll('#main-screen button, .difficulty-btn, .mode-btn');
            menuButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // При любом клике в меню проверяем и запускаем музыку если нужно
                    setTimeout(() => {
                        if (gameState.musicEnabled && gameState.screen === 'main') {
                            // Проверяем, играет ли музыка
                            const isMusicPlaying = menuMusic.some(music => !music.paused);
                            if (!isMusicPlaying) {
                                playMenuMusic();
                            }
                        }
                    }, 40);
                });
            });
                
                // Воспроизводим звук сразу при изменении
                playSliderSound();
            });

            document.getElementById('angle-slider').addEventListener('mousedown', function() {
                // При начале перемещения ползунка
                playSliderSound();
            });

            // Кнопка игры
            document.getElementById('play-btn').addEventListener('click', startGame);
            
             // Кнопки выбора сложности
            document.querySelectorAll('.difficulty-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
                    this.classList.add('selected');
                    gameState.difficulty = this.getAttribute('data-difficulty');
                    
                    // Скрываем сообщение об ошибке сложности при выборе
                    document.getElementById('difficulty-error').style.display = 'none';
                    
                    // Добавляем звук наведения на кнопки сложности
                    playHoverSound();
                });
                
                // Добавляем звук наведения на кнопки сложности
                btn.addEventListener('mouseenter', function() {
                    playHoverSound();
                });
            });

            // Кнопка продолжения обучения ("Классика")
            document.getElementById('tutorial-continue-btn').addEventListener('click', function() {                
                // Скрываем обучение и показываем игру
                document.getElementById('tutorial-screen').style.display = 'none';
                document.getElementById('game-screen').style.display = 'flex';
                gameState.screen = 'game';
                
                // Запускаем игровую музыку с задержкой
                setTimeout(() => {
                    playGameMusic();
                }, 100);
                
                // Начинаем игровой цикл
                startGameLoop();
            });
            
            // Кнопка продолжения обучения ("На время")
            document.getElementById('tutorial-timed-continue-btn').addEventListener('click', function() {                
                // Скрываем обучение и показываем игру
                document.getElementById('tutorial-timed-screen').style.display = 'none';
                document.getElementById('game-screen').style.display = 'flex';
                gameState.screen = 'game';
                
                // Запускаем таймер для режима на время
                gameState.isTimerRunning = true;
                gameState.gameStartTime = Date.now();
                
                // Запускаем игровую музыку с задержкой
                setTimeout(() => {
                    playGameMusic();
                }, 100);
                
                // Начинаем игровой цикл
                startGameLoop();
            });

            document.getElementById('tutorial-campaign-continue-btn').addEventListener('click', function() {                
                // Скрываем обучение и показываем экран выбора уровней кампании
                document.getElementById('tutorial-campaign-screen').style.display = 'none';
                showCampaignLevelsScreen();
            });

            // Кнопка возврата в меню с экрана завершения timed-режима
            document.getElementById('timed-menu-btn').addEventListener('click', function() {
                resetGame();

                // Останавливаем только игровую музыку
                stopAllGameMusic();
                
                // ВОССТАНАВЛИВАЕМ фон и музыку меню ОДИН раз
                restoreMenuBackground();
                
                // Запускаем музыку меню с задержкой, но проверяем, не играет ли она уже
                setTimeout(() => {
                    if (gameState.musicEnabled) {
                        const isMusicPlaying = menuMusic.some(music => !music.paused);
                        if (!isMusicPlaying) {
                            playMenuMusic();
                        }
                    }
                }, 100);

                showMainScreen();
            });
                        
            // Кнопка запуска мяча
            document.getElementById('launch-btn').addEventListener('click', launchBall);
            
            // Кнопка выхода
            document.getElementById('exit-btn').addEventListener('click', function() {
                playExitSound(); // Звук нажатия на кнопку выхода
                document.getElementById('exit-modal').style.display = 'flex';
            });
            
            // Кнопки подтверждения выхода
            document.getElementById('confirm-exit').addEventListener('click', function() {
                document.getElementById('exit-modal').style.display = 'none';
                document.getElementById('pause-overlay').style.display = 'none';
                
                // Останавливаем только игровую музыку
                stopAllGameMusic();
                
                resetGame();
                
                // ВОССТАНАВЛИВАЕМ фон и музыку меню ОДИН раз
                restoreMenuBackground();
                
                // Запускаем музыку меню с задержкой, но проверяем, не играет ли она уже
                setTimeout(() => {
                    if (gameState.musicEnabled) {
                        const isMusicPlaying = menuMusic.some(music => !music.paused);
                        if (!isMusicPlaying) {
                            playMenuMusic();
                        }
                    }
                }, 400);
                
                showMainScreen();
            });

            document.getElementById('cancel-exit').addEventListener('click', function() {
                document.getElementById('exit-modal').style.display = 'none';
            });
            
            // Кнопки возврата в меню с экранов результатов
            document.getElementById('win-menu-btn').addEventListener('click', function() {
                resetGame();

                // Останавливаем только игровую музыку
                stopAllGameMusic();
                
                // ВОССТАНАВЛИВАЕМ фон и музыку меню ОДИН раз
                restoreMenuBackground();
                
                // Запускаем музыку меню с задержкой, но проверяем, не играет ли она уже
                setTimeout(() => {
                    if (gameState.musicEnabled) {
                        const isMusicPlaying = menuMusic.some(music => !music.paused);
                        if (!isMusicPlaying) {
                            playMenuMusic();
                        }
                    }
                }, 100);

                showMainScreen();
            });

            // Кнопка возврата в меню с экрана победы классического режима
            document.getElementById('classic-win-menu-btn').addEventListener('click', function() {
                playHoverSound();
                document.getElementById('result-screen').style.display = 'none';
                showMainScreen();
            });
            
            document.getElementById('campaign-menu-btn').addEventListener('click', function() {
                resetGame();

                // Останавливаем только игровую музыку
                stopAllGameMusic();
                
                // ВОССТАНАВЛИВАЕМ фон и музыку меню ОДИН раз
                restoreMenuBackground();
                
                // Запускаем музыку меню с задержкой, но проверяем, не играет ли она уже
                setTimeout(() => {
                    if (gameState.musicEnabled) {
                        const isMusicPlaying = menuMusic.some(music => !music.paused);
                        if (!isMusicPlaying) {
                            playMenuMusic();
                        }
                    }
                }, 100);
                showMainScreen();
            });
            
            // Кнопки управления звуком
            document.getElementById('mute-sound-btn').addEventListener('click', toggleSound);
            document.getElementById('mute-music-btn').addEventListener('click', toggleMusic);

            // Кнопка достижений - переключатель (открыть/закрыть)
            document.getElementById('achievements-btn').addEventListener('click', function() {
                playAchievementsSound();
                const achievementsPanel = document.getElementById('achievements-panel');
                
                if (achievementsPanel.style.display === 'block') {
                    achievementsPanel.style.display = 'none';
                } else {
                    achievementsPanel.style.display = 'block';
                    updateAchievementsDisplay();
                }
            });
                    
            // Обработка изменения размера окна
            window.addEventListener('resize', function() {
                resizeCanvas();
                updateBackground();
            });

            // Обработчик паузы по клавише ESC
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && gameState.screen === 'game') {
                    togglePause();
                }
            });

            // Кнопки паузы
            document.getElementById('continue-btn').addEventListener('click', togglePause);
            document.getElementById('pause-quit-btn').addEventListener('click', function() {
                // Останавливаем таймер при выходе в меню
                if (gameState.gameMode === 'timed') {
                    gameState.isTimerRunning = false;
                }
                document.getElementById('pause-confirm-overlay').style.display = 'flex';
            });

            document.getElementById('pause-confirm-yes').addEventListener('click', function() {
                document.getElementById('pause-confirm-overlay').style.display = 'none';
                document.getElementById('pause-overlay').style.display = 'none';
                
                // Останавливаем только игровую музыку
                stopAllGameMusic();
                
                resetGame();
                
                // ВОССТАНАВЛИВАЕМ фон и музыку меню ОДИН раз
                restoreMenuBackground();
                
                // Запускаем музыку меню с задержкой, но проверяем, не играет ли она уже
                setTimeout(() => {
                    if (gameState.musicEnabled) {
                        const isMusicPlaying = menuMusic.some(music => !music.paused);
                        if (!isMusicPlaying) {
                            playMenuMusic();
                        }
                    }
                }, 100);
                
                showMainScreen();
            });

            document.getElementById('pause-confirm-no').addEventListener('click', function() {
                document.getElementById('pause-confirm-overlay').style.display = 'none';
            });

            // Добавьте кнопку паузы в игровой интерфейс
            const gameHeader = document.querySelector('.game-header');
            const pauseButtonHTML = `<button class="control-btn" id="pause-btn" style="margin-left: 1rem;">ПАУЗА</button>`;
            gameHeader.querySelector('.game-stats').insertAdjacentHTML('beforeend', pauseButtonHTML);

            document.getElementById('pause-btn').addEventListener('click', togglePause);
            
            // Закрытие панели достижений
            document.getElementById('achievements-panel').addEventListener('click', function(e) {
                if (e.target === this) {
                    this.style.display = 'none';
                }
            });
            
            // Выбор режима игры
            document.querySelectorAll('.mode-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    // Воспроизводим звук выбора режима
                    playSelectModeSound();

                    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('selected'));
                    this.classList.add('selected');
                    gameState.gameMode = this.getAttribute('data-mode');

                    // Скрываем сообщение об ошибке режима при выборе
                    document.getElementById('mode-error').style.display = 'none';

                    // Показываем/скрываем контейнер сложности только для классического режима
                    const difficultyContainer = document.getElementById('difficulty-container');
                    const progressContainer = document.getElementById('progress-container-menu');
                    
                    if (gameState.gameMode === 'classic') {
                        difficultyContainer.style.display = 'flex';
                        progressContainer.style.display = 'none'; // Скрываем прогресс
                        // Сбрасываем выбранную сложность при переключении режимов
                        gameState.difficulty = null;
                        document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
                    } 
                    else {
                        difficultyContainer.style.display = 'none';
                        progressContainer.style.display = 'none'; // Скрываем прогресс для других режимов
                        // Сбрасываем сложность для неклассических режимов
                        gameState.difficulty = null;
                        document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
                    }
                    
                    // ОБНОВЛЯЕМ МАКЕТ МЕНЮ ПРИ СМЕНЕ РЕЖИМА С ЗАДЕРЖКОЙ
                    setTimeout(() => {
                        updateMenuLayout();
                    }, 10);
                });
            });

            // Кнопка настроек
            document.getElementById('settings-btn').addEventListener('click', function() {
                document.getElementById('settings-panel').style.display = 'block';
            });
            
            // Сохранение настроек
            document.getElementById('settings-save').addEventListener('click', function() {
                applyAudioSettings();
                document.getElementById('settings-panel').style.display = 'none';
            });
            
            // Отмена настроек
            document.getElementById('settings-cancel').addEventListener('click', function() {
                cancelSettings();
                document.getElementById('settings-panel').style.display = 'none';
            });
                        
            // Обновление отображения громкости
            document.getElementById('music-volume-slider').addEventListener('input', updateVolumeDisplays);
            document.getElementById('sound-volume-slider').addEventListener('input', updateVolumeDisplays);

            // Кнопка назад в экране выбора уровней кампании
            document.getElementById('campaign-back-btn').addEventListener('click', function() {
                showMainScreen();
            });
        }

        // Переключение звуковых эффектов
        function toggleSound() {
            gameState.soundEnabled = !gameState.soundEnabled;
            document.getElementById('mute-sound-btn').textContent = `ЗВУК: ${gameState.soundEnabled ? 'ВКЛ' : 'ВЫКЛ'}`;
        }

        // Переключение музыки
        function toggleMusic() {
            gameState.musicEnabled = !gameState.musicEnabled;
            document.getElementById('mute-music-btn').textContent = `МУЗЫКА: ${gameState.musicEnabled ? 'ВКЛ' : 'ВЫКЛ'}`;
            
            if (gameState.musicEnabled) {
                // Если музыка включается
                if (gameState.screen === 'main') {
                    playMenuMusic();
                } else if (gameState.screen === 'game') {
                    playGameMusic();
                }
            } else {
                // Если музыка выключается
                if (gameState.screen === 'main') {
                    stopAllMusic();
                } else if (gameState.screen === 'game') {
                    stopAllGameMusic();
                }
            }
        }

        // Запуск игры
        function startGame() {
            const nicknameInput = document.getElementById('nickname-input');
            const nickname = nicknameInput.value.trim();
            
            // Проверяем, введен ли ник
            if (!nickname) {
                playErrorSound();
                document.getElementById('nickname-error').style.display = 'block';
                
                // Анимация для привлечения внимания
                nicknameInput.classList.add('shake');
                setTimeout(() => {
                    nicknameInput.classList.remove('shake');
                }, 500);
                return;
            } else {
                document.getElementById('nickname-error').style.display = 'none';
            }
            
            // Проверяем, выбран ли режим игры
            if (!gameState.gameMode) {
                playErrorSound();
                document.getElementById('mode-error').style.display = 'block';
                
                // Анимация для привлечения внимания
                const modeSelection = document.getElementById('mode-selection');
                modeSelection.classList.add('shake');
                setTimeout(() => {
                    modeSelection.classList.remove('shake');
                }, 500);
                return;
            } else {
                if (gameState.gameMode === 'campaign') {
                    // Для режима кампании показываем экран выбора уровней
                    showCampaignLevelsScreen();
                    return;
                }
            }

            // Для классического режима проверяем, выбрана ли сложность
            if (gameState.gameMode === 'classic' && !gameState.difficulty) {
                playErrorSound();
                document.getElementById('difficulty-error').style.display = 'block';
                
                // Анимация для привлечения внимания
                const difficultyButtons = document.querySelector('.difficulty-buttons');
                if (difficultyButtons) {
                    difficultyButtons.classList.add('shake');
                    setTimeout(() => {
                        difficultyButtons.classList.remove('shake');
                    }, 500);
                }
                return;
            } else {
                document.getElementById('difficulty-error').style.display = 'none';
            }
            
            // Воспроизводим звук нажатия на кнопку "Играть"
            playPlaySound();

            // ЗАКРЫВАЕМ ПАНЕЛЬ ДОСТИЖЕНИЙ ПЕРЕД ЗАПУСКОМ ИГРЫ
            document.getElementById('achievements-panel').style.display = 'none';
            
            // Сохраняем имя игрока
            gameState.playerName = nickname;
            document.getElementById('player-name').textContent = nickname;
            
            // Устанавливаем количество попыток в зависимости от сложности
            switch(gameState.difficulty) {
                case 'easy':
                    gameState.maxAttempts = 10;
                    break;
                case 'medium':
                    gameState.maxAttempts = 7;
                    break;
                case 'hard':
                    gameState.maxAttempts = 5;
                    break;
                default:
                    // Для неклассических режимов устанавливаем значения по умолчанию
                    if (gameState.gameMode === 'timed') {
                        gameState.maxAttempts = 999;
                    }
            }

            // Инициализируем игровой режим
            initGameMode();
            
            // Записываем время начала игры
            gameState.gameStartTime = Date.now();
            gameState.gameTime = 0;
            
            // Останавливаем музыку меню с задержкой
            setTimeout(() => {
                stopAllMusic();
                
                // Проверяем, нужно ли показывать обучение по новым правилам
                const tutorialKey = `neonBirdsTutorial_${gameState.gameMode}_${nickname}`;
                const tutorialData = localStorage.getItem(tutorialKey);
                let showTutorial = true;

                if (tutorialData) {
                    const data = JSON.parse(tutorialData);
                    // Если данные есть и ник совпадает - не показываем обучение для этого режима
                    if (data.nickname === nickname && data.gameMode === gameState.gameMode) {
                        showTutorial = false;
                    }
                    // Во всех остальных случаях (смена ника или режима) - показываем обучение
                }

                if (showTutorial) {
                    // Сохраняем информацию о показе обучения для этого ника и режима
                    const newTutorialData = {
                        nickname: nickname,
                        gameMode: gameState.gameMode,
                        timestamp: Date.now()
                    };
                    localStorage.setItem(tutorialKey, JSON.stringify(newTutorialData));
                    
                    // Показываем соответствующее обучение в зависимости от режима
                    document.getElementById('main-screen').style.display = 'none';
                    
                    if (gameState.gameMode === 'classic') {
                        document.getElementById('tutorial-screen').style.display = 'flex';
                        gameState.screen = 'tutorial';
                    } else if (gameState.gameMode === 'timed') {
                        document.getElementById('tutorial-timed-screen').style.display = 'flex';
                        gameState.screen = 'tutorial-timed';
                     } else if (gameState.gameMode === 'campaign') {
                        document.getElementById('tutorial-campaign-screen').style.display = 'flex';
                        gameState.screen = 'tutorial-campaign';
                    }
                    
                    // Останавливаем всю музыку во время обучения
                    stopAllMusic();
                    stopAllGameMusic();
                } else {
                    // Показываем игровой экран без обучения
                    startGameDirectly();
                }

                // Функция для прямого запуска игры (без обучения)
                function startGameDirectly() {
                    document.getElementById('main-screen').style.display = 'none';
                    document.getElementById('game-screen').style.display = 'flex';
                    gameState.screen = 'game';

                    // Обновляем фон для игры (скрываем анимации, но оставляем фон)
                    updateBackground();

                    // Показываем подсказку управления
                    document.getElementById('controls-hint').style.display = 'block';

                    if (gameState.gameMode === 'timed') {
                        gameState.isTimerRunning = true;
                        gameState.gameStartTime = Date.now();
                        gameState.timeLeft = 60;
                        updateTimerDisplay();
                    }
                    
                    // Запускаем игровую музыку с задержкой
                    setTimeout(() => {
                        playGameMusic();
                    }, 100);

                    // Запускаем таймер для режима на время
                    if (gameState.gameMode === 'timed') {
                        gameState.isTimerRunning = true;
                        gameState.gameStartTime = Date.now();
                    }

                    // Начинаем игровой цикл
                    startGameLoop();

                    // Улучшаем баланс игры
                    improveGameBalance();
                }
            }, 100);
            return;
        }

        // ДОБАВЬТЕ эту функцию для принудительного восстановления фона:
        function restoreMenuBackground() {
            const cyberBackground = document.getElementById('cyber-background');
            const neonGrid = document.getElementById('neon-grid');
            const floatingParticles = document.getElementById('floating-particles');
            
            // Принудительно показываем все элементы фона
            cyberBackground.style.display = 'block';
            neonGrid.style.display = 'block';
            floatingParticles.style.display = 'block';
            
            // Пересоздаем анимации
            createCyberBackground();
        }

        // Показать главный экран
        function showMainScreen() {
            // Останавливаем только игровую музыку
            stopAllGameMusic();
            
            document.getElementById('main-screen').style.display = 'flex';
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('result-screen').style.display = 'none';
            document.getElementById('tutorial-screen').style.display = 'none';
            document.getElementById('tutorial-timed-screen').style.display = 'none';
            document.getElementById('tutorial-campaign-screen').style.display = 'none';
            document.getElementById('campaign-levels-screen').style.display = 'none';
            
            // Скрываем ВСЕ экраны результатов
            document.getElementById('win-screen').style.display = 'none';
            document.getElementById('lose-screen').style.display = 'none';
            document.getElementById('timed-result-screen').style.display = 'none';
            
            gameState.screen = 'main';

            // Скрываем панель достижений при входе в меню
            document.getElementById('achievements-panel').style.display = 'none';

            // Скрываем подсказку управления в меню
            document.getElementById('controls-hint').style.display = 'none';

            // Скрываем индикатор ветра в главном меню
            document.getElementById('wind-indicator').style.display = 'none';

            // Обновляем макет меню при возврате с небольшой задержкой
            setTimeout(() => {
                updateMenuLayout();
            }, 50);

            // ВОССТАНАВЛИВАЕМ фон меню
            updateBackground();
            createCyberBackground();
                    
            // ОДИН раз запускаем музыку меню при возврате в главное меню
            setTimeout(() => {
                if (gameState.musicEnabled) {
                    // Проверяем, не играет ли уже музыка меню
                    const isMusicPlaying = menuMusic.some(music => !music.paused);
                    if (!isMusicPlaying) {
                        playMenuMusic();
                    }
                }
            }, 200); // Увеличиваем задержку для гарантии
                    
            // Обновляем таблицу лидеров
            updateLeaderboard();

            // Сбрасываем состояние игры
            resetGame();
        }

        // Показать экран выбора уровней кампании
        function showCampaignLevelsScreen() {
            document.getElementById('main-screen').style.display = 'none';
            document.getElementById('campaign-levels-screen').style.display = 'flex';
            gameState.screen = 'campaign-levels';
            
            // Обновляем фон
            updateBackground();
            
            // Заполняем сетку уровней
            updateLevelsGrid();
            
            // Обновляем статистику
            updateCampaignStats();

             // Обновляем текст аудио кнопок
            updateAudioButtonsText();

            // ВОССТАНАВЛИВАЕМ МУЗЫКУ МЕНЮ
            setTimeout(() => {
                if (gameState.musicEnabled) {
                    const isMusicPlaying = menuMusic.some(music => !music.paused);
                    if (!isMusicPlaying) {
                        playMenuMusic();
                    }
                }
            }, 100);
        }

        function updateAudioButtonsText() {
            document.getElementById('mute-sound-btn').textContent = `ЗВУК: ${gameState.soundEnabled ? 'ВКЛ' : 'ВЫКЛ'}`;
            document.getElementById('mute-music-btn').textContent = `МУЗЫКА: ${gameState.musicEnabled ? 'ВКЛ' : 'ВЫКЛ'}`;
        }

        // Обновление сетки уровней
        function updateLevelsGrid() {
            const levelsGrid = document.getElementById('levels-grid');
            levelsGrid.innerHTML = '';
            
            gameState.campaign.levels.forEach(level => {
                const levelButton = document.createElement('button');
                levelButton.className = 'level-button';
                
                if (level.locked) {
                    levelButton.classList.add('locked');
                }
                
                if (level.isBoss) {
                    levelButton.classList.add('boss-level');
                }
                
                if (level.completed) {
                    levelButton.classList.add('completed');
                }
                
                levelButton.innerHTML = `
                    ${level.isBoss ? '<div class="level-boss-icon">👑</div>' : '<div class="level-number">' + level.number + '</div>'}
                    <div class="level-type">${level.isBoss ? 'БОСС' : 'УРОВЕНЬ'}</div>
                    ${level.completed ? '<div style="font-size:0.8rem;margin-top:5px;">★ ' + level.bestScore + '</div>' : ''}
                `;
                
                levelButton.addEventListener('click', () => {
                    if (!level.locked) {
                        startCampaignLevel(level.number);
                    }
                });
                
                levelsGrid.appendChild(levelButton);
            });
        }

        // Обновление статистики кампании
        function updateCampaignStats() {
            const completedCount = gameState.campaign.levels.filter(level => level.completed).length;
            const progressPercent = Math.round((completedCount / 10) * 100);
            
            document.getElementById('campaign-progress').textContent = progressPercent + '%';
            
            // Рассчитываем лучший общий счет
            let bestTotalScore = 0;
            gameState.campaign.levels.forEach(level => {
                if (level.bestScore > bestTotalScore) {
                    bestTotalScore = level.bestScore;
                }
            });
            
            document.getElementById('campaign-best-score').textContent = bestTotalScore;
        }

        function updateMenuLayout() {
            const difficultyContainer = document.querySelector('.difficulty-selection');
            const progressContainer = document.querySelector('.progress-container-menu');
            const playButton = document.getElementById('play-btn');
            
            // Проверяем существование элементов перед работой с ними
            if (!difficultyContainer || !progressContainer || !playButton) {
                return;
            }
            
            // Сначала скрываем все дополнительные секции
            difficultyContainer.style.display = 'none';
            progressContainer.style.display = 'none';
            
            // Показываем нужные секции в зависимости от режима
            switch(gameState.gameMode) {
                case 'classic':
                    difficultyContainer.style.display = 'flex';
                    // Перемещаем кнопку "Играть" после выбора сложности
                    difficultyContainer.parentNode.insertBefore(playButton, difficultyContainer.nextSibling);
                    break;
                    
                case 'timed':
                    // Ничего дополнительного не показываем
                    // Кнопка "Играть" остается на своем месте
                    break;
            }
        }
        
        // Сброс состояния игры
        function resetGame() {
            gameState.score = 0;
            gameState.attempts = 0;
            gameState.blocks = [];
            gameState.ball = null;
            gameState.cannon = null;
            gameState.isBallFlying = false;
            gameState.isTimerRunning = false;
            gameState.timeLeft = 60;
            gameState.gameStartTime = 0;
            gameState.totalShots = 0;
            gameState.successfulShots = 0;
            gameState.blocksDestroyed = 0;
            gameState.maxCombo = 0;
            gameState.combo = 0;
            gameState.comboMultiplier = 1;

            // Сбрасываем комбо при выходе из игры/обновлении страницы
            resetCombo();

            // Останавливаем ТОЛЬКО игровую музыку, но не музыку меню
            stopAllGameMusic();
                            
            // Сбрасываем UI
            document.getElementById('score').textContent = '0';
            document.getElementById('attempts').textContent = '0';
            
            // Сбрасываем ползунки
            document.getElementById('angle-slider').value = 45;
            document.getElementById('power-slider').value = 50;
            document.getElementById('angle-value').textContent = '45°';
            document.getElementById('power-value').textContent = '50%';
        }

        // Изменение размера canvas
        function resizeCanvas() {
            const gameContainer = document.querySelector('.game-container');
            canvas.width = gameContainer.clientWidth;
            canvas.height = gameContainer.clientHeight;
            
            gameState.gameWidth = canvas.width;
            gameState.gameHeight = canvas.height;
            updateBackground();
        }

        // Запуск игрового цикла
        function startGameLoop() {
            // Пересчитываем размеры canvas после показа игрового экрана
            setTimeout(() => {
                resizeCanvas();
                initGame();
                
                // Запускаем игровой цикл
                function gameLoop() {
                    if (gameState.screen === 'game') {
                        updateGame();
                        renderGame();
                        requestAnimationFrame(gameLoop);
                    }
                }
                
                gameLoop();
            }, 100); // Небольшая задержка для гарантии правильного расчета размеров
        }

        // Инициализация игровых объектов
        function initGame() {
            // Создаем пушку - размещаем внизу слева
            gameState.cannon = {
                x: 100,
                y: gameState.gameHeight - 150, // поднимаем пушку выше от нижнего края
                width: 60,
                height: 30,
                angle: 45,
                color: '#ff00ff'
            };

            // Правильная позиция мяча относительно пушки
            const angleRad = gameState.cannon.angle * Math.PI / 180;
            const ballOffsetX = Math.cos(angleRad) * gameState.cannon.width;
            const ballOffsetY = -Math.sin(angleRad) * gameState.cannon.width;
            
            // Создаем мяч - рядом с пушкой
            gameState.ball = {
                x: gameState.cannon.x + ballOffsetX,
                y: gameState.cannon.y + ballOffsetY,
                radius: 15,
                color: '#ff9900',
                velocityX: 0,
                velocityY: 0,
                isMoving: false,
                hasHitBoundary: false,
                wasLaunched: false
            };
            
            // СОЗДАЕМ БЛОКИ В ЗАВИСИМОСТИ ОТ РЕЖИМА
            if (gameState.gameMode === 'campaign' && gameState.currentCampaignLevel) {
                // Для кампании используем фиксированное расположение
                loadCampaignBlocks(gameState.currentCampaignLevel);
            } else {
                // Для других режимов генерируем случайные блоки
                generateBlocks();
            }
            
            // Обновляем отображение
            updateGameUI();
        }

        // Генерация блоков
        function generateBlocks() {
            gameState.blocks = [];
            
            // Количество блоков в зависимости от сложности
            let blockCount;
            switch(gameState.difficulty) {
                case 'easy':
                    blockCount = 6;
                    break;
                case 'medium':
                    blockCount = 9;
                    break;
                case 'hard':
                    blockCount = 12;
                    break;
                default:
                    blockCount = 9; // по умолчанию
            }
            
           // Генерируем блоки - размещаем их в видимой центральной части экрана
            for (let i = 0; i < blockCount; i++) {
                let validPosition = false;
                let attempts = 0;
                let block;
                
                // Пытаемся найти валидную позицию для блока
                while (!validPosition && attempts < 100) {
                    attempts++;
                    
                    // Размер блоков
                    const width = 60;
                    const height = 40;
                    
                    // ВИДИМАЯ ОБЛАСТЬ - БЛИЖЕ к пушке
                    const minX = gameState.gameWidth * 0.3;
                    const maxX = gameState.gameWidth * 0.8 - width;
                    const minY = 100;
                    const maxY = gameState.gameHeight * 0.7 - height;
                    
                    const x = Math.random() * (maxX - minX) + minX;
                    const y = Math.random() * (maxY - minY) + minY;
                    
                    // Случайный тип блока (70% - хорошие, 30% - плохие)
                    const isGood = Math.random() < 0.7;
                    
                    block = {
                        x: x,
                        y: y,
                        width: width,
                        height: height,
                        color: isGood ? '#00f3ff' : '#ff0000',
                        isGood: isGood,
                        isDestroyed: false
                    };
                    
                    // Проверяем, не пересекается ли блок с другими блоками
                    validPosition = true;
                    for (const otherBlock of gameState.blocks) {
                        if (blocksIntersect(block, otherBlock)) {
                            validPosition = false;
                            break;
                        }
                    }
                    
                    // Дополнительная проверка расстояния
                    for (const otherBlock of gameState.blocks) {
                        const centerX1 = block.x + block.width/2;
                        const centerY1 = block.y + block.height/2;
                        const centerX2 = otherBlock.x + otherBlock.width/2;
                        const centerY2 = otherBlock.y + otherBlock.height/2;
                        
                        const distance = Math.sqrt(
                            Math.pow(centerX1 - centerX2, 2) + 
                            Math.pow(centerY1 - centerY2, 2)
                        );
                        if (distance < 80) { // минимальное расстояние между блоками
                            validPosition = false;
                            break;
                        }
                    }
                }
                
                if (validPosition) {
                    gameState.blocks.push(block);
                }
            }
        }

        // Проверка пересечения блоков
        function blocksIntersect(block1, block2) {
            return block1.x < block2.x + block2.width &&
                   block1.x + block1.width > block2.x &&
                   block1.y < block2.y + block2.height &&
                   block1.y + block1.height > block2.y;
        }

        // Проверка столкновений
        function checkCollisions() {
            if (!gameState.ball) return;
            
            for (let i = 0; i < gameState.blocks.length; i++) {
                const block = gameState.blocks[i];
                
                if (block.isDestroyed) continue;
                
                // Проверяем столкновение мяча с блоком
                if (ballBlockCollision(gameState.ball, block)) {
                    // Обрабатываем столкновение
                    handleBlockHit(block);
                    
                    // Уничтожаем блок
                    block.isDestroyed = true;
                    
                    // Сбрасываем мяч
                    resetBall();
                    break;
                }
            }
        }

        // Проверка столкновения мяча с блоком
        function ballBlockCollision(ball, block) {
            // Находим ближайшую точку на блоке к центру мяча
            const closestX = Math.max(block.x, Math.min(ball.x, block.x + block.width));
            const closestY = Math.max(block.y, Math.min(ball.y, block.y + block.height));
            
            // Вычисляем расстояние от центра мяча до этой точки
            const distanceX = ball.x - closestX;
            const distanceY = ball.y - closestY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
            
            // Если расстояние меньше радиуса мяча, есть столкновение
            return distance < ball.radius;
        }

        // Исправленная функция обработки попадания в блок
        function handleBlockHit(block) {
            // Цепная реакция - несколько блоков за один выстрел
            gameState.blocksHitThisShot = (gameState.blocksHitThisShot || 0) + 1;
            if (gameState.blocksHitThisShot >= 5) {
                updateAchievement('chain_reaction', 1);
            }
            
            // Везучий выстрел - попадание с большого расстояния
            const distance = Math.sqrt(
                Math.pow(block.x - gameState.cannon.x, 2) + 
                Math.pow(block.y - gameState.cannon.y, 2)
            );
            if (distance > 800) { // расстояние больше 800 пикселей
                updateAchievement('lucky_shot', 1);
            }

            // Обновляем комбо
            updateCombo(block.isGood);
            
            gameState.blocksDestroyed++;
            gameState.successfulShots++;
            
            // Обновляем достижения
            updateAchievement('first_blood', 1);
            updateAchievement('block_destroyer', 1);
            
            // Создаем взрыв при попадании
            createExplosion(
                block.x + block.width/2, 
                block.y + block.height/2, 
                block.color, 
                block.type === 'boss' ? 30 : 15
            );
            
            if (block.isGood) {
                // ВАЖНО: начисляем 10 очков без применения множителя комбо
                gameState.score += 10;
                
                playGoodHitSound();
                showEnhancedMessage(goodMessages[Math.floor(Math.random() * goodMessages.length)], 'good');

                // Показываем попап комбо для комбо >= 2
                if (gameState.combo >= 2) {
                    showComboPopup(gameState.combo);
                }

                if (gameState.gameMode === 'classic' && gameState.score >= 50) {
                    endGameWithStats(true);
                    return;
                }

                if (gameState.gameMode === 'campaign' && gameState.score >= 50) {
                    completeCampaignLevel(true);
                    return;
                }
            } else {
                gameState.score -= 5;
                playBadHitSound();
                showEnhancedMessage(badMessages[Math.floor(Math.random() * badMessages.length)], 'bad');
                showRedEffect();
                screenShake(3, 300);
            }
            
            updateGameUI();
            resetBall();
            checkAndStartNewRound();
        }

        // Проверка и запуск нового раунда
        function checkAndStartNewRound() {
            // ДЛЯ КАМПАНИИ НЕ СОЗДАЕМ НОВЫЕ БЛОКИ
            if (gameState.gameMode === 'campaign') {
                return;
            }
            
            // Проверяем, остались ли неповрежденные ПРАВИЛЬНЫЕ блоки
            const remainingGoodBlocks = gameState.blocks.filter(b => !b.isDestroyed && b.isGood).length;
            
            // Если ПРАВИЛЬНЫХ блоков не осталось - создаем новый раунд
            if (remainingGoodBlocks === 0) {
                setTimeout(() => {
                    // Для режима "На время" создаем новые блоки (бесконечные раунды)
                    if (gameState.gameMode === 'timed') {
                        gameState.blocks = [];
                        generateBlocks();
                    }
                    // Для классического режима создаем новые блоки только если игрок еще не выиграл
                    else if (gameState.score < 50 && gameState.attempts < gameState.maxAttempts) {
                        gameState.blocks = [];
                        generateBlocks();
                    }
                }, 1500);
            }
        }

        // Показать сообщение
        function showMessage(text, type) {
            const messageEl = document.getElementById('message');
            messageEl.textContent = text;
            messageEl.className = `message ${type}-message`;
            messageEl.style.opacity = '1';
            
            // Скрываем сообщение через 2 секунды
            setTimeout(() => {
                messageEl.style.opacity = '0';
            }, 2000);
        }

        // Показать красный эффект
        function showRedEffect() {
            const overlay = document.getElementById('red-overlay');
            overlay.style.opacity = '1';
            
            // Скрываем эффект через 3 секунды
            setTimeout(() => {
                overlay.style.opacity = '0';
            }, 3000);
        }

        // Сброс мяча
        function resetBall() {
            if (!gameState.ball || !gameState.cannon) return;

            // Вычисляем позицию шарика в конце ствола пушки
            const angleRad = gameState.cannon.angle * Math.PI / 180;
            const ballOffsetX = Math.cos(angleRad) * gameState.cannon.width;
            const ballOffsetY = -Math.sin(angleRad) * gameState.cannon.width;
            
            gameState.ball.x = gameState.cannon.x + ballOffsetX;
            gameState.ball.y = gameState.cannon.y + ballOffsetY;
            gameState.ball.velocityX = 0;
            gameState.ball.velocityY = 0;
            gameState.isBallFlying = false;
            gameState.ball.hasHitBoundary = false;
            
            
            
            updateGameUI();
            
            // Проверяем, не закончились ли попытки
            if (gameState.gameMode === 'classic' && gameState.attempts >= gameState.maxAttempts && gameState.score < 50) {
                endGameWithStats(false);
                return;
            }

            if (gameState.gameMode === 'campaign' && gameState.attempts >= gameState.maxAttempts && gameState.score < 50) {
                completeCampaignLevel(false);
                return;
            }
                    
            checkAndStartNewRound();
        }

        // Запуск мяча
        function launchBall() {
            if (gameState.isBallFlying || !gameState.ball || !gameState.cannon) return;

            // Увеличиваем счетчик выстрелов
            gameState.totalShots++;
            gameState.attempts++;

            // Отмечаем что мяч был запущен
            gameState.ball.wasLaunched = true;

            // Сбрасываем счетчик блоков за выстрел
            gameState.blocksHitThisShot = 0;
            
            // Воспроизводим звук выстрела
            playShootSound();
            createExplosion(gameState.ball.x, gameState.ball.y, gameState.ball.color, 10); // Эффект при выстреле
            
            const angle = gameState.cannon.angle;
            const power = document.getElementById('power-slider').value;
            
            // Преобразуем угол в радианы
            const angleRad = angle * Math.PI / 180;
            
            // Увеличенная сила для лучшей досягаемости блоков
            const speed = power / 3.5; // Скорость мяча
            
            gameState.ball.velocityX = Math.cos(angleRad) * speed;
            gameState.ball.velocityY = -Math.sin(angleRad) * speed;
            
            gameState.isBallFlying = true;

            updateGameUI();
        }

        // Обновление игрового UI
        function updateGame() {
            // Обновляем позицию мяча, если он летит
            if (gameState.isBallFlying) {
                updateBallPosition();
                checkCollisions();
            }
            
            // Обновляем ветер
            updateWind();
            
            // Обновляем частицы
            updateParticles();
            
            // Обновляем угол пушки
            if (gameState.cannon) {
                const angleSlider = document.getElementById('angle-slider');
                gameState.cannon.angle = parseInt(angleSlider.value);
            }
            
            // Обновляем таймер для режима на время (только если игра активна и таймер запущен)
            if (gameState.gameMode === 'timed' && gameState.isTimerRunning && gameState.screen === 'game') {
                updateTimer();
            }
        }

        // Новая функция для обновления таймера
        function updateTimer() {
            if (gameState.gameMode === 'timed' && gameState.isTimerRunning) {
                const currentTime = Date.now();
                const elapsedSeconds = (currentTime - gameState.gameStartTime) / 1000;
                gameState.timeLeft = Math.max(0, 60 - elapsedSeconds);
                updateTimerDisplay();
                
                if (gameState.timeLeft <= 0) {
                    gameState.timeLeft = 0;
                    gameState.isTimerRunning = false;
                    endTimedGame();
                }
            }
        }

        // Отрисовка игры
        function renderGame() {
            // Очищаем canvas
            ctx.fillStyle = '#0a0a16';
            ctx.fillRect(0, 0, gameState.gameWidth, gameState.gameHeight);
            
            // Рисуем сетку
            drawGrid();

            // Добавили траекторию
            drawTrajectory();

            // Рисуем пушку
            drawCannon();
            
            // Рисуем блоки
            drawEnhancedBlocks();
            
            // Рисуем босса
            drawBoss();
            
            // Рисуем мяч
            drawBall();
            
            // Рисуем частицы
            drawParticles();

        }

        // Отрисовка сетки
        function drawGrid() {
            ctx.strokeStyle = 'rgba(0, 243, 255, 0.1)';
            ctx.lineWidth = 1;
            
            // Вертикальные линии
            for (let x = 0; x < gameState.gameWidth; x += 50) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, gameState.gameHeight);
                ctx.stroke();
            }
            
            // Горизонтальные линии
            for (let y = 0; y < gameState.gameHeight; y += 50) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(gameState.gameWidth, y);
                ctx.stroke();
            }
        }

        // Отрисовка пушки
        function drawCannon() {
            if (!gameState.cannon) return;
            
            const cannon = gameState.cannon;
            const currentSkin = skinDefinitions.cannon[gameState.skins.current.cannon];
            
            // Если это алмазная пушка - используем специальную отрисовку
            if (currentSkin.decoration === 'diamond') {
                drawDiamondCannon(cannon, currentSkin);
            } else {
                drawNormalCannon(cannon, currentSkin);
            }

            // Добавляем украшение для специальных скинов - ПЕРЕМЕЩЕНЫ НА ВЕРХ ПУШКИ
            if (currentSkin.decoration) {
                drawCannonDecoration(cannon, currentSkin.decoration);
            }
        }

        // Отрисовка обычной пушки
        function drawNormalCannon(cannon, skin) {
            ctx.save();
            ctx.translate(cannon.x, cannon.y);
            ctx.rotate(-cannon.angle * Math.PI / 180);
            
            // Используем цвет из скина
            ctx.fillStyle = skin.color;
            ctx.fillRect(-10, -cannon.height/2, cannon.width, cannon.height);
            
            ctx.shadowColor = skin.color;
            ctx.shadowBlur = 15;
            ctx.fillRect(-10, -cannon.height/2, cannon.width, cannon.height);
            ctx.shadowBlur = 0;
            
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(-10, -cannon.height/2, cannon.width, cannon.height);
            
            ctx.restore();
            
            // Основание пушки
            ctx.fillStyle = skin.color;
            ctx.beginPath();
            ctx.arc(cannon.x, cannon.y, 25, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.shadowColor = skin.color;
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.arc(cannon.x, cannon.y, 25, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cannon.x, cannon.y, 25, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Отрисовка алмазной пушки
        function drawDiamondCannon(cannon, skin) {
            const angleRad = cannon.angle * Math.PI / 180;
            
            ctx.save();
            ctx.translate(cannon.x, cannon.y);
            ctx.rotate(-angleRad);
            
            // Алмазное основание (ромб вместо круга)
            ctx.fillStyle = skin.color;
            ctx.beginPath();
            // Ромб: 4 точки
            ctx.moveTo(0, -25); // верх
            ctx.lineTo(25, 0);  // право
            ctx.lineTo(0, 25);  // низ
            ctx.lineTo(-25, 0); // лево
            ctx.closePath();
            ctx.fill();
            
            ctx.shadowColor = skin.color;
            ctx.shadowBlur = 20;
            ctx.fill();
            ctx.shadowBlur = 0;
            
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Алмазный ствол (параллелограмм вместо прямоугольника)
            ctx.fillStyle = skin.color;
            ctx.beginPath();
            // Параллелограмм для алмазного эффекта
            ctx.moveTo(-5, -15);
            ctx.lineTo(cannon.width - 5, -15);
            ctx.lineTo(cannon.width + 5, 15);
            ctx.lineTo(5, 15);
            ctx.closePath();
            ctx.fill();
            
            ctx.shadowColor = skin.color;
            ctx.shadowBlur = 15;
            ctx.fill();
            ctx.shadowBlur = 0;
            
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Добавляем грани для алмазного эффекта на стволе
            ctx.strokeStyle = '#b9f2ff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            // Верхняя грань
            ctx.moveTo(-5, -15);
            ctx.lineTo(cannon.width - 5, -15);
            // Нижняя грань
            ctx.moveTo(5, 15);
            ctx.lineTo(cannon.width + 5, 15);
            // Боковые грани
            ctx.moveTo(-5, -15);
            ctx.lineTo(5, 15);
            ctx.moveTo(cannon.width - 5, -15);
            ctx.lineTo(cannon.width + 5, 15);
            ctx.stroke();
            
            ctx.restore();
            
            // Добавляем дополнительные алмазные эффекты на основание
            ctx.save();
            ctx.translate(cannon.x, cannon.y);
            
            // Грани основания
            ctx.strokeStyle = '#b9f2ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            // Диагонали ромба
            ctx.moveTo(-25, 0);
            ctx.lineTo(25, 0);
            ctx.moveTo(0, -25);
            ctx.lineTo(0, 25);
            // Контур ромба
            ctx.moveTo(0, -25);
            ctx.lineTo(25, 0);
            ctx.lineTo(0, 25);
            ctx.lineTo(-25, 0);
            ctx.closePath();
            ctx.stroke();
            
            // Блики на алмазном основании
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.moveTo(-8, -8);
            ctx.lineTo(-2, -12);
            ctx.lineTo(5, -5);
            ctx.lineTo(0, 0);
            ctx.closePath();
            ctx.fill();
            
            ctx.restore();
        }

        // Функция для отрисовки украшений на пушке - ПЕРЕМЕЩЕНЫ НА ВЕРХ ПУШКИ
        function drawCannonDecoration(cannon, decorationType) {
            // Рассчитываем позицию украшения - теперь на верху пушки
            const angleRad = cannon.angle * Math.PI / 180;
            
            // Позиция в центре верхней части ствола пушки
            const decorationOffsetX = Math.cos(angleRad) * (cannon.width / 2);
            const decorationOffsetY = -Math.sin(angleRad) * (cannon.width / 2);
            
            // Смещение вверх (перпендикулярно стволу) чтобы украшение было над пушкой
            const perpendicularOffsetX = -Math.sin(angleRad) * (cannon.height / 2 + 15);
            const perpendicularOffsetY = -Math.cos(angleRad) * (cannon.height / 2 + 15);
            
            const decoX = cannon.x + decorationOffsetX + perpendicularOffsetX;
            const decoY = cannon.y + decorationOffsetY + perpendicularOffsetY;
            
            ctx.save();
            
            switch(decorationType) {
                case 'royal':
                    // Корона - над пушкой
                    ctx.fillStyle = 'gold';
                    ctx.font = 'bold 28px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('👑', decoX, decoY);
                    ctx.shadowColor = 'gold';
                    ctx.shadowBlur = 15;
                    ctx.fillText('👑', decoX, decoY);
                    break;
                    
                case 'diamond':
                    // Алмаз - над пушкой (уже есть в основе, но добавим дополнительный)
                    ctx.fillStyle = '#b9f2ff';
                    ctx.font = 'bold 26px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('💎', decoX, decoY);
                    ctx.shadowColor = '#b9f2ff';
                    ctx.shadowBlur = 12;
                    ctx.fillText('💎', decoX, decoY);
                    break;
                    
                case 'golden':
                    // Звезда - над пушкой
                    ctx.fillStyle = 'gold';
                    ctx.font = 'bold 24px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('⭐', decoX, decoY);
                    ctx.shadowColor = 'gold';
                    ctx.shadowBlur = 12;
                    ctx.fillText('⭐', decoX, decoY);
                    break;
                    
                case 'space':
                    // Ракета - над пушкой
                    ctx.fillStyle = '#00008b';
                    ctx.font = 'bold 22px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('🚀', decoX, decoY);
                    ctx.shadowColor = '#00008b';
                    ctx.shadowBlur = 10;
                    ctx.fillText('🚀', decoX, decoY);
                    break;
                    
                case 'nuclear':
                    // Радиация - над пушкой
                    ctx.fillStyle = '#ff4500';
                    ctx.font = 'bold 26px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('☢️', decoX, decoY);
                    ctx.shadowColor = '#ff4500';
                    ctx.shadowBlur = 15;
                    ctx.fillText('☢️', decoX, decoY);
                    break;
                    
                case 'ghost':
                    // Призрак - над пушкой
                    ctx.fillStyle = '#f0f8ff';
                    ctx.font = 'bold 24px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('👻', decoX, decoY);
                    ctx.shadowColor = '#f0f8ff';
                    ctx.shadowBlur = 12;
                    ctx.fillText('👻', decoX, decoY);
                    break;
                    
                case 'dragon':
                    // Огонь - над пушкой
                    ctx.fillStyle = '#ff8c00';
                    ctx.font = 'bold 25px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('🔥', decoX, decoY);
                    ctx.shadowColor = '#ff8c00';
                    ctx.shadowBlur = 13;
                    ctx.fillText('🔥', decoX, decoY);
                    break;
                    
                case 'cyber':
                    // Робот - над пушкой
                    ctx.fillStyle = '#00f3ff';
                    ctx.font = 'bold 24px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('🤖', decoX, decoY);
                    ctx.shadowColor = '#00f3ff';
                    ctx.shadowBlur = 12;
                    ctx.fillText('🤖', decoX, decoY);
                    break;
                    
                case 'exclusive':
                    // Дракон - над пушкой
                    ctx.fillStyle = '#00ff00';
                    ctx.font = 'bold 27px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('🐉', decoX, decoY);
                    ctx.shadowColor = '#00ff00';
                    ctx.shadowBlur = 15;
                    ctx.fillText('🐉', decoX, decoY);
                    break;
            }
            
            ctx.restore();
        }

        // Отрисовка блоков
        function drawBlocks() {
            for (const block of gameState.blocks) {
                if (block.isDestroyed) continue;
                
                ctx.fillStyle = block.color;
                ctx.fillRect(block.x, block.y, block.width, block.height);
                
                // Добавляем свечение
                ctx.shadowColor = block.color;
                ctx.shadowBlur = 15;
                ctx.fillRect(block.x, block.y, block.width, block.height);
                ctx.shadowBlur = 0;
                
                // Добавляем обводку
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.strokeRect(block.x, block.y, block.width, block.height);
            }
        }

        // Отрисовка мяча
        function drawBall() {
            if (!gameState.ball) return;
            
            const ball = gameState.ball;
            const currentSkin = skinDefinitions.ball[gameState.skins.current.ball];
            
            // Для градиентных скинов
            if (currentSkin.color === 'rainbow') {
                const gradient = ctx.createRadialGradient(ball.x, ball.y, 0, ball.x, ball.y, ball.radius);
                gradient.addColorStop(0, '#ff0000');
                gradient.addColorStop(0.2, '#ff9900');
                gradient.addColorStop(0.4, '#ffff00');
                gradient.addColorStop(0.6, '#00ff00');
                gradient.addColorStop(0.8, '#00ffff');
                gradient.addColorStop(1, '#ff00ff');
                ctx.fillStyle = gradient;
            } else {
                ctx.fillStyle = currentSkin.color;
            }
            
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.shadowColor = currentSkin.color;
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Завершение игры
        function endGame(isWin) {
            // Останавливаем игровую музыку
            stopAllGameMusic();
            
            // Для режима "На время" показываем специальный экран
            if (gameState.gameMode === 'timed') {
                endTimedGame();
                return;
            }
            
            // Для других режимов - стандартная логика
            if (isWin) {
                playWinSound();
                showWinScreen();
            } else {
                playLoseSound();
                showLoseScreen();
            }
            
            // Показываем экран результатов
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('result-screen').style.display = 'flex';
            
            if (isWin) {
                document.getElementById('win-screen').style.display = 'block';
                createWinEffects();
                document.getElementById('lose-screen').style.display = 'none';
                document.getElementById('win-attempts').textContent = `Количество попыток: ${gameState.attempts + 1}`;
                
                // Добавляем результат в таблицу лидеров
                addToLeaderboard();
            } else {
                document.getElementById('win-screen').style.display = 'none';
                document.getElementById('lose-screen').style.display = 'block';
            }

            gameState.screen = 'result';

            // Добавляем расширенную статистику
            updateAdvancedStats();
        }

        // Добавление результата в таблицу лидеров
        function addToLeaderboard() {
            // УЧИТЫВАЕМ +1 ПОПЫТКУ ПРИ ПОБЕДЕ
            const attemptsWithLastShot = gameState.attempts + 1;
    
            // Ищем игрока в таблице лидеров
            const existingIndex = leaderboard.findIndex(entry => 
                entry.nickname === gameState.playerName && entry.difficulty === gameState.difficulty);
            
            if (existingIndex !== -1) {
                // Если результат лучше, обновляем
                if (gameState.attempts < leaderboard[existingIndex].attempts) {
                    leaderboard[existingIndex].attempts = gameState.attempts;
                }
            } else {
                // Добавляем нового игрока
                leaderboard.push({
                    nickname: gameState.playerName,
                    difficulty: gameState.difficulty,
                    attempts: gameState.attempts
                });
            }
            
            // Сохраняем таблицу лидеров
            saveLeaderboard();

            // Обновляем отображение таблицы лидеров
            updateLeaderboard();
        }

        // Дополнительные достижения
        function initAdditionalAchievements() {
            const additionalAchievements = [
                {
                    id: 'experienced_player',
                    name: 'Опытный игрок',
                    description: 'Сыграйте 10 игр',
                    icon: '🎮',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 10
                },
                {
                    id: 'wind_master',
                    name: 'Мастер ветра',
                    description: 'Выиграйте 5 раз при сильном ветре',
                    icon: '💨',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 5
                },
                {
                    id: 'combo_god',
                    name: 'Бог комбо',
                    description: 'Соберите комбо x10',
                    icon: '👑',
                    unlocked: false,
                    progress: 0,
                    maxProgress: 10
                },
                // {
                    // id: 'speed_demon',
                    // name: 'Демон скорости',
                    // description: 'Пройдите уровень менее чем за 20 секунд',
                    // icon: '⚡',
                    // unlocked: false,
                    // progress: 0,
                    // maxProgress: 1
                // },
                // {
                    // id: 'invincible',
                    // name: 'Неуязвимый',
                    // description: 'Пройдите уровень без попадания в красные блоки',
                    // icon: '🛡️',
                    // unlocked: false,
                    // progress: 0,
                    // maxProgress: 1
                // }
            ];
            
            // Добавляем новые достижения к существующим
            gameState.achievements = [...gameState.achievements, ...additionalAchievements];
            
            // Загружаем прогресс
            loadAchievementsProgress();
        }

        // Улучшенная система статистики
        function updateGlobalStats() {
            const stats = {
                totalGamesPlayed: gameState.totalGamesPlayed,
                totalBlocksDestroyed: gameState.totalBlocksDestroyed,
                highestCombo: gameState.highestCombo,
                fastestWin: gameState.fastestWin,
                themesUnlocked: Object.keys(gameState.themes).length
            };
            
            localStorage.setItem('neonBirdsGlobalStats', JSON.stringify(stats));
        }

        function loadGlobalStats() {
            const savedStats = localStorage.getItem('neonBirdsGlobalStats');
            if (savedStats) {
                const stats = JSON.parse(savedStats);
                Object.assign(gameState, stats);
            }
        }

        function updateAdvancedStats() {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            const efficiency = gameState.attempts > 0 ?
                Math.round((gameState.successfulShots / gameState.attempts) * 100) : 0;
            
            document.getElementById('stat-total-shots').textContent = gameState.totalShots;
            document.getElementById('stat-accuracy').textContent = accuracy + '%';
            document.getElementById('stat-efficiency').textContent = efficiency + '%';
            document.getElementById('stat-max-combo').textContent = gameState.maxCombo;
            document.getElementById('stat-blocks-destroyed').textContent = gameState.blocksDestroyed;
        }

        // Улучшенный баланс игры
        function improveGameBalance() {
            // Уменьшаем влияние ветра еще больше для лучшего контроля
            gameState.windStrength *= 0.7;
            
            // Регулируем здоровье боссов
            if (gameState.boss) {
                gameState.boss.health = Math.min(200, 100 + (gameState.level * 15));
                gameState.boss.maxHealth = gameState.boss.health;
            }
        }

        // Обновленная функция завершения игры
        function endGameWithStats(isWin) {
            // Останавливаем игровую музыку
            stopAllGameMusic();

            // Воспроизводим звук победы или поражения
            if (isWin) {
                playWinSound();
            } else {
                playLoseSound();
            }
            
            // Показываем экран результатов
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('result-screen').style.display = 'flex';
            
            // Скрываем ВСЕ экраны результатов сначала
            document.getElementById('win-screen').style.display = 'none';
            document.getElementById('classic-win-screen').style.display = 'none';
            document.getElementById('lose-screen').style.display = 'none';
            document.getElementById('timed-result-screen').style.display = 'none';
            document.getElementById('classic-lose-screen').style.display = 'none';

            // ЕСЛИ РЕЖИМ "НА ВРЕМЯ" - ВЫХОДИМ, ТАК КАК ДЛЯ НЕГО ЕСТЬ ОТДЕЛЬНАЯ ФУНКЦИЯ
            if (gameState.gameMode === 'timed') {
                return;
            }  
            else if (gameState.gameMode === 'classic') {
                // Для классического режима
                if (isWin) {
                    document.getElementById('classic-win-screen').style.display = 'block';
                    createWinEffects('classic');
                    updateClassicWinStats();
                    addToLeaderboard();
                } else {
                    document.getElementById('classic-lose-screen').style.display = 'block';
                    showClassicLoseScreen(); // Добавляем вызов функции для настройки кнопок          
                }
            }
            else if (gameState.gameMode === 'campaign') {
                // Для кампании
                if (isWin) {
                    document.getElementById('win-screen').style.display = 'block';
                    createWinEffects('campaign');
                    updateCampaignWinStats(gameState.currentCampaignLevel);
                } else {
                    document.getElementById('lose-screen').style.display = 'block';
                    updateCampaignLoseStats(gameState.currentCampaignLevel);
                }
            }
            
            gameState.screen = 'result';
            
            // Обновляем глобальную статистику
            gameState.totalGamesPlayed++;
            gameState.totalBlocksDestroyed += gameState.blocksDestroyed;

            // ОБНОВЛЯЕМ НОВЫЕ ДОСТИЖЕНИЯ
            updateNewAchievements(isWin);
            
            if (gameState.maxCombo > gameState.highestCombo) {
                gameState.highestCombo = gameState.maxCombo;
            }
            
            if (isWin && (gameState.fastestWin === 0 || gameState.gameTime < gameState.fastestWin)) {
                gameState.fastestWin = gameState.gameTime;
            }
            
            // Обновляем достижения
            updateAchievement('experienced_player', 1);
            updateAchievement('perfectionist', gameState.successfulShots === gameState.totalShots && gameState.totalShots > 0 ? 1 : 0);
            updateAchievement('wind_master', Math.abs(gameState.windStrength) > 1.5 ? 1 : 0);
            updateAchievement('combo_god', gameState.maxCombo >= 10 ? 1 : 0);
            updateAchievement('speed_demon', gameState.gameTime < 20 ? 1 : 0);
            updateAchievement('invincible', gameState.score === gameState.blocksDestroyed * 10 ? 1 : 0);

            // Обновляем счетчик проигрышей для секретного достижения
            if (!isWin) {
                gameState.consecutiveLosses = (gameState.consecutiveLosses || 0) + 1;
                if (gameState.consecutiveLosses >= 3) {
                    updateAchievement('secret_finder', 1);
                }
            } else {
                gameState.consecutiveLosses = 0;
            }

            // Сохраняем серию побед и быстрых уровней
            localStorage.setItem('neonBirdsWinStreak', gameState.winStreak.toString());
            if (gameState.fastLevels) {
                localStorage.setItem('neonBirdsFastLevels', gameState.fastLevels.toString());
            }
            
            // Сохраняем статистику
            updateGlobalStats();
        }

        // Новая функция для обновления новых достижений
        function updateNewAchievements(isWin) {
            // Ветеран - 25 игр
            updateAchievement('veteran_player', 1);
            
            // Истинный снайпер - точность 90% в одной игре
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            if (accuracy >= 90) {
                updateAchievement('true_marksman', 1);
            }
            
            // Перфекционист - уровень без промахов
            if (isWin && gameState.totalShots > 0 && gameState.successfulShots === gameState.totalShots) {
                updateAchievement('perfectionist', 1);
            }
            
            // Абсолютный разрушитель - 500 блоков всего
            updateAchievement('ultimate_destroyer', gameState.blocksDestroyed);
            
            // Бог комбо - комбо x15
            if (gameState.maxCombo >= 15) {
                updateAchievement('combo_god', 1);
            }
            
            // Серия побед - 5 побед подряд
            if (isWin) {
                gameState.winStreak = (gameState.winStreak || 0) + 1;
                if (gameState.winStreak >= 5) {
                    updateAchievement('win_streak', 1);
                }
            } else {
                gameState.winStreak = 0;
            }
            
            // Сохраняем серию побед
            localStorage.setItem('neonBirdsWinStreak', gameState.winStreak.toString());
        }

        function endTimedGame() {
            // Останавливаем игровую музыку
            stopAllGameMusic();
            
            // Воспроизводим звук окончания времени
            playTimedEndSound();
            
            // Обновляем статистику для режима "На время"
            updateTimedGameStats();

            // ОБНОВЛЯЕМ ДОСТИЖЕНИЯ ДЛЯ РЕЖИМА НА ВРЕМЯ
            updateTimedAchievements();
            
            // Скрываем игровой экран
            document.getElementById('game-screen').style.display = 'none';
            
            // Показываем экран результатов
            document.getElementById('result-screen').style.display = 'flex';
            
            // Скрываем ВСЕ экраны результатов сначала
            document.getElementById('win-screen').style.display = 'none';
            document.getElementById('classic-win-screen').style.display = 'none';
            document.getElementById('lose-screen').display = 'none';
            document.getElementById('classic-lose-screen').style.display = 'none';
            document.getElementById('timed-result-screen').style.display = 'none';
            
            // Показываем ТОЛЬКО экран времени
            document.getElementById('timed-result-screen').style.display = 'block';

            // Обновляем состояние
            gameState.screen = 'result';
                    
            // Обновляем глобальную статистику
            gameState.totalGamesPlayed++;
            if (gameState.maxCombo > gameState.highestCombo) {
                gameState.highestCombo = gameState.maxCombo;
            }
            updateGlobalStats();
        }

        function updateTimedAchievements() {
            // Повелитель времени - 200+ очков
            if (gameState.score >= 200) {
                updateAchievement('time_master', 1);
            }
            
            // Скорострел - 20 выстрелов
            if (gameState.totalShots >= 20) {
                updateAchievement('rapid_fire', 1);
            }
            
            // Эксперт эффективности - точность 80%
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            if (accuracy >= 80) {
                updateAchievement('efficiency_expert', 1);
            }
        }

        function updateTimedGameStats() {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            // Обновляем статистику для timed-режима
            document.getElementById('timed-stat-score').textContent = gameState.score;
            document.getElementById('timed-stat-accuracy').textContent = accuracy + '%';
            document.getElementById('timed-stat-blocks-destroyed').textContent = gameState.blocksDestroyed;
            document.getElementById('timed-stat-max-combo').textContent = gameState.maxCombo;
            
            // Обновляем сообщение
            const message = document.getElementById('timed-message');
            if (gameState.score > 100) {
                message.textContent = "Потрясающе! Вы настоящий мастер!";
            } else if (gameState.score > 50) {
                message.textContent = "Отличный результат! Продолжайте в том же духе!";
            } else {
                message.textContent = "Хорошая попытка! Тренируйтесь и улучшайте результат!";
            }
            
            // Создаем частицы для фона
            createTimedParticles();
        }

        // Функция для создания частиц на фоне timed-экрана
        function createTimedParticles() {
            const container = document.getElementById('timed-particles');
            container.innerHTML = '';
            
            const animations = ['floatTimed1', 'floatTimed2', 'floatTimed3', 'floatTimed4', 'floatTimed5'];
            
            for (let i = 0; i < 15; i++) {
                const particle = document.createElement('div');
                const randomAnim = animations[Math.floor(Math.random() * animations.length)];
                
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 6 + 2}px;
                    height: ${Math.random() * 6 + 2}px;
                    background: ${Math.random() > 0.5 ? '#ff9900' : '#00f3ff'};
                    border-radius: 50%;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.5 + 0.2};
                    animation: ${randomAnim} ${Math.random() * 10 + 10}s linear infinite;
                    animation-delay: ${Math.random() * 5}s;
                `;
                
                container.appendChild(particle);
            }
        }

        // Функция для создания частиц в модальном окне
        function createModalParticles() {
            const container = document.getElementById('modal-particles');
            if (!container) return;
            
            container.innerHTML = '';
            
            const animations = ['modalParticleFloat1', 'modalParticleFloat2', 'modalParticleFloat3'];
            const particleCount = 15;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'modal-particle';
                
                const size = Math.random() * 8 + 4;
                const randomAnim = animations[Math.floor(Math.random() * animations.length)];
                
                particle.style.cssText = `
                    width: ${size}px;
                    height: ${size}px;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    animation: ${randomAnim} ${Math.random() * 15 + 10}s linear infinite;
                    animation-delay: ${Math.random() * 5}s;
                `;
                
                container.appendChild(particle);
            }
        }

        // Функция для создания частиц в окнах обучения
        function createTutorialParticles(containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;
            
            container.innerHTML = '';
            
            const animations = ['tutorialParticleFloat1', 'tutorialParticleFloat2', 'tutorialParticleFloat3'];
            const particleCount = 12;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'tutorial-particle';
                
                const size = Math.random() * 6 + 3;
                const randomAnim = animations[Math.floor(Math.random() * animations.length)];
                
                particle.style.cssText = `
                    width: ${size}px;
                    height: ${size}px;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    animation: ${randomAnim} ${Math.random() * 20 + 10}s linear infinite;
                    animation-delay: ${Math.random() * 5}s;
                `;
                
                container.appendChild(particle);
            }
        }

        function getTimedGameMessage() {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
                
            const messages = [
                `Время вышло! Вы набрали ${gameState.score} очков за 60 секунд!`,
                `Отличная работа! ${gameState.score} очков - впечатляющий результат!`,
                `За 60 секунд вы разрушили ${gameState.blocksDestroyed} блоков с точностью ${accuracy}%!`,
                `Потрясающе! ${gameState.score} очков и комбо x${gameState.maxCombo} за 1 минуту!`
            ];
            return messages[Math.floor(Math.random() * messages.length)];
        }

        function nextLevelInEndless() {
            gameState.endlessLevel++;
            gameState.blocks = [];
            
            // Используем улучшенную генерацию блоков с боссами
            generateEnhancedBlocks();
            
            // Сбрасываем позицию мяча
            if (gameState.cannon && gameState.ball) {
                const angleRad = gameState.cannon.angle * Math.PI / 180;
                const ballOffsetX = Math.cos(angleRad) * gameState.cannon.width;
                const ballOffsetY = -Math.sin(angleRad) * gameState.cannon.width;
                
                gameState.ball.x = gameState.cannon.x + ballOffsetX;
                gameState.ball.y = gameState.cannon.y + ballOffsetY;
                gameState.ball.velocityX = 0;
                gameState.ball.velocityY = 0;
                gameState.isBallFlying = false;
            }
            
            updateGameUI();
            
            // Показываем сообщение о новом уровне
            showEnhancedMessage(`УРОВЕНЬ ${gameState.endlessLevel}`, 'good');
        }

        // Закрытие панели достижений при клике вне ее
        function setupAchievementsClose() {
            document.addEventListener('click', function(e) {
                const panel = document.getElementById('achievements-panel');
                const achievementsBtn = document.getElementById('achievements-btn');
                    
                if (panel.style.display === 'block' && 
                    !panel.contains(e.target) && 
                    e.target !== achievementsBtn && 
                    !achievementsBtn.contains(e.target)) {
                    panel.style.display = 'none';
                }
            });
        }

        // Запуск уровня кампании (заглушка)
        function startCampaignLevel(levelNumber) {
            // ОСТАНАВЛИВАЕМ МУЗЫКУ МЕНЮ ПЕРЕД ЗАПУСКОМ УРОВНЯ
            stopAllMusic();

            // Устанавливаем текущий уровень
            gameState.currentCampaignLevel = levelNumber;
            gameState.gameMode = 'campaign';
            
            // Сбрасываем игровые параметры
            gameState.attempts = 0;
            gameState.score = 0;
            gameState.blocks = [];
            gameState.ball = null;
            gameState.cannon = null;
            gameState.isBallFlying = false;
            gameState.totalShots = 0;
            gameState.successfulShots = 0;
            gameState.blocksDestroyed = 0;
            gameState.maxCombo = 0;
            gameState.combo = 0;
            gameState.comboMultiplier = 1;
            
            // Получаем конфигурацию уровня
            const levelConfig = campaignLevelsConfig[levelNumber];
            
            // Устанавливаем параметры уровня
            gameState.maxAttempts = levelConfig.maxAttempts;
            gameState.difficulty = levelConfig.difficulty;

            // ЗАГРУЖАЕМ ФИКСИРОВАННЫЕ БЛОКИ ИЗ КОНФИГУРАЦИИ
            loadCampaignBlocks(levelNumber);

            // Скрываем экран выбора уровней и показываем игровой экран
            document.getElementById('campaign-levels-screen').style.display = 'none';
            document.getElementById('game-screen').style.display = 'flex';
            gameState.screen = 'game';

            // Обновляем UI для отображения уровня кампании
            document.getElementById('level-display-container').style.display = 'block';
            document.getElementById('progress-container').style.display = 'flex';
            document.getElementById('attempts-display').style.display = 'block';
            document.getElementById('timer-display').style.display = 'none';

            // Устанавливаем название уровня
            document.getElementById('level-display').textContent = levelNumber;
            document.getElementById('progress-text').textContent = `Уровень ${levelNumber}`;
            
            // Запускаем игровой цикл
            startGameLoop();
            
            // Запускаем игровую музыку с задержкой
            setTimeout(() => {
                playGameMusic();
            }, 100);
        }

        // Завершение уровня кампании
        function completeCampaignLevel(isWin) {
            if (gameState.gameMode !== 'campaign' || !gameState.currentCampaignLevel) return;
            
            const levelNumber = gameState.currentCampaignLevel;
            
            if (isWin) {
                // ОБНОВЛЯЕМ ДОСТИЖЕНИЯ КАМПАНИИ
                updateCampaignAchievements(levelNumber);

                // Отмечаем уровень как пройденный
                gameState.campaign.levels[levelNumber - 1].completed = true;
                gameState.campaign.levels[levelNumber - 1].bestScore = Math.max(
                    gameState.campaign.levels[levelNumber - 1].bestScore,
                    gameState.score
                );
                
                // Открываем следующий уровень, если он существует
                if (levelNumber < 10) {
                    gameState.campaign.levels[levelNumber].locked = false;
                }
                
                // Сохраняем прогресс
                saveCampaignProgress();
                
                // Показываем экран победы для кампании
                showCampaignWinScreen(levelNumber);
            } else {
                // Показываем экран поражения для кампании
                showCampaignLoseScreen(levelNumber);
            }
        }

        function updateCampaignAchievements(levelNumber) {
            // Завершитель кампании - все 10 уровней
            const completedLevels = gameState.campaign.levels.filter(level => level.completed).length;
            if (completedLevels >= 10) {
                updateAchievement('campaign_complete', 1);
            }
            
            // Безупречная победа - максимальный счет на уровне
            if (gameState.score >= 50) {
                updateAchievement('flawless_victory', 1);
            }
            
            // Атакующий время - быстрые прохождения
            const levelTime = gameState.gameTime;
            if (levelTime < 120) { // менее 2 минут
                gameState.fastLevels = (gameState.fastLevels || 0) + 1;
                if (gameState.fastLevels >= 5) {
                    updateAchievement('time_attacker', 1);
                }
                // Сохраняем сразу
                localStorage.setItem('neonBirdsFastLevels', gameState.fastLevels.toString());
            }
            
            // Сложностные достижения
            const levelConfig = campaignLevelsConfig[levelNumber];
            if (levelConfig) {
                switch(levelConfig.difficulty) {
                    case 'easy':
                        updateAchievement('easy_champion', 1);
                        break;
                    case 'medium':
                        updateAchievement('medium_master', 1);
                        break;
                    case 'hard':
                        updateAchievement('hard_legend', 1);
                        break;
                }
            }
        }

        // Показать экран победы для кампании
        function showCampaignWinScreen(levelNumber) {
            // Останавливаем игровую музыку
            stopAllGameMusic();
            playWinSound();
            
            // Показываем экран результатов
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('result-screen').style.display = 'flex';
            
            // Скрываем все экраны результатов и показываем ТОЛЬКО победу кампании
            document.getElementById('win-screen').style.display = 'block';
            document.getElementById('classic-win-screen').style.display = 'none';
            document.getElementById('lose-screen').style.display = 'none';
            document.getElementById('timed-result-screen').style.display = 'none';
            document.getElementById('classic-lose-screen').style.display = 'none';
            createWinEffects('campaign');
            
            // ОБНОВЛЯЕМ СТАТИСТИКУ ПРАВИЛЬНО
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            document.getElementById('win-stat-score').textContent = gameState.score;
            document.getElementById('win-stat-attempts').textContent = gameState.attempts;
            document.getElementById('win-stat-accuracy').textContent = accuracy + '%';
            document.getElementById('win-stat-combo').textContent = gameState.maxCombo;
            
            // Обновляем сообщение
            const messageElement = document.getElementById('win-message');
            const messages = [
                "Отличная работа! Уровень пройден!",
                "Победа! Вы справились великолепно!",
                "Миссия выполнена! Продолжайте в том же духе!",
                "Блестящий результат! Уровень завершен!"
            ];
            messageElement.textContent = messages[Math.floor(Math.random() * messages.length)];

            // Настраиваем кнопку "Продолжить" в зависимости от уровня
            const continueBtn = document.getElementById('win-continue-btn');
            if (levelNumber < 10) {
                continueBtn.style.display = 'flex';
                // Устанавливаем обработчик для продолжения
                continueBtn.onclick = function() {
                    playHoverSound();
                    document.getElementById('result-screen').style.display = 'none';
                    startCampaignLevel(levelNumber + 1);
                };
            } else {
                // Скрываем кнопку "Продолжить" на последнем уровне
                continueBtn.style.display = 'none';
            }
            
            // Обновляем кнопку для возврата к выбору уровней
            const winMenuBtn = document.getElementById('win-menu-btn');
            winMenuBtn.innerHTML = '<span class="btn-icon">🎯</span> ВЫБРАТЬ УРОВЕНЬ';
            winMenuBtn.onclick = function() {
                // Останавливаем игровую музыку и восстанавливаем меню
                stopAllGameMusic();
                showCampaignLevelsScreen();
            };
            gameState.screen = 'result';
        }

        // Показать экран поражения для кампании  
        function showCampaignLoseScreen(levelNumber) {
            // Останавливаем игровую музыку
            stopAllGameMusic();
            playLoseSound();
            
            // Показываем экран результатов
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('result-screen').style.display = 'flex';
            
            // Скрываем все экраны результатов и показываем ТОЛЬКО поражение кампании
            document.getElementById('win-screen').style.display = 'none';
            document.getElementById('classic-win-screen').style.display = 'none';
            document.getElementById('lose-screen').style.display = 'block';
            document.getElementById('timed-result-screen').style.display = 'none';
            document.getElementById('classic-lose-screen').style.display = 'none';

            // ОБНОВЛЯЕМ СТАТИСТИКУ
            updateCampaignLoseStats(levelNumber);

            // СОЗДАЕМ АНИМАЦИИ
            createLoseParticles();
            createShardEffects();

            // Устанавливаем задержки для анимации карточек статистики
            document.querySelectorAll('.lose-stat-card').forEach((card, index) => {
                card.style.setProperty('--delay', index);
            });
            
            // Устанавливаем обработчики для кнопок
            setupCampaignLoseButtons(levelNumber);
                    
            // Обновляем информацию
            gameState.screen = 'result';
        }

        function updateCampaignWinStats(levelNumber) {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            document.getElementById('win-stat-score').textContent = gameState.score;
            document.getElementById('win-stat-attempts').textContent = gameState.attempts;
            document.getElementById('win-stat-accuracy').textContent = accuracy + '%';
            document.getElementById('win-stat-combo').textContent = gameState.maxCombo;
            
            // Обновляем сообщение
            const messageElement = document.getElementById('win-message');
            const messages = [
                "Отличная работа! Уровень пройден!",
                "Победа! Вы справились великолепно!",
                "Миссия выполнена! Продолжайте в том же духе!",
                "Блестящий результат! Уровень завершен!"
            ];
            messageElement.textContent = messages[Math.floor(Math.random() * messages.length)];
        }

        // Функция установки обработчиков для кнопок поражения в кампании
        function setupCampaignLoseButtons(levelNumber) {
            // Удаляем старые обработчики чтобы избежать дублирования
            const retryBtn = document.getElementById('campaign-retry-btn');
            const levelsBtn = document.getElementById('campaign-levels-btn');
            const menuBtn = document.getElementById('campaign-menu-btn');
            
            // Клонируем и заменяем кнопки для сброса обработчиков
            const newRetryBtn = retryBtn.cloneNode(true);
            const newLevelsBtn = levelsBtn.cloneNode(true);
            const newMenuBtn = menuBtn.cloneNode(true);
            
            retryBtn.parentNode.replaceChild(newRetryBtn, retryBtn);
            levelsBtn.parentNode.replaceChild(newLevelsBtn, levelsBtn);
            menuBtn.parentNode.replaceChild(newMenuBtn, menuBtn);
            
            // Устанавливаем новые обработчики
            document.getElementById('campaign-retry-btn').addEventListener('click', function() {
                playHoverSound();
                // СНАЧАЛА СКРЫВАЕМ ЭКРАН РЕЗУЛЬТАТОВ
                document.getElementById('result-screen').style.display = 'none';
                startCampaignLevel(levelNumber);
            });
            
            document.getElementById('campaign-levels-btn').addEventListener('click', function() {
                playHoverSound();
                // СНАЧАЛА СКРЫВАЕМ ЭКРАН РЕЗУЛЬТАТОВ
                document.getElementById('result-screen').style.display = 'none';
                showCampaignLevelsScreen();
            });
            
            document.getElementById('campaign-menu-btn').addEventListener('click', function() {
                playHoverSound();
                // СНАЧАЛА СКРЫВАЕМ ЭКРАН РЕЗУЛЬТАТОВ
                document.getElementById('result-screen').style.display = 'none';
                showMainScreen();
            });

            // Добавляем звуки наведения
            document.querySelectorAll('.campaign-retry-btn, .campaign-levels-btn, .campaign-menu-btn').forEach(btn => {
                btn.addEventListener('mouseenter', function() {
                    playHoverSound();
                });
            });
        }

        function showClassicLoseScreen() {
            // Обновляем статистику
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            document.getElementById('classic-stat-score').textContent = gameState.score;
            document.getElementById('classic-stat-attempts').textContent = gameState.attempts;
            document.getElementById('classic-stat-accuracy').textContent = accuracy + '%';
            
            // Обновляем сообщение
            const messageElement = document.getElementById('classic-lose-message');
            const messages = [
                "Попытки закончились! Попробуйте снова!",
                "Не сдавайтесь! С каждой попыткой вы становитесь лучше!",
                "Практика - путь к мастерству!",
                "Анализируйте свои ошибки и улучшайте результат!"
            ];
            messageElement.textContent = messages[Math.floor(Math.random() * messages.length)];
            
            // Показываем экран
            document.getElementById('classic-lose-screen').style.display = 'block';
            
            // Устанавливаем задержки для анимации карточек статистики
            document.querySelectorAll('.classic-stat-card').forEach((card, index) => {
                card.style.setProperty('--delay', index);
            });
            
            // Настраиваем обработчики кнопок
            setupClassicLoseButtons();
        }

        function setupClassicLoseButtons() {
            // Удаляем старые обработчики
            const retryBtn = document.getElementById('classic-retry-btn');
            const menuBtn = document.getElementById('classic-menu-btn');
            
            // Клонируем и заменяем кнопки для сброса обработчиков
            const newRetryBtn = retryBtn.cloneNode(true);
            const newMenuBtn = menuBtn.cloneNode(true);
            
            retryBtn.parentNode.replaceChild(newRetryBtn, retryBtn);
            menuBtn.parentNode.replaceChild(newMenuBtn, menuBtn);
            
            // Устанавливаем новые обработчики
            document.getElementById('classic-retry-btn').addEventListener('click', function() {
                playHoverSound();
                document.getElementById('result-screen').style.display = 'none';
                resetGame();
                startGame(); // Перезапускаем игру
            });
            
            document.getElementById('classic-menu-btn').addEventListener('click', function() {
                playHoverSound();
                document.getElementById('result-screen').style.display = 'none';
                showMainScreen();
            });
        }

        function updateClassicWinStats() {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            document.getElementById('classic-win-stat-score').textContent = gameState.score;
            document.getElementById('classic-win-stat-attempts').textContent = gameState.attempts;
            document.getElementById('classic-win-stat-accuracy').textContent = accuracy + '%';
            document.getElementById('classic-win-stat-combo').textContent = gameState.maxCombo;
            
            // Обновляем сообщение
            const messageElement = document.getElementById('classic-win-message');
            const messages = [
                "Потрясающий результат! Вы настоящий мастер!",
                "Отличная работа! Ваши навыки впечатляют!",
                "Победа! Идеальное исполнение!",
                "Великолепно! Вы справились блестяще!"
            ];
            messageElement.textContent = messages[Math.floor(Math.random() * messages.length)];
        }

        function createWinEffects(type = 'campaign') {
            if (type === 'classic') {
                createWinParticles('classic');
                createWinConfetti('classic');
            } else {
                createWinParticles('campaign');
                createWinConfetti('campaign');
            }
        }

        function createWinParticles() {
            const container = document.getElementById('win-particles');
            container.innerHTML = '';
            
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'win-particle';
                
                const size = Math.random() * 8 + 4;
                const color = Math.random() > 0.5 ? '#00ff00' : '#00ffff';
                
                particle.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    border-radius: 50%;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.7 + 0.3};
                    animation: winParticleFloat ${Math.random() * 10 + 10}s linear infinite;
                    animation-delay: ${Math.random() * 5}s;
                    box-shadow: 0 0 10px ${color};
                `;
                
                container.appendChild(particle);
            }
        }

        function createWinConfetti() {
            const container = document.getElementById('win-confetti');
            container.innerHTML = '';
            
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti-piece';
                
                confetti.style.cssText = `
                    left: ${Math.random() * 100}%;
                    animation-delay: ${Math.random() * 5}s;
                    animation-duration: ${Math.random() * 3 + 3}s;
                `;
                
                container.appendChild(confetti);
            }
        }

        // Функция обновления статистики поражения
        function updateCampaignLoseStats(levelNumber) {
            const accuracy = gameState.totalShots > 0 ? 
                Math.round((gameState.successfulShots / gameState.totalShots) * 100) : 0;
            
            document.getElementById('lose-level-number').textContent = levelNumber;
            document.getElementById('lose-stat-score').textContent = gameState.score;
            document.getElementById('lose-stat-attempts').textContent = gameState.attempts;
            document.getElementById('lose-stat-accuracy').textContent = accuracy + '%';
            
            // Обновляем сообщение в зависимости от результата
            const messageElement = document.getElementById('campaign-lose-message');
            const messages = [
                "Не сдавайтесь! С каждой попыткой вы становитесь лучше!",
                "Изучите траекторию и попробуйте снова!",
                "Практика - путь к мастерству!",
                "Анализируйте свои ошибки и улучшайте результат!",
                "Великие победы рождаются из множества попыток!"
            ];
            messageElement.textContent = messages[Math.floor(Math.random() * messages.length)];
        }

        // Создание частиц для фона
        function createLoseParticles() {
            const container = document.getElementById('campaign-lose-particles');
            container.innerHTML = '';
            
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'lose-particle';
                
                const size = Math.random() * 6 + 2;
                const color = Math.random() > 0.5 ? '#ff0000' : '#ff9900';
                
                particle.style.cssText = `
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.5 + 0.2};
                    animation-duration: ${Math.random() * 10 + 15}s;
                    animation-delay: ${Math.random() * 5}s;
                    --tx: ${Math.random() * 2 - 1};
                    --ty: ${Math.random() * 2 - 1};
                `;
                
                container.appendChild(particle);
            }
        }

        // Создание эффекта осколков
        function createShardEffects() {
            const container = document.getElementById('campaign-lose-shards');
            container.innerHTML = '';
            
            for (let i = 0; i < 15; i++) {
                const shard = document.createElement('div');
                shard.className = 'lose-shard';
                
                const size = Math.random() * 20 + 10;
                
                shard.style.cssText = `
                    width: ${size}px;
                    height: ${size}px;
                    top: ${Math.random() * 50}%;
                    left: ${Math.random() * 100}%;
                    animation-delay: ${Math.random() * 1}s;
                    --tx: ${Math.random() * 4 - 2};
                    --ty: ${Math.random() * 2 + 1};
                `;
                
                container.appendChild(shard);
            }
        }

        function checkMidnightAchievement() {
            const now = new Date();
            const hours = now.getHours();
            // Если между полуночью и 4 утра
            if (hours >= 0 && hours < 4) {
                updateAchievement('midnight_gamer', 1);
            }
        }

        function initSecretAchievements() {
            let konamiCode = [];
            const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
            
            document.addEventListener('keydown', (e) => {
                konamiCode.push(e.code);
                if (konamiCode.length > konamiSequence.length) {
                    konamiCode.shift();
                }
                
                // Проверяем код Konami
                if (konamiCode.join(',') === konamiSequence.join(',')) {
                    updateAchievement('secret_finder', 1);
                    konamiCode = []; // сбрасываем после активации
                }
                
                // Секретная комбинация: N E O N
                if (e.code === 'KeyN') gameState.secretNeon = (gameState.secretNeon || '') + 'N';
                if (e.code === 'KeyE' && gameState.secretNeon === 'N') gameState.secretNeon += 'E';
                if (e.code === 'KeyO' && gameState.secretNeon === 'NE') gameState.secretNeon += 'O';
                if (e.code === 'KeyN' && gameState.secretNeon === 'NEO') {
                    updateAchievement('secret_finder', 1);
                    gameState.secretNeon = '';
                }
            });
            
            // Инициализируем счетчик проигрышей. Секретное достижение за 3 проигрыша подряд
            gameState.consecutiveLosses = 0;
        }

        // Запуск инициализации при загрузке страницы
        window.addEventListener('load', init);

        // Улучшенные визуальные эффекты
        function createExplosion(x, y, color, count = 15) {
            const container = document.getElementById('effects-container');
            
            for (let i = 0; i < count; i++) {
                const particle = document.createElement('div');
                particle.className = 'explosion-particle';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.background = color;
                
                // Случайное направление
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 50 + 30;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                
                container.appendChild(particle);
                
                // Удаляем частицу после анимации
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1000);
            }
        }

        // Траектория полета мяча
        function calculateTrajectory() {
            if (!gameState.cannon || !gameState.ball) return [];
            
            const points = [];
            const angle = gameState.cannon.angle;
            const power = document.getElementById('power-slider').value;
            
            const angleRad = angle * Math.PI / 180;
            const velocityX = Math.cos(angleRad) * (power / 3.5);
            const velocityY = -Math.sin(angleRad) * (power / 3.5);
            
            let x = gameState.ball.x;
            let y = gameState.ball.y;
            let time = 0;
            
            // Учитываем ветер в траектории
            const windEffect = gameState.windStrength * 0.0425;
            
            for (let i = 0; i < 20; i++) {
                time += 0.2;
                
                const newX = x + (velocityX + windEffect * time) * time;
                const newY = y + velocityY * time + 0.5 * 0.3 * time * time;
                
                // Проверяем, не вышла ли точка за границы
                if (newY > gameState.gameHeight || newX < 0 || newX > gameState.gameWidth) {
                    break;
                }
                
                points.push({ x: newX, y: newY });
            }
            
            return points;
        }

        function drawTrajectory() {
            const points = calculateTrajectory();
            const showTrajectory = document.getElementById('show-trajectory').checked;
            
            if (!showTrajectory || gameState.isBallFlying) return;
            
            ctx.strokeStyle = 'rgba(0, 255, 0, 0.3)';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 3]);
            ctx.beginPath();
            
            if (points.length > 0) {
                ctx.moveTo(points[0].x, points[0].y);
                for (let i = 1; i < points.length; i++) {
                    ctx.lineTo(points[i].x, points[i].y);
                }
            }
            
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Система тряски камеры
        function screenShake(intensity = 5, duration = 500) {
            const gameContainer = document.querySelector('.game-container');
            gameContainer.classList.add('shake');
            
            setTimeout(() => {
                gameContainer.classList.remove('shake');
            }, duration);
        }

        // Улучшенные сообщения
        function showEnhancedMessage(text, type) {
            const message = document.createElement('div');
            message.className = `message-popup ${type}-message`;
            message.textContent = text;
            message.style.color = type === 'good' ? '#00ff00' : '#ff0000';
            
            document.querySelector('.game-container').appendChild(message);
            
            setTimeout(() => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }, 2000);
        }

        // Система настроек звука
        function initAudioSettings() {
            const musicSlider = document.getElementById('music-volume-slider');
            const soundSlider = document.getElementById('sound-volume-slider');
            const trajectoryCheckbox = document.getElementById('show-trajectory');
            
            // Загружаем настройки из localStorage
            const savedSettings = localStorage.getItem('neonBirdsSettings');
            if (savedSettings) {
                const settings = JSON.parse(savedSettings);
                previousSettings.musicVolume = settings.musicVolume || 50;
                previousSettings.soundVolume = settings.soundVolume || 50;
                previousSettings.showTrajectory = settings.showTrajectory !== false;
                
                musicSlider.value = previousSettings.musicVolume;
                soundSlider.value = previousSettings.soundVolume;
                trajectoryCheckbox.checked = previousSettings.showTrajectory;
            }

            updateVolumeDisplays();
            applyAudioSettings();
        }

        function updateVolumeDisplays() {
            document.getElementById('music-volume-value').textContent = 
                document.getElementById('music-volume-slider').value + '%';
            document.getElementById('sound-volume-value').textContent = 
                document.getElementById('sound-volume-slider').value + '%';
        }

        function applyAudioSettings() {
            const musicVolume = document.getElementById('music-volume-slider').value / 100;
            const soundVolume = document.getElementById('sound-volume-slider').value / 100;
            const showTrajectory = document.getElementById('show-trajectory').checked;
            
            // Сохраняем текущие настройки
            previousSettings = {
                musicVolume: musicVolume * 100,
                soundVolume: soundVolume * 100,
                showTrajectory: showTrajectory
            };
            
            // Применяем громкость музыки
            menuMusic.forEach(music => music.volume = musicVolume * 0.5);
            gameMusic.forEach(music => music.volume = musicVolume * 0.5);
            
            // Применяем громкость звуков
            const soundElements = [
                hoverSound, errorSound, playSound, shootSound, 
                winSound, loseSound, exitSound, goodHitSound, 
                badHitSound, sliderSound, boundarySound, selectModeSound, achievementsSound
            ];
            
            soundElements.forEach(sound => {
                if (sound) {
                    const baseVolume = parseFloat(sound.getAttribute('data-base-volume') || sound.volume);
                    sound.volume = baseVolume * soundVolume;
                }
            });
            
            // Сохраняем настройки
            localStorage.setItem('neonBirdsSettings', JSON.stringify(previousSettings));
            
            // Применяем громкость звуков
            const soundMultipliers = {
                hoverSound: 0.3,
                errorSound: 0.5,
                playSound: 0.4,
                shootSound: 0.4,
                winSound: 0.6,
                loseSound: 0.32,
                exitSound: 0.4,
                goodHitSound: 0.5,
                badHitSound: 0.5,
                sliderSound: 0.6,
                boundarySound: 0.5
            };
            
            for (const [soundName, multiplier] of Object.entries(soundMultipliers)) {
                if (window[soundName]) {
                    window[soundName].volume = soundVolume * multiplier;
                }
            }

            // Настройка громкости для новых звуков
            if (timedEndSound) {
                timedEndSound.volume = soundVolume * 0.6;
            }
            if (achievementUnlockSound) {
                achievementUnlockSound.volume = soundVolume * 0.7;
            }
            
            // Сохраняем настройки
            const settings = {
                musicVolume: musicVolume * 100,
                soundVolume: soundVolume * 100,
                showTrajectory: showTrajectory
            };
            
            localStorage.setItem('neonBirdsSettings', JSON.stringify(settings));
        }

        function cancelSettings() {
            const musicSlider = document.getElementById('music-volume-slider');
            const soundSlider = document.getElementById('sound-volume-slider');
            const trajectoryCheckbox = document.getElementById('show-trajectory');
            
            // Восстанавливаем предыдущие настройки
            musicSlider.value = previousSettings.musicVolume;
            soundSlider.value = previousSettings.soundVolume;
            trajectoryCheckbox.checked = previousSettings.showTrajectory;
            
            updateVolumeDisplays();
            applyAudioSettings(); // Применяем восстановленные настройки
        }

        // Управление с клавиатуры
        function initKeyboardControls() {
            document.addEventListener('keydown', function(e) {
                if (gameState.screen !== 'game') return;
                
                const angleSlider = document.getElementById('angle-slider');
                const powerSlider = document.getElementById('power-slider');
                let angle = parseInt(angleSlider.value);
                let power = parseInt(powerSlider.value);
                
                switch(e.key) {
                    case 'ArrowUp':
                        e.preventDefault();
                        angle = Math.min(90, angle + 1);
                        angleSlider.value = angle;
                        angleSlider.dispatchEvent(new Event('input'));
                        break;
                        
                    case 'ArrowDown':
                        e.preventDefault();
                        angle = Math.max(1, angle - 1);
                        angleSlider.value = angle;
                        angleSlider.dispatchEvent(new Event('input'));
                        break;
                        
                    case 'ArrowRight':
                        e.preventDefault();
                        power = Math.min(100, power + 1);
                        powerSlider.value = power;
                        powerSlider.dispatchEvent(new Event('input'));
                        break;
                        
                    case 'ArrowLeft':
                        e.preventDefault();
                        power = Math.max(1, power - 1);
                        powerSlider.value = power;
                        powerSlider.dispatchEvent(new Event('input'));
                        break;
                        
                    case ' ':
                        e.preventDefault();
                        if (!gameState.isBallFlying) {
                            launchBall();
                        }
                        break;
                        
                    case 'Escape':
                         if (gameState.screen === 'game') {
                            e.preventDefault(); // Предотвращаем стандартное поведение Esc
                            togglePause();
                        }
                        // Также обрабатываем Esc в меню паузы для возврата в игру
                        else if (gameState.screen === 'pause') {
                            e.preventDefault();
                            togglePause();
                        }
                        break;
                }
            });
        }
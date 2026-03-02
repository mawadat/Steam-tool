/**
 * MMR Game Hub - Core Application Logic
 */

// --- Data Store ---
const db = {
    games: [
        {
            id: 'gta5',
            title: 'Grand Theft Auto V',
            image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=800',
            rating: '4.8',
            genre: 'Action/Open World',
            platforms: ['fa-windows', 'fa-playstation', 'fa-xbox'],
            desc: 'Grand Theft Auto V for PC offers players the option to explore the award-winning world of Los Santos and Blaine County in resolutions of up to 4k and beyond, as well as the chance to experience the game running at 60 frames per second.',
            req: {
                min: { os: 'Windows 10 64 Bit', cpu: 'Intel Core 2 Quad CPU Q6600 @ 2.40GHz (4 CPUs) / AMD Phenom 9850 Quad-Core Processor (4 CPUs) @ 2.5GHz', ram: '4GB', gpu: 'NVIDIA 9800 GT 1GB / AMD HD 4870 1GB (DX 10, 10.1, 11)' },
                rec: { os: 'Windows 10 64 Bit', cpu: 'Intel Core i5 3470 @ 3.2GHZ (4 CPUs) / AMD X8 FX-8350 @ 4GHZ (8 CPUs)', ram: '8GB', gpu: 'NVIDIA GTX 660 2GB / AMD HD7870 2GB' }
            }
        },
        {
            id: 'cyberpunk',
            title: 'Cyberpunk 2077',
            image: 'https://images.unsplash.com/photo-1620063251433-f5da1fe3a7aa?auto=format&fit=crop&q=80&w=800',
            rating: '4.5',
            genre: 'RPG/Cyberpunk',
            platforms: ['fa-windows', 'fa-playstation'],
            desc: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in the dark future of Night City — a dangerous megalopolis obsessed with power, glamor, and ceaseless body modification.',
            req: {
                min: { os: '64-bit Windows 10', cpu: 'Core i7-6700 or Ryzen 5 1600', ram: '12 GB RAM', gpu: 'GeForce GTX 1060 6GB or Radeon RX 580 8GB or Arc A380' },
                rec: { os: '64-bit Windows 10', cpu: 'Core i7-12700 or Ryzen 7 7800X3D', ram: '16 GB RAM', gpu: 'GeForce RTX 2060 SUPER or Radeon RX 5700 XT or Arc A770' }
            }
        },
        {
            id: 'valo',
            title: 'Valorant',
            image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800', // Placeholder
            rating: '4.7',
            genre: 'Tactical Shooter',
            platforms: ['fa-windows'],
            desc: 'Blend your style and experience on a global, competitive stage. You have 13 rounds to attack and defend your side using sharp gunplay and tactical abilities.',
            req: {
                min: { os: 'Windows 10 64-bit', cpu: 'Intel Core 2 Duo E8400 / AMD Athlon 200GE', ram: '4GB', gpu: 'Intel HD 4000 / Radeon R5 200' },
                rec: { os: 'Windows 10/11 64-bit', cpu: 'Intel i3-4150 / AMD Ryzen 3 1200', ram: '4GB', gpu: 'GeForce GT 730 / Radeon R7 240' }
            }
        },
        {
            id: 'rdr2',
            title: 'Red Dead Redemption 2',
            image: 'https://images.unsplash.com/photo-1601614271810-74eafd7d82cc?auto=format&fit=crop&q=80&w=800', // Placeholder
            rating: '4.9',
            genre: 'Action/Adventure',
            platforms: ['fa-windows', 'fa-playstation', 'fa-xbox'],
            desc: 'Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores, RDR2 is the epic tale of outlaw Arthur Morgan and the infamous Van der Linde gang.',
            req: {
                min: { os: 'Windows 10', cpu: 'Intel Core i5-2500K / AMD FX-6300', ram: '8GB', gpu: 'Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB' },
                rec: { os: 'Windows 10', cpu: 'Intel Core i7-4770K / AMD Ryzen 5 1500X', ram: '12GB', gpu: 'Nvidia GeForce GTX 1060 6GB / AMD Radeon RX 480 4GB' }
            }
        },
        {
            id: 'genshin',
            title: 'Genshin Impact',
            image: 'https://images.unsplash.com/photo-1616885370217-1c6fcabe1a73?auto=format&fit=crop&q=80&w=800',
            rating: '4.6',
            genre: 'Action RPG',
            platforms: ['fa-windows', 'fa-apple', 'fa-android', 'fa-playstation'],
            desc: 'Step into Teyvat, a vast world teeming with life and flowing with elemental energy. You and your sibling arrived here from another world.',
            req: {
                min: { os: 'Windows 7 SP1 64-bit / Android 8.1', cpu: 'Intel Core i5 / Arm v8a 64-bit', ram: '8 GB / 4 GB', gpu: 'NVIDIA GT 1030 and higher / Adreno 618' },
                rec: { os: 'Windows 10 64-bit / Android 11', cpu: 'Intel Core i7 equivalent or higher / Snapdragon 845', ram: '16 GB / 6 GB', gpu: 'NVIDIA GTX 1060 6 GB and higher / Adreno 650' }
            }
        },
        {
            id: 'minecraft',
            title: 'Minecraft',
            image: 'https://images.unsplash.com/photo-1607513746994-6c3effc65cb5?auto=format&fit=crop&q=80&w=800',
            rating: '4.9',
            genre: 'Sandbox / Survival',
            platforms: ['fa-windows', 'fa-apple', 'fa-android', 'fa-playstation', 'fa-xbox'],
            desc: 'Explore infinite worlds and build everything from the simplest of homes to the grandest of castles in Minecraft.',
            req: {
                min: { os: 'Windows 10 / Android 8.0', cpu: 'Intel Celeron J4105 / AMD FX-4100', ram: '4 GB', gpu: 'Intel HD Graphics 4000 / AMD Radeon R5' },
                rec: { os: 'Windows 10 / Android 11', cpu: 'Intel i7-6500U / AMD A8-6600K', ram: '8 GB', gpu: 'NVIDIA GeForce 940M / AMD Radeon HD 8570D' }
            }
        },
        {
            id: 'eldenring',
            title: 'Elden Ring',
            image: 'https://images.unsplash.com/photo-1647427494576-92c2daebabc6?auto=format&fit=crop&q=80&w=800',
            rating: '4.9',
            genre: 'Action RPG',
            platforms: ['fa-windows', 'fa-playstation', 'fa-xbox'],
            desc: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
            req: {
                min: { os: 'Windows 10', cpu: 'Intel Core i5-8400 / AMD Ryzen 3 3300X', ram: '12 GB RAM', gpu: 'NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580 4GB' },
                rec: { os: 'Windows 10/11', cpu: 'Intel Core i7-8700K / AMD Ryzen 5 3600X', ram: '16 GB RAM', gpu: 'NVIDIA GeForce GTX 1070 8GB / AMD Radeon RX Vega 56 8GB' }
            }
        },
        {
            id: 'cs2',
            title: 'Counter-Strike 2',
            image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800', // Reusing placeholder
            rating: '4.4',
            genre: 'Tactical Shooter',
            platforms: ['fa-windows'],
            desc: 'For over two decades, Counter-Strike has offered an elite competitive experience, one shaped by millions of players from across the globe.',
            req: {
                min: { os: 'Windows 10', cpu: '4 hardware CPU threads - Intel Core i5 750 or higher', ram: '8 GB RAM', gpu: 'Video card must be 1 GB or more and should be a DirectX 11-compatible with support for Shader Model 5.0' },
                rec: { os: 'Windows 10', cpu: 'Intel Core i5 750 or higher', ram: '8 GB RAM', gpu: 'GeForce GTX 970 / Radeon RX 480' }
            }
        },
        {
            id: 'bg3',
            title: 'Baldur\'s Gate 3',
            image: 'https://images.unsplash.com/photo-1620063251433-f5da1fe3a7aa?auto=format&fit=crop&q=80&w=800', // Reusing placeholder
            rating: '4.9',
            genre: 'RPG',
            platforms: ['fa-windows', 'fa-playstation', 'fa-apple'],
            desc: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.',
            req: {
                min: { os: 'Windows 10', cpu: 'Intel I5 4690 / AMD FX 8350', ram: '8 GB RAM', gpu: 'Nvidia GTX 970 / RX 480 (4GB+ of VRAM)' },
                rec: { os: 'Windows 10/11', cpu: 'Intel i7 8700K / AMD r5 3600', ram: '16 GB RAM', gpu: 'Nvidia 2060 Super / RX 5700 XT (8GB+ of VRAM)' }
            }
        }
    ],
    deals: [
        { id: 1, title: 'Cyberpunk 2077', platform: 'steam', platformIcon: 'fa-steam', oldPrice: '$59.99', newPrice: '$29.99', discount: '-50%' },
        { id: 2, title: 'Grand Theft Auto V', platform: 'steam', platformIcon: 'fa-steam', oldPrice: '$29.99', newPrice: '$14.99', discount: '-50%' },
        { id: 3, title: 'Terraria', platform: 'play', platformIcon: 'fa-google-play', oldPrice: '$4.99', newPrice: '$2.49', discount: '-50%' },
        { id: 4, title: 'Stardew Valley', platform: 'play', platformIcon: 'fa-google-play', oldPrice: '$4.99', newPrice: '$3.99', discount: '-20%' },
        { id: 5, title: 'Red Dead Redemption 2', platform: 'steam', platformIcon: 'fa-steam', oldPrice: '$59.99', newPrice: '$19.79', discount: '-67%' },
        { id: 6, title: 'Witcher 3: Wild Hunt', platform: 'steam', platformIcon: 'fa-steam', oldPrice: '$39.99', newPrice: '$9.99', discount: '-75%' },
        { id: 7, title: 'Minecraft', platform: 'play', platformIcon: 'fa-google-play', oldPrice: '$6.99', newPrice: '$4.99', discount: '-28%' },
    ]
};

// --- FPS Benchmark Data (Simplified Multipliers) ---
const fpsBenchmarks = {
    // Base FPS points for 1080p Middle Settings
    games: {
        cyberpunk: 60,
        valo: 300,
        gta5: 120,
        rdr2: 70,
        genshin: 144,
        minecraft: 240,
        eldenring: 60,
        cs2: 280,
        bg3: 85
    },
    gpu: {
        low: 0.5,
        mid: 1.0,
        high: 1.8,
        ultra: 2.5
    },
    cpu: {
        low: 0.6,
        mid: 1.0,
        high: 1.3,
        ultra: 1.6
    },
    ram: {
        '4': 0.4,
        '8': 0.75,
        '16': 1.0,
        '32': 1.05
    },
    storage: {
        hdd: 0.8, // HDDs cause severe stuttering/asset loading issues in modern games
        sata: 1.0,
        nvme: 1.05
    },
    resolution: {
        '1080': 1.0,
        '1440': 0.65,
        '2160': 0.35,
        'custom': 1.0 // Handled dynamically
    },
    preset: {
        low: 1.4,
        medium: 1.0,
        high: 0.7,
        ultra: 0.45
    }
};

// --- State ---
const state = {
    currentView: 'home',
    theme: 'dark'
};

// --- DOM Elements ---
const DOM = {
    appContent: document.getElementById('app-content'),
    navLinks: document.querySelectorAll('.nav-link'),
    themeToggle: document.getElementById('theme-toggle'),
    // Templates
    tplHome: document.getElementById('tpl-home'),
    tplTools: document.getElementById('tpl-tools'),
    tplDeals: document.getElementById('tpl-deals'),
    tplGameDetail: document.getElementById('tpl-game-detail'),
    tplGameCard: document.getElementById('tpl-game-card'),
    tplDealItem: document.getElementById('tpl-deal-item')
};

// --- Initialization ---
function init() {
    setupEventListeners();
    renderView('home');
}

// --- Event Listeners ---
function setupEventListeners() {
    // Navigation
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('data-target');

            // Update active state
            DOM.navLinks.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');

            renderView(target);
        });
    });

    // Theme Toggle
    DOM.themeToggle.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', state.theme);

        const icon = DOM.themeToggle.querySelector('i');
        if (state.theme === 'light') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

// --- Router / Render Engine ---
function renderView(viewName, extras = {}) {
    state.currentView = viewName;
    DOM.appContent.innerHTML = ''; // Clear current

    let contentNode;
    switch (viewName) {
        case 'home':
            contentNode = DOM.tplHome.content.cloneNode(true);
            renderHome(contentNode);
            break;
        case 'tools':
            contentNode = DOM.tplTools.content.cloneNode(true);
            renderTools(contentNode);
            break;
        case 'deals':
            contentNode = DOM.tplDeals.content.cloneNode(true);
            renderDeals(contentNode);
            break;
        case 'detail':
            contentNode = DOM.tplGameDetail.content.cloneNode(true);
            renderGameDetail(contentNode, extras.gameId);
            break;
    }

    if (contentNode) {
        DOM.appContent.appendChild(contentNode);
    }
}

// --- View Renderers ---

function renderHome(container) {
    const grid = container.querySelector('#featured-grid');
    const searchInput = container.querySelector('#search-input');

    // Render game cards
    const renderGames = (games) => {
        grid.innerHTML = '';
        games.forEach(game => {
            const cardNode = DOM.tplGameCard.content.cloneNode(true);
            const card = cardNode.querySelector('.game-card');

            card.querySelector('.game-title').textContent = game.title;
            card.querySelector('.game-img').src = game.image;
            card.querySelector('.rating-val').textContent = game.rating;
            card.querySelector('.genre-badge').textContent = game.genre;

            // Badges
            const badgesContainer = card.querySelector('.platform-badges');
            game.platforms.forEach(plat => {
                const b = document.createElement('div');
                b.className = 'badge';
                b.innerHTML = `<i class="fa-brands ${plat}"></i>`;
                badgesContainer.appendChild(b);
            });

            // Interaction
            card.addEventListener('click', () => {
                renderView('detail', { gameId: game.id });
                // Reset nav active states
                DOM.navLinks.forEach(l => l.classList.remove('active'));
            });

            grid.appendChild(cardNode);
        });
    };

    renderGames(db.games);

    // Search functionality (with CheapShark API integration)
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();

        // Show local faster if query is small
        if (term.length < 3) {
            const localFiltered = db.games.filter(g => g.title.toLowerCase().includes(term) || g.genre.toLowerCase().includes(term));
            renderGames(localFiltered);
            return;
        }

        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(async () => {
            try {
                // Fetch live from CheapShark API for "All Steam Games" approximation
                const res = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(term)}&limit=8`);
                const data = await res.json();

                const apiGames = data.map(g => ({
                    id: 'api_' + g.gameID,
                    title: g.external,
                    image: g.thumb,
                    rating: 'Steam',
                    genre: 'PC Deal',
                    platforms: ['fa-windows', 'fa-steam'],
                    desc: `Automatically fetched from CheapShark's Steam deals database. The cheapest recorded price for this game is $${g.cheapest}.`,
                    req: {
                        min: { os: 'Windows 10/11', cpu: 'Not specific for API result', ram: '4GB+', gpu: 'Any DX11' },
                        rec: { os: 'Windows 10/11', cpu: 'Not specific for API result', ram: '8GB+', gpu: 'Nvidia GTX 1060 / AMD RX 580' }
                    }
                }));

                // Keep local matches that fit too
                const localFiltered = db.games.filter(g => g.title.toLowerCase().includes(term) || g.genre.toLowerCase().includes(term));

                // Add new api games to db so "View Details" works
                apiGames.forEach(ag => {
                    if (!db.games.find(lg => lg.id === ag.id)) {
                        db.games.push(ag);
                    }
                });

                renderGames([...localFiltered, ...apiGames]);
            } catch (err) {
                console.error("API Search Failed", err);
                const localFiltered = db.games.filter(g => g.title.toLowerCase().includes(term) || g.genre.toLowerCase().includes(term));
                renderGames(localFiltered);
            }
        }, 400); // 400ms debounce
    });
}

function renderTools(container) {
    const form = container.querySelector('#fps-form');
    const resultBox = container.querySelector('#calc-result-box');
    const fpsVal = container.querySelector('#fps-val');
    const feedback = container.querySelector('#fps-feedback');

    const resSelect = container.querySelector('#calc-resolution');
    const gpuSelect = container.querySelector('#calc-gpu');
    const customResGroup = container.querySelector('#custom-res-group');
    const customGpuGroup = container.querySelector('#custom-gpu-group');
    const gameSelect = container.querySelector('#calc-game');

    // Populate game select with all localized games (excluding dynamically fetched APIs for calc to avoid empty specs)
    gameSelect.innerHTML = '';
    db.games.filter(g => !g.id.startsWith('api_')).forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.id;
        opt.textContent = g.title;
        gameSelect.appendChild(opt);
    });

    // Toggle custom inputs
    resSelect.addEventListener('change', (e) => {
        customResGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
    });

    const cpuSelect = container.querySelector('#calc-cpu');
    const customCpuGroup = container.querySelector('#custom-cpu-group');
    cpuSelect.addEventListener('change', (e) => {
        customCpuGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
    });

    gpuSelect.addEventListener('change', (e) => {
        customGpuGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
    });

    const ramSelect = container.querySelector('#calc-ram');
    const customRamGroup = container.querySelector('#custom-ram-group');
    ramSelect.addEventListener('change', (e) => {
        customRamGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
    });

    const storageSelect = container.querySelector('#calc-storage');
    const customStorageGroup = container.querySelector('#custom-storage-group');
    storageSelect.addEventListener('change', (e) => {
        customStorageGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const game = container.querySelector('#calc-game').value;
        const res = resSelect.value;
        const gpu = gpuSelect.value;
        const cpu = container.querySelector('#calc-cpu').value;
        const ram = container.querySelector('#calc-ram').value;
        const storage = container.querySelector('#calc-storage').value;
        const preset = container.querySelector('#calc-preset').value;

        // Custom Resolution Math
        let resMultiplier = 1.0;
        if (res === 'custom') {
            const w = parseInt(container.querySelector('#custom-res-w').value) || 1920;
            const h = parseInt(container.querySelector('#custom-res-h').value) || 1080;
            resMultiplier = 2073600 / (w * h); // Base 1080p ratio
        } else {
            resMultiplier = fpsBenchmarks.resolution[res];
        }

        // Custom GPU Math
        let gpuMultiplier = 1.0;
        if (gpu === 'custom') {
            gpuMultiplier = parseFloat(container.querySelector('#custom-gpu-multiplier').value) || 1.0;
        } else {
            gpuMultiplier = fpsBenchmarks.gpu[gpu] || 1.0;
        }

        const cpuMult = cpu === 'custom' ? (parseFloat(container.querySelector('#custom-cpu-multiplier').value) || 1.0) : (fpsBenchmarks.cpu[cpu] || 1.0);

        let ramAmount = 16;
        if (ram === 'custom') {
            ramAmount = parseInt(container.querySelector('#custom-ram-val').value) || 16;
        } else {
            ramAmount = parseInt(ram);
        }

        // Manual RAM curve mapping since it's highly variable
        let ramMult = 1.0;
        if (ramAmount <= 4) ramMult = 0.4;
        else if (ramAmount < 16) ramMult = 0.75;
        else if (ramAmount >= 32) ramMult = 1.05;

        const storageMult = storage === 'custom' ? (parseFloat(container.querySelector('#custom-storage-val').value) || 1.0) : (fpsBenchmarks.storage[storage] || 1.0);
        const presetMult = fpsBenchmarks.preset[preset] || 1.0;

        let systemScore = gpuMultiplier;
        let warningMsg = "";

        if (cpuMult < gpuMultiplier * 0.7) {
            systemScore = (gpuMultiplier * 0.4) + (cpuMult * 0.6); // CPU Bottleneck
            warningMsg = "⚠️ Severe CPU Bottleneck detected. ";
        }
        if (ramMult < 0.8) {
            systemScore *= ramMult;
            warningMsg += "⚠️ Low RAM will cause major stuttering. ";
        }
        if (storageMult < 1.0) {
            warningMsg += "⚠️ HDD selected. Expect slow loading and asset pop-in.";
        }

        const bottleneckWarn = container.querySelector('#bottleneck-warn');
        if (bottleneckWarn) bottleneckWarn.textContent = warningMsg;

        // Calculate
        const base = fpsBenchmarks.games[game] || 90;
        let estimated = base * systemScore * storageMult * resMultiplier * presetMult;
        estimated = Math.round(estimated);

        // Display result
        resultBox.classList.remove('hidden');

        if (isNaN(estimated) || estimated <= 0) {
            fpsVal.textContent = "Error";
            fpsVal.style.color = "var(--clr-danger)";
            feedback.textContent = "Could not calculate FPS. Please check your custom inputs.";
            return;
        }

        // Animate counter
        let current = 0;
        const inc = Math.max(1, Math.ceil(estimated / 30));
        const timer = setInterval(() => {
            current += inc;
            if (current >= estimated) {
                current = estimated;
                clearInterval(timer);
            }
            fpsVal.textContent = current;
        }, 30);

        // Color logic
        fpsVal.className = 'fps-number';
        if (estimated >= 60) {
            fpsVal.classList.add('text-success');
            fpsVal.style.color = 'var(--clr-success)';
            feedback.textContent = "Great! Extremely playable experience.";
        } else if (estimated >= 30) {
            fpsVal.classList.add('text-warning');
            fpsVal.style.color = 'var(--clr-warning)';
            feedback.textContent = "Playable, but might experience some stuttering in intense scenes.";
        } else {
            fpsVal.classList.add('text-danger');
            fpsVal.style.color = 'var(--clr-danger)';
            feedback.textContent = "Unplayable. Consider lowering settings or upgrading hardware.";
        }
    });
}

function renderDeals(container) {
    const listContainer = container.querySelector('#deals-list-container');
    const filters = container.querySelectorAll('.deals-filter .btn');

    let currentFilter = 'all';

    const renderList = (filterName) => {
        listContainer.innerHTML = '';
        let filteredDeals = db.deals;
        if (filterName !== 'all') {
            filteredDeals = db.deals.filter(d => d.platform === filterName);
        }

        filteredDeals.forEach(deal => {
            const itemNode = DOM.tplDealItem.content.cloneNode(true);

            itemNode.querySelector('.deal-title').textContent = deal.title;
            itemNode.querySelector('.deal-platform').innerHTML = `<i class="fa-brands ${deal.platformIcon}"></i> ${deal.platform === 'steam' ? 'Steam' : 'Play Store'}`;
            itemNode.querySelector('.price-old').textContent = deal.oldPrice;
            itemNode.querySelector('.price-new').textContent = deal.newPrice;
            itemNode.querySelector('.price-discount-badge').textContent = deal.discount;

            listContainer.appendChild(itemNode);
        });
    };

    // Initial Render
    renderList('all');

    // Filter Event Listeners
    filters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filters.forEach(b => b.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');

            if (target.id === 'filter-all') renderList('all');
            if (target.id === 'filter-steam') renderList('steam');
            if (target.id === 'filter-play') renderList('play');
        });
    });
}

function renderGameDetail(container, gameId) {
    const game = db.games.find(g => g.id === gameId);
    if (!game) return;

    container.querySelector('#detail-title').textContent = game.title;
    container.querySelector('#detail-img').src = game.image;
    container.querySelector('#detail-desc').textContent = game.desc;

    const tagsContainer = container.querySelector('#detail-tags');
    tagsContainer.innerHTML = `
        <span class="detail-tag"><i class="fa-solid fa-star text-warning"></i> ${game.rating}</span>
        <span class="detail-tag"><i class="fa-solid fa-gamepad"></i> ${game.genre}</span>
    `;

    const renderReq = (reqObj, listId) => {
        const ul = container.querySelector(`#${listId}`);
        ul.innerHTML = `
            <li><strong>OS</strong> <span>${reqObj.os}</span></li>
            <li><strong>CPU</strong> <span>${reqObj.cpu}</span></li>
            <li><strong>Memory</strong> <span>${reqObj.ram}</span></li>
            <li><strong>Graphics</strong> <span>${reqObj.gpu}</span></li>
        `;
    };

    renderReq(game.req.min, 'req-min');
    renderReq(game.req.rec, 'req-rec');

    // Back button
    container.querySelector('#btn-back').addEventListener('click', () => {
        renderView('home');
        // Restore nav active state
        DOM.navLinks[0].classList.add('active');
    });
}

// Start App
document.addEventListener('DOMContentLoaded', init);

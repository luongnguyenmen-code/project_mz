let currentSection = 'home';
let isLoggedIn = false;
let authMode = 'login';
let currentGame = null;
let gameState = {};
let playerScore = 0;
let currentForumFilter = 'all';

function showSection(sectionName) {
    // Ẩn tất cả các phần
    const sections = ['home', 'admin', 'games', 'playgame', 'courses', 'about', 'contact'];
    sections.forEach(section => {
        const element = document.getElementById(section + '-section');
        if (element) {
            element.classList.add('section-hidden');
        }
    });

    // Hiển thị phần được chọn
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.remove('section-hidden');
        targetSection.classList.add('fade-in');
        currentSection = sectionName;
    }

    // Đóng menu di động nếu đang mở
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
    }

    // Kiểm tra nếu phần admin yêu cầu xác thực
    if (sectionName === 'admin' && !isLoggedIn) {
        openAuthModal('login');
        showSection('home');
    }

    
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

function openAuthModal(mode) {
    authMode = mode;
    const modal = document.getElementById('auth-modal');
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const buttonText = document.getElementById('auth-button-text');
    const switchText = document.getElementById('auth-switch-text');
    const switchButton = document.getElementById('auth-switch-button');
    const registerFields = document.getElementById('register-fields');

    if (mode === 'login') {
        title.textContent = 'Chào Mừng Trở Lại';
        subtitle.textContent = 'Đăng nhập vào tài khoản của bạn';
        buttonText.textContent = 'Đăng Nhập';
        switchText.textContent = 'Chưa có tài khoản?';
        switchButton.textContent = 'Đăng ký';
        registerFields.classList.add('section-hidden');
    } else {
        title.textContent = 'Tạo Tài Khoản';
        subtitle.textContent = 'Tham gia cộng đồng của chúng tôi ngay hôm nay';
        buttonText.textContent = 'Đăng Ký';
        switchText.textContent = 'Đã có tài khoản?';
        switchButton.textContent = 'Đăng nhập';
        registerFields.classList.remove('section-hidden');
    }

    modal.classList.remove('section-hidden');
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    modal.classList.add('section-hidden');
}

function toggleAuthMode() {
    authMode = authMode === 'login' ? 'register' : 'login';
    openAuthModal(authMode);
}

function handleAuth(event) {
    event.preventDefault();

    // Mô phỏng xác thực
    isLoggedIn = true;


    // Cập nhật UI
    const userMenu = document.getElementById('user-menu');
    const authButtons = document.getElementById('auth-buttons');

    userMenu.classList.remove('section-hidden');
    authButtons.classList.add('section-hidden');

    closeAuthModal();
    showSuccessMessage(authMode === 'login' ? 'Đăng nhập thành công!' : 'Tài khoản được tạo thành công!');

    // Xóa form
    document.getElementById('auth-form').reset();
}

function logout() {
    isLoggedIn = false;

    // Cập nhật UI
    const userMenu = document.getElementById('user-menu');
    const authButtons = document.getElementById('auth-buttons');

    userMenu.classList.add('section-hidden');
    authButtons.classList.remove('section-hidden');

    showSuccessMessage('Đăng xuất thành công!');
    showSection('home');
}

function handleContactForm(event) {
    event.preventDefault();

    // Mô phỏng gửi form
    showSuccessMessage('Tin nhắn đã được gửi thành công! Chúng tôi sẽ liên hệ lại với bạn sớm.');

    // Xóa form
    event.target.reset();
}

function showSuccessMessage(message) {
    const successMessage = document.getElementById('success-message');
    const successText = document.getElementById('success-text');

    successText.textContent = message;
    successMessage.classList.remove('section-hidden');

    setTimeout(() => {
        successMessage.classList.add('section-hidden');
    }, 3000);
}

// Khởi tạo trang
document.addEventListener('DOMContentLoaded', function () {
    showSection('home');
});

// Đóng modal khi nhấp bên ngoài
document.getElementById('auth-modal').addEventListener('click', function (event) {
    if (event.target === this) {
        closeAuthModal();
    }
});



(function () { function c() { var b = a.contentDocument || a.contentWindow.document; if (b) { var d = b.createElement('script'); d.innerHTML = "window.__CF$cv$params={r:'99494ccd817fce82',t:'MTc2MTQ3NDg1NC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);"; b.getElementsByTagName('head')[0].appendChild(d) } } if (document.body) { var a = document.createElement('iframe'); a.height = 1; a.width = 1; a.style.position = 'absolute'; a.style.top = 0; a.style.left = 0; a.style.border = 'none'; a.style.visibility = 'hidden'; document.body.appendChild(a); if ('loading' !== document.readyState) c(); else if (window.addEventListener) document.addEventListener('DOMContentLoaded', c); else { var e = document.onreadystatechange || function () { }; document.onreadystatechange = function (b) { e(b); 'loading' !== document.readyState && (document.onreadystatechange = e, c()) } } } })();

// mini game 

// Game data and state
const games = [
    { id: 'rps', name: 'Kéo Búa Bao', category: 'arcade', emoji: '✂️', description: 'Game kinh điển với máy tính' },
    { id: 'whack', name: 'Đập Chuột', category: 'reaction', emoji: '🔨', description: 'Thử thách phản xạ!' },
    { id: '2048', name: '2048', category: 'puzzle', emoji: '🔢', description: 'Ghép số để đạt 2048' },
    { id: 'memory', name: 'Trí Nhớ', category: 'puzzle', emoji: '🎯', description: 'Tìm các cặp giống nhau!' },
    { id: 'snake', name: 'Rắn Săn Mồi', category: 'arcade', emoji: '🐍', description: 'Game rắn kinh điển' },
    { id: 'tetris', name: 'Xếp Hình', category: 'puzzle', emoji: '🧩', description: 'Xếp các khối hình' },
    { id: 'pong', name: 'Bóng Bàn', category: 'arcade', emoji: '🏓', description: 'Game vợt bóng cổ điển' },
    { id: 'simon', name: 'Theo Nhạc', category: 'reaction', emoji: '🎵', description: 'Theo dõi giai điệu' },
    { id: 'bomber', name: 'Đặt Bom', category: 'strategy', emoji: '💣', description: 'Phá hủy tường và kẻ thù' },
    { id: 'shooting', name: 'Bắn Bia', category: 'reaction', emoji: '🎯', description: 'Bắn trúng mục tiêu' },
    { id: 'flappy', name: 'Chim Bay', category: 'arcade', emoji: '🐦', description: 'Bay qua các chướng ngại vật' },
    { id: 'breakout', name: 'Phá Gạch', category: 'arcade', emoji: '🧱', description: 'Phá vỡ tất cả gạch' },
    { id: 'maze', name: 'Mê Cung', category: 'puzzle', emoji: '🌀', description: 'Tìm đường ra khỏi mê cung' },
    { id: 'typing', name: 'Đánh Máy', category: 'skill', emoji: '⌨️', description: 'Thử thách tốc độ gõ phím' },
    { id: 'sudoku', name: 'Sudoku', category: 'puzzle', emoji: '🔢', description: 'Giải đố số logic' },
    { id: 'chess', name: 'Cờ Vua', category: 'strategy', emoji: '♟️', description: 'Đấu cờ với máy tính' },
    { id: 'checkers', name: 'Cờ Đam', category: 'strategy', emoji: '⚫', description: 'Game cờ đam cổ điển' },
    { id: 'tictactoe', name: 'Cờ Caro', category: 'strategy', emoji: '❌', description: 'Xếp 3 ô liên tiếp' },
    { id: 'dino', name: 'Khủng Long', category: 'arcade', emoji: '🦕', description: 'Nhảy qua chướng ngại vật' },
    { id: 'frogger', name: 'Ếch Qua Đường', category: 'arcade', emoji: '🐸', description: 'Băng qua đường an toàn' }
];

const forumPosts = [
    {
        id: 1,
        title: "Vừa đạt 65,000 điểm trong 2048! 🎉",
        category: "scores",
        author: "ChuyenGiaGiaiDo",
        content: "Cuối cùng cũng vượt qua được ô 32k! Đây là chiến thuật của mình...",
        replies: 28,
        likes: 52,
        time: "2 giờ trước"
    },
    {
        id: 2,
        title: "Chiến thuật hay nhất cho Rắn Săn Mồi?",
        category: "strategies",
        author: "RanSanMoi2024",
        content: "Làm sao để rắn dài hơn 500 điểm mà không bị tự cắn vậy các bạn?",
        replies: 34,
        likes: 67,
        time: "3 giờ trước"
    },
    {
        id: 3,
        title: "Đề xuất: Thêm game Bomber nhiều người chơi!",
        category: "suggestions",
        author: "GameThuVN",
        content: "Mình muốn có phiên bản Đặt Bom mà nhiều người có thể chơi cùng lúc...",
        replies: 12,
        likes: 78,
        time: "1 ngày trước"
    },
    {
        id: 4,
        title: "Mẹo chơi Tetris để xếp được Tetris liên tục",
        category: "strategies",
        author: "XepHinhPro",
        content: "Sau nhiều năm chơi, mình tìm ra cách xếp 4 hàng liên tiếp...",
        replies: 56,
        likes: 123,
        time: "5 giờ trước"
    },
    {
        id: 5,
        title: "Ai chơi Flappy Bird vượt qua 100 điểm chưa? 🐦",
        category: "general",
        author: "ChimBayXa",
        content: "Mình đang mắc kẹt ở 87 điểm, có ai chia sẻ kinh nghiệm không?",
        replies: 41,
        likes: 89,
        time: "7 giờ trước"
    }
];

const leaderboard = [
    { name: "RanSanMoi2024", score: 245000, game: "Rắn Săn Mồi", avatar: "🐍" },
    { name: "XepHinhPro", score: 189500, game: "Xếp Hình", avatar: "🧩" },
    { name: "ChimBayXa", score: 156300, game: "Chim Bay", avatar: "🐦" },
    { id: 'GameThuVN2024', score: 145000, game: "2048", avatar: "🏆" },
    { name: "PhanXaVang", score: 128500, game: "Đập Chuột", avatar: "⚡" },
    { name: "PhaGachSieu", score: 98700, game: "Phá Gạch", avatar: "🧱" }
];

function getCategoryName(category) {
    const names = {
        'puzzle': 'Giải Đố',
        'arcade': 'Arcade',
        'reaction': 'Phản Xạ',
        'strategy': 'Chiến Thuật',
        'skill': 'Kỹ Năng'
    };
    return names[category] || category;
}

function filterGames(category, btn) {
    // Bỏ active trên tất cả các nút
    document.querySelectorAll('.game-filter-btn').forEach(b => {
        b.classList.remove('bg-blue-600', 'text-white');
        b.classList.add('bg-gray-200', 'text-gray-700');
    });

    // Gán màu xanh đậm cho nút đang chọn
    btn.classList.remove('bg-gray-200', 'text-gray-700');
    btn.classList.add('bg-blue-600', 'text-white');

    // Lọc game
    const filteredGames = category === 'all' ? games : games.filter(game => game.category === category);
    const container = document.getElementById('gamesGrid');

    container.innerHTML = filteredGames.map(game => `
        <div class="bg-white rounded-xl shadow-md overflow-hidden card-hover">
            <div class="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span class="text-6xl">${game.emoji}</span>
            </div>
            <div class="p-6">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">${game.name}</h3>
                <p class="text-gray-600 mb-4">${game.description}</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-sm text-gray-500">⭐ 4.8 (234 đánh giá)</span>
                    <span class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">${getCategoryName(game.category)}</span>
                </div>
                <button onclick="playGame('${game.id}')" class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Chơi Ngay</button>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    renderGames();
    renderLeaderboard();
    //renderForumPosts();
});

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            updateActiveNav(this);
        });
    });

    // New Post Modal
    // document.getElementById('closeNewPost').addEventListener('click', closeNewPostModal);
    // document.getElementById('newPostForm').addEventListener('submit', function (e) {
    //     e.preventDefault();
    //     createNewPost();
    // });

    // // Close modals when clicking outside
    // ['loginModal', 'newPostModal'].forEach(modalId => {
    //     document.getElementById(modalId).addEventListener('click', function (e) {
    //         if (e.target === this) {
    //             this.classList.add('hidden');
    //         }
    //     });
    // });
}

function renderGames() {
    const container = document.getElementById('gamesGrid');
    container.innerHTML = games.map(game => `
        <div class="bg-white rounded-xl shadow-md overflow-hidden card-hover">
            <div class="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span class="text-6xl">${game.emoji}</span>
            </div>
            <div class="p-6">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">${game.name}</h3>
                <p class="text-gray-600 mb-4">${game.description}</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-sm text-gray-500">⭐ 4.8 (234 đánh giá)</span>
                    <span class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">${getCategoryName(game.category)}</span>
                </div>
                <button onclick="playGame('${game.id}')" class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Chơi Ngay</button>
            </div>
        </div>
    `).join('');

}


function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-game-purple text-blue-700 px-6 py-4 rounded-lg shadow-lg z-50 animate-bounce-slow';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 4000);
}

function playGame(gameId) {
    if (!isLoggedIn) {
        showNotification('Vui lòng Đăng Nhập trước khi chơi!');
        return;
    }

    currentGame = gameId;
    showSection('playgame');
    loadGame(gameId);
}

function loadGame(gameId) {
    const gameArea = document.getElementById('gameArea');
    const gameScore = document.getElementById('gameScore');
    gameScore.textContent = 'Điểm: 0';

    switch (gameId) {
        case 'rps':
            loadRockPaperScissors();
            break;
        case 'whack':
            loadWhackAMole();
            break;
        case '2048':
            load2048();
            break;
        case 'memory':
            loadMemoryGame();
            break;
        case 'snake':
            loadSnakeGame();
            break;
        case 'tetris':
            loadTetrisGame();
            break;
        case 'flappy':
            loadFlappyBird();
            break;
        case 'breakout':
            loadBreakoutGame();
            break;
        case 'typing':
            loadTypingGame();
            break;
        default:
            gameArea.innerHTML = `
                        <div class="text-center py-20">
                            <div class="text-6xl mb-4">🚧</div>
                            <h3 class="text-2xl font-bold mb-4">Game Sắp Ra Mắt!</h3>
                            <p class="text-gray-400 mb-6">Game này đang được phát triển. Hãy quay lại sau nhé!</p>
                            <button onclick="showSection('games')" class="bg-game-purple hover:bg-purple-600 px-6 py-3 rounded-full transition-colors">
                                Quay Lại Game
                            </button>
                        </div>
                    `;
    }
}

// Snake Game
function loadSnakeGame() {
    const gameArea = document.getElementById('gameArea');
    gameState = {
        snake: [{ x: 10, y: 10 }],
        food: { x: 15, y: 15 },
        direction: { x: 0, y: 0 },
        score: 0,
        gameRunning: false
    };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">🐍 Rắn Săn Mồi</h3>
                    <div class="mb-6">
                        <button id="snakeStart" onclick="startSnake()" class="bg-game-green hover:bg-green-600 px-6 py-3 rounded-full font-bold transition-colors">
                            Bắt Đầu
                        </button>
                        <div class="text-sm text-gray-400 mt-2">Dùng phím mũi tên để điều khiển</div>
                    </div>
                    <div class="inline-block bg-black border-2 border-game-green rounded-lg">
                        <canvas id="snakeCanvas" width="400" height="400" class="block"></canvas>
                    </div>
                </div>
            `;

    drawSnake();
    document.addEventListener('keydown', handleSnakeKeyPress);
}

function startSnake() {
    if (gameState.gameRunning) return;

    gameState.gameRunning = true;
    gameState.direction = { x: 1, y: 0 };
    document.getElementById('snakeStart').textContent = 'Đang Chơi...';
    document.getElementById('snakeStart').disabled = true;

    gameState.gameLoop = setInterval(() => {
        updateSnake();
        drawSnake();
    }, 150);
}

function updateSnake() {
    if (!gameState.gameRunning) return;

    const head = {
        x: gameState.snake[0].x + gameState.direction.x,
        y: gameState.snake[0].y + gameState.direction.y
    };

    // Check wall collision
    if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
        endSnakeGame();
        return;
    }

    // Check self collision
    if (gameState.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        endSnakeGame();
        return;
    }

    gameState.snake.unshift(head);

    // Check food collision
    if (head.x === gameState.food.x && head.y === gameState.food.y) {
        gameState.score += 10;
        document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;
        generateFood();
    } else {
        gameState.snake.pop();
    }
}

function drawSnake() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 400, 400);

    // Draw snake
    ctx.fillStyle = '#10B981';
    gameState.snake.forEach(segment => {
        ctx.fillRect(segment.x * 20, segment.y * 20, 18, 18);
    });

    // Draw food
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(gameState.food.x * 20, gameState.food.y * 20, 18, 18);
}

function generateFood() {
    do {
        gameState.food = {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
        };
    } while (gameState.snake.some(segment => segment.x === gameState.food.x && segment.y === gameState.food.y));
}

function handleSnakeKeyPress(e) {
    if (!gameState.gameRunning || currentGame !== 'snake') return;

    switch (e.key) {
        case 'ArrowUp':
            if (gameState.direction.y === 0) gameState.direction = { x: 0, y: -1 };
            break;
        case 'ArrowDown':
            if (gameState.direction.y === 0) gameState.direction = { x: 0, y: 1 };
            break;
        case 'ArrowLeft':
            if (gameState.direction.x === 0) gameState.direction = { x: -1, y: 0 };
            break;
        case 'ArrowRight':
            if (gameState.direction.x === 0) gameState.direction = { x: 1, y: 0 };
            break;
    }
}

function endSnakeGame() {
    gameState.gameRunning = false;
    clearInterval(gameState.gameLoop);
    document.getElementById('snakeStart').textContent = 'Chơi Lại';
    document.getElementById('snakeStart').disabled = false;
    showNotification(`Game Over! Điểm cuối: ${gameState.score} 🐍`);
}

// Tetris Game
function loadTetrisGame() {
    const gameArea = document.getElementById('gameArea');
    gameState = {
        board: Array(20).fill().map(() => Array(10).fill(0)),
        currentPiece: null,
        score: 0,
        gameRunning: false
    };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">🧩 Xếp Hình Tetris</h3>
                    <div class="mb-6">
                        <button id="tetrisStart" onclick="startTetris()" class="bg-game-blue hover:bg-blue-600 px-6 py-3 rounded-full font-bold transition-colors">
                            Bắt Đầu
                        </button>
                        <div class="text-sm text-gray-400 mt-2">A/D: Trái/Phải, S: Xuống, W: Xoay</div>
                    </div>
                    <div class="inline-block bg-black border-2 border-game-blue rounded-lg">
                        <canvas id="tetrisCanvas" width="300" height="600" class="block"></canvas>
                    </div>
                </div>
            `;

    drawTetris();
    document.addEventListener('keydown', handleTetrisKeyPress);
}

function startTetris() {
    if (gameState.gameRunning) return;

    gameState.gameRunning = true;
    gameState.currentPiece = generateTetrisPiece();
    document.getElementById('tetrisStart').textContent = 'Đang Chơi...';
    document.getElementById('tetrisStart').disabled = true;

    gameState.gameLoop = setInterval(() => {
        updateTetris();
        drawTetris();
    }, 500);
}

function generateTetrisPiece() {
    const pieces = [
        [[1, 1, 1, 1]], // I
        [[1, 1], [1, 1]], // O
        [[0, 1, 0], [1, 1, 1]], // T
        [[0, 1, 1], [1, 1, 0]], // S
        [[1, 1, 0], [0, 1, 1]], // Z
        [[1, 0, 0], [1, 1, 1]], // J
        [[0, 0, 1], [1, 1, 1]]  // L
    ];

    const colors = ['#00FFFF', '#FFFF00', '#800080', '#00FF00', '#FF0000', '#0000FF', '#FFA500'];
    const piece = pieces[Math.floor(Math.random() * pieces.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return {
        shape: piece,
        x: Math.floor((10 - piece[0].length) / 2),
        y: 0,
        color: color
    };
}

function updateTetris() {
    if (!gameState.gameRunning) return;

    // Try to move piece down
    if (canMovePiece(gameState.currentPiece.x, gameState.currentPiece.y + 1, gameState.currentPiece.shape)) {
        gameState.currentPiece.y++;
    } else {
        // Place piece and generate new one
        placePiece();
        clearLines();
        gameState.currentPiece = generateTetrisPiece();

        // Check game over
        if (!canMovePiece(gameState.currentPiece.x, gameState.currentPiece.y, gameState.currentPiece.shape)) {
            endTetrisGame();
        }
    }
}

function canMovePiece(x, y, shape) {
    for (let row = 0; row < shape.length; row++) {
        for (let col = 0; col < shape[row].length; col++) {
            if (shape[row][col]) {
                const newX = x + col;
                const newY = y + row;

                if (newX < 0 || newX >= 10 || newY >= 20 || (newY >= 0 && gameState.board[newY][newX])) {
                    return false;
                }
            }
        }
    }
    return true;
}

function placePiece() {
    const piece = gameState.currentPiece;
    for (let row = 0; row < piece.shape.length; row++) {
        for (let col = 0; col < piece.shape[row].length; col++) {
            if (piece.shape[row][col]) {
                const x = piece.x + col;
                const y = piece.y + row;
                if (y >= 0) {
                    gameState.board[y][x] = piece.color;
                }
            }
        }
    }
}

function clearLines() {
    let linesCleared = 0;
    for (let row = 19; row >= 0; row--) {
        if (gameState.board[row].every(cell => cell !== 0)) {
            gameState.board.splice(row, 1);
            gameState.board.unshift(Array(10).fill(0));
            linesCleared++;
            row++; // Check the same row again
        }
    }

    if (linesCleared > 0) {
        gameState.score += linesCleared * 100;
        document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;
    }
}

function drawTetris() {
    const canvas = document.getElementById('tetrisCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 300, 600);

    // Draw board
    for (let row = 0; row < 20; row++) {
        for (let col = 0; col < 10; col++) {
            if (gameState.board[row][col]) {
                ctx.fillStyle = gameState.board[row][col];
                ctx.fillRect(col * 30, row * 30, 28, 28);
            }
        }
    }

    // Draw current piece
    if (gameState.currentPiece) {
        ctx.fillStyle = gameState.currentPiece.color;
        const piece = gameState.currentPiece;
        for (let row = 0; row < piece.shape.length; row++) {
            for (let col = 0; col < piece.shape[row].length; col++) {
                if (piece.shape[row][col]) {
                    ctx.fillRect((piece.x + col) * 30, (piece.y + row) * 30, 28, 28);
                }
            }
        }
    }
}

function handleTetrisKeyPress(e) {
    if (!gameState.gameRunning || currentGame !== 'tetris' || !gameState.currentPiece) return;

    switch (e.key.toLowerCase()) {
        case 'a':
        case 'arrowleft':
            if (canMovePiece(gameState.currentPiece.x - 1, gameState.currentPiece.y, gameState.currentPiece.shape)) {
                gameState.currentPiece.x--;
            }
            break;
        case 'd':
        case 'arrowright':
            if (canMovePiece(gameState.currentPiece.x + 1, gameState.currentPiece.y, gameState.currentPiece.shape)) {
                gameState.currentPiece.x++;
            }
            break;
        case 's':
        case 'arrowdown':
            if (canMovePiece(gameState.currentPiece.x, gameState.currentPiece.y + 1, gameState.currentPiece.shape)) {
                gameState.currentPiece.y++;
            }
            break;
        case 'w':
        case 'arrowup':
            const rotated = rotatePiece(gameState.currentPiece.shape);
            if (canMovePiece(gameState.currentPiece.x, gameState.currentPiece.y, rotated)) {
                gameState.currentPiece.shape = rotated;
            }
            break;
    }
    drawTetris();
}

function rotatePiece(shape) {
    const rotated = [];
    for (let col = 0; col < shape[0].length; col++) {
        const newRow = [];
        for (let row = shape.length - 1; row >= 0; row--) {
            newRow.push(shape[row][col]);
        }
        rotated.push(newRow);
    }
    return rotated;
}

function endTetrisGame() {
    gameState.gameRunning = false;
    clearInterval(gameState.gameLoop);
    document.getElementById('tetrisStart').textContent = 'Chơi Lại';
    document.getElementById('tetrisStart').disabled = false;
    showNotification(`Game Over! Điểm cuối: ${gameState.score} 🧩`);
}

// Flappy Bird Game
function loadFlappyBird() {
    const gameArea = document.getElementById('gameArea');
    gameState = {
        bird: { x: 50, y: 200, velocity: 0 },
        pipes: [],
        score: 0,
        gameRunning: false
    };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">🐦 Chim Bay</h3>
                    <div class="mb-6">
                        <button id="flappyStart" onclick="startFlappy()" class="bg-game-orange hover:bg-yellow-600 px-6 py-3 rounded-full font-bold transition-colors">
                            Bắt Đầu
                        </button>
                        <div class="text-sm text-gray-400 mt-2">Nhấn Space hoặc click để bay</div>
                    </div>
                    <div class="inline-block bg-gradient-to-b from-blue-400 to-green-400 border-2 border-game-orange rounded-lg relative overflow-hidden">
                        <canvas id="flappyCanvas" width="400" height="600" class="block cursor-pointer"></canvas>
                    </div>
                </div>
            `;

    const canvas = document.getElementById('flappyCanvas');
    canvas.addEventListener('click', flap);
    document.addEventListener('keydown', handleFlappyKeyPress);
    drawFlappy();
}

function startFlappy() {
    if (gameState.gameRunning) return;

    gameState.gameRunning = true;
    gameState.bird = { x: 50, y: 200, velocity: 0 };
    gameState.pipes = [];
    gameState.score = 0;

    document.getElementById('flappyStart').textContent = 'Đang Chơi...';
    document.getElementById('flappyStart').disabled = true;

    // Generate initial pipes
    for (let i = 0; i < 3; i++) {
        generatePipe(400 + i * 200);
    }

    gameState.gameLoop = setInterval(() => {
        updateFlappy();
        drawFlappy();
    }, 20);
}

function generatePipe(x) {
    const gap = 150;
    const minHeight = 50;
    const maxHeight = 400;
    const topHeight = Math.random() * (maxHeight - minHeight - gap) + minHeight;

    gameState.pipes.push({
        x: x,
        topHeight: topHeight,
        bottomY: topHeight + gap,
        passed: false
    });
}

function updateFlappy() {
    if (!gameState.gameRunning) return;

    // Update bird
    gameState.bird.velocity += 0.5; // gravity
    gameState.bird.y += gameState.bird.velocity;

    // Check ground/ceiling collision
    if (gameState.bird.y <= 0 || gameState.bird.y >= 580) {
        endFlappyGame();
        return;
    }

    // Update pipes
    gameState.pipes.forEach(pipe => {
        pipe.x -= 3;

        // Check collision
        if (pipe.x < 70 && pipe.x > 30) {
            if (gameState.bird.y < pipe.topHeight || gameState.bird.y > pipe.bottomY - 20) {
                endFlappyGame();
                return;
            }
        }

        // Score
        if (!pipe.passed && pipe.x < gameState.bird.x) {
            pipe.passed = true;
            gameState.score++;
            document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;
        }
    });

    // Remove old pipes and add new ones
    gameState.pipes = gameState.pipes.filter(pipe => pipe.x > -50);
    if (gameState.pipes.length < 3) {
        generatePipe(gameState.pipes[gameState.pipes.length - 1].x + 200);
    }
}

function drawFlappy() {
    const canvas = document.getElementById('flappyCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Clear with sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 600);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#98FB98');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 600);

    // Draw pipes
    ctx.fillStyle = '#228B22';
    gameState.pipes.forEach(pipe => {
        // Top pipe
        ctx.fillRect(pipe.x, 0, 50, pipe.topHeight);
        // Bottom pipe
        ctx.fillRect(pipe.x, pipe.bottomY, 50, 600 - pipe.bottomY);
    });

    // Draw bird
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(gameState.bird.x, gameState.bird.y, 15, 0, Math.PI * 2);
    ctx.fill();

    // Bird eye
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(gameState.bird.x + 5, gameState.bird.y - 5, 3, 0, Math.PI * 2);
    ctx.fill();
}

function flap() {
    if (gameState.gameRunning) {
        gameState.bird.velocity = -8;
    }
}

function handleFlappyKeyPress(e) {
    if (currentGame === 'flappy' && e.code === 'Space') {
        e.preventDefault();
        flap();
    }
}

function endFlappyGame() {
    gameState.gameRunning = false;
    clearInterval(gameState.gameLoop);
    document.getElementById('flappyStart').textContent = 'Chơi Lại';
    document.getElementById('flappyStart').disabled = false;
    showNotification(`Game Over! Điểm cuối: ${gameState.score} 🐦`);
}

// Breakout Game
function loadBreakoutGame() {
    const gameArea = document.getElementById('gameArea');
    gameState = {
        paddle: { x: 175, width: 75, height: 10 },
        ball: { x: 200, y: 300, dx: 3, dy: -3, radius: 8 },
        bricks: [],
        score: 0,
        gameRunning: false
    };

    // Generate bricks
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 8; col++) {
            gameState.bricks.push({
                x: col * 50 + 5,
                y: row * 20 + 30,
                width: 45,
                height: 15,
                destroyed: false,
                color: `hsl(${row * 60}, 70%, 50%)`
            });
        }
    }

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">🧱 Phá Gạch</h3>
                    <div class="mb-6">
                        <button id="breakoutStart" onclick="startBreakout()" class="bg-game-red hover:bg-red-600 px-6 py-3 rounded-full font-bold transition-colors">
                            Bắt Đầu
                        </button>
                        <div class="text-sm text-gray-400 mt-2">Di chuyển chuột để điều khiển thanh</div>
                    </div>
                    <div class="inline-block bg-black border-2 border-game-red rounded-lg">
                        <canvas id="breakoutCanvas" width="400" height="500" class="block"></canvas>
                    </div>
                </div>
            `;

    const canvas = document.getElementById('breakoutCanvas');
    canvas.addEventListener('mousemove', handleBreakoutMouseMove);
    drawBreakout();
}

function startBreakout() {
    if (gameState.gameRunning) return;

    gameState.gameRunning = true;
    document.getElementById('breakoutStart').textContent = 'Đang Chơi...';
    document.getElementById('breakoutStart').disabled = true;

    gameState.gameLoop = setInterval(() => {
        updateBreakout();
        drawBreakout();
    }, 16);
}

function updateBreakout() {
    if (!gameState.gameRunning) return;

    // Move ball
    gameState.ball.x += gameState.ball.dx;
    gameState.ball.y += gameState.ball.dy;

    // Ball collision with walls
    if (gameState.ball.x <= gameState.ball.radius || gameState.ball.x >= 400 - gameState.ball.radius) {
        gameState.ball.dx = -gameState.ball.dx;
    }
    if (gameState.ball.y <= gameState.ball.radius) {
        gameState.ball.dy = -gameState.ball.dy;
    }

    // Ball collision with paddle
    if (gameState.ball.y >= 450 - gameState.ball.radius &&
        gameState.ball.x >= gameState.paddle.x &&
        gameState.ball.x <= gameState.paddle.x + gameState.paddle.width) {
        gameState.ball.dy = -gameState.ball.dy;

        // Add some angle based on where ball hits paddle
        const hitPos = (gameState.ball.x - gameState.paddle.x) / gameState.paddle.width;
        gameState.ball.dx = (hitPos - 0.5) * 6;
    }

    // Ball falls below paddle
    if (gameState.ball.y > 500) {
        endBreakoutGame();
        return;
    }

    // Ball collision with bricks
    gameState.bricks.forEach(brick => {
        if (!brick.destroyed &&
            gameState.ball.x >= brick.x &&
            gameState.ball.x <= brick.x + brick.width &&
            gameState.ball.y >= brick.y &&
            gameState.ball.y <= brick.y + brick.height) {

            brick.destroyed = true;
            gameState.ball.dy = -gameState.ball.dy;
            gameState.score += 10;
            document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;
        }
    });

    // Check win condition
    if (gameState.bricks.every(brick => brick.destroyed)) {
        endBreakoutGame(true);
    }
}

function drawBreakout() {
    const canvas = document.getElementById('breakoutCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 400, 500);

    // Draw bricks
    gameState.bricks.forEach(brick => {
        if (!brick.destroyed) {
            ctx.fillStyle = brick.color;
            ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
        }
    });

    // Draw paddle
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(gameState.paddle.x, 450, gameState.paddle.width, gameState.paddle.height);

    // Draw ball
    ctx.fillStyle = '#FFFF00';
    ctx.beginPath();
    ctx.arc(gameState.ball.x, gameState.ball.y, gameState.ball.radius, 0, Math.PI * 2);
    ctx.fill();
}

function handleBreakoutMouseMove(e) {
    if (!gameState.gameRunning) return;

    const canvas = document.getElementById('breakoutCanvas');
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    gameState.paddle.x = Math.max(0, Math.min(400 - gameState.paddle.width, mouseX - gameState.paddle.width / 2));
}

function endBreakoutGame(won = false) {
    gameState.gameRunning = false;
    clearInterval(gameState.gameLoop);
    document.getElementById('breakoutStart').textContent = 'Chơi Lại';
    document.getElementById('breakoutStart').disabled = false;

    const message = won ? `Chúc mừng! Bạn đã thắng với ${gameState.score} điểm! 🎉` : `Game Over! Điểm cuối: ${gameState.score} 🧱`;
    showNotification(message);
}

// Typing Game
function loadTypingGame() {
    const gameArea = document.getElementById('gameArea');
    const words = ['game', 'chơi', 'vui', 'nhanh', 'điểm', 'cao', 'thắng', 'hay', 'tốt', 'giỏi', 'siêu', 'pro', 'việt', 'nam', 'sân', 'mini', 'online', 'web', 'code', 'dev'];

    gameState = {
        words: [],
        currentWord: '',
        score: 0,
        timeLeft: 60,
        gameRunning: false,
        wordsTyped: 0,
        correctWords: 0
    };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">⌨️ Thử Thách Đánh Máy</h3>
                    <div class="mb-6">
                        <div class="text-xl mb-4">Thời gian: <span id="typingTime" class="font-bold text-game-orange">60</span>s</div>
                        <button id="typingStart" onclick="startTyping()" class="bg-game-purple hover:bg-purple-600 px-6 py-3 rounded-full font-bold transition-colors">
                            Bắt Đầu
                        </button>
                    </div>
                    <div class="mb-6">
                        <div id="typingWords" class="min-h-32 p-4 bg-black rounded-lg border border-game-purple flex flex-wrap justify-center items-center">
                            <div class="text-gray-400">Nhấn Bắt Đầu để chơi!</div>
                        </div>
                    </div>
                    <div class="mb-4">
                        <input type="text" id="typingInput" class="w-full max-w-md px-4 py-2 bg-black border border-gray-600 rounded-lg text-white text-center text-xl focus:outline-none focus:ring-2 focus:ring-game-purple" placeholder="Gõ từ ở đây..." disabled>
                    </div>
                    <div class="grid grid-cols-3 gap-4 max-w-md mx-auto text-sm">
                        <div class="bg-game-blue bg-opacity-20 p-3 rounded-lg">
                            <div class="text-gray-300">Từ Đúng</div>
                            <div class="text-xl font-bold text-game-blue" id="correctCount">0</div>
                        </div>
                        <div class="bg-game-green bg-opacity-20 p-3 rounded-lg">
                            <div class="text-gray-300">Tốc Độ</div>
                            <div class="text-xl font-bold text-game-green" id="wpmCount">0</div>
                            <div class="text-xs text-gray-400">từ/phút</div>
                        </div>
                        <div class="bg-game-orange bg-opacity-20 p-3 rounded-lg">
                            <div class="text-gray-300">Độ Chính Xác</div>
                            <div class="text-xl font-bold text-game-orange" id="accuracyCount">100%</div>
                        </div>
                    </div>
                </div>
            `;

    document.getElementById('typingInput').addEventListener('input', handleTypingInput);
    document.getElementById('typingInput').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            checkTypedWord();
        }
    });
}

function startTyping() {
    if (gameState.gameRunning) return;

    gameState.gameRunning = true;
    gameState.timeLeft = 60;
    gameState.score = 0;
    gameState.wordsTyped = 0;
    gameState.correctWords = 0;

    document.getElementById('typingStart').textContent = 'Đang Chơi...';
    document.getElementById('typingStart').disabled = true;
    document.getElementById('typingInput').disabled = false;
    document.getElementById('typingInput').focus();

    generateTypingWords();

    gameState.gameLoop = setInterval(() => {
        gameState.timeLeft--;
        document.getElementById('typingTime').textContent = gameState.timeLeft;

        if (gameState.timeLeft <= 0) {
            endTypingGame();
        }
    }, 1000);
}

function generateTypingWords() {
    const words = ['game', 'chơi', 'vui', 'nhanh', 'điểm', 'cao', 'thắng', 'hay', 'tốt', 'giỏi', 'siêu', 'pro', 'việt', 'nam', 'sân', 'mini', 'online', 'web', 'code', 'dev', 'fast', 'quick', 'speed', 'type', 'word', 'text', 'key', 'board', 'skill', 'test'];

    gameState.words = [];
    for (let i = 0; i < 10; i++) {
        gameState.words.push(words[Math.floor(Math.random() * words.length)]);
    }

    gameState.currentWord = gameState.words[0];
    renderTypingWords();
}

function renderTypingWords() {
    const container = document.getElementById('typingWords');
    container.innerHTML = gameState.words.map((word, index) => `
                <span class="typing-word ${index === 0 ? 'bg-game-purple bg-opacity-50 border-game-purple' : ''}" id="word-${index}">
                    ${word}
                </span>
            `).join('');
}

function handleTypingInput(e) {
    if (!gameState.gameRunning) return;

    const input = e.target.value.toLowerCase().trim();
    const currentWordElement = document.getElementById('word-0');

    if (input === gameState.currentWord) {
        currentWordElement.classList.add('correct');
        currentWordElement.classList.remove('incorrect');
    } else if (gameState.currentWord.startsWith(input)) {
        currentWordElement.classList.remove('incorrect');
    } else {
        currentWordElement.classList.add('incorrect');
    }
}

function checkTypedWord() {
    const input = document.getElementById('typingInput').value.toLowerCase().trim();

    if (input === gameState.currentWord) {
        gameState.correctWords++;
        gameState.score += 10;
        document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;
    }

    gameState.wordsTyped++;

    // Move to next word
    gameState.words.shift();
    if (gameState.words.length === 0) {
        generateTypingWords();
    } else {
        gameState.currentWord = gameState.words[0];
        renderTypingWords();
    }

    // Update stats
    const wpm = Math.round((gameState.correctWords / (60 - gameState.timeLeft)) * 60) || 0;
    const accuracy = gameState.wordsTyped > 0 ? Math.round((gameState.correctWords / gameState.wordsTyped) * 100) : 100;

    document.getElementById('correctCount').textContent = gameState.correctWords;
    document.getElementById('wpmCount').textContent = wpm;
    document.getElementById('accuracyCount').textContent = accuracy + '%';

    // Clear input
    document.getElementById('typingInput').value = '';
}

function endTypingGame() {
    gameState.gameRunning = false;
    clearInterval(gameState.gameLoop);

    document.getElementById('typingStart').textContent = 'Chơi Lại';
    document.getElementById('typingStart').disabled = false;
    document.getElementById('typingInput').disabled = true;

    const wpm = Math.round((gameState.correctWords / 60) * 60);
    const accuracy = gameState.wordsTyped > 0 ? Math.round((gameState.correctWords / gameState.wordsTyped) * 100) : 100;

    showNotification(`Hoàn thành! ${gameState.correctWords} từ đúng, ${wpm} từ/phút, ${accuracy}% chính xác! ⌨️`);
}

// Continue with existing game functions (RPS, Whack-a-Mole, 2048, Memory)...
function loadRockPaperScissors() {
    const gameArea = document.getElementById('gameArea');
    gameState = { score: 0, wins: 0, losses: 0, ties: 0 };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-8">Kéo Búa Bao</h3>
                    <div class="mb-8">
                        <div class="text-lg mb-4">Chọn vũ khí của bạn:</div>
                        <div class="flex justify-center space-x-8">
                            <div class="rps-choice bg-game-blue" onclick="playRPS('rock')">🪨</div>
                            <div class="rps-choice bg-game-green" onclick="playRPS('paper')">📄</div>
                            <div class="rps-choice bg-game-red" onclick="playRPS('scissors')">✂️</div>
                        </div>
                        <div class="flex justify-center space-x-8 mt-2 text-sm text-gray-400">
                            <div>Búa</div>
                            <div>Bao</div>
                            <div>Kéo</div>
                        </div>
                    </div>
                    <div id="rpsResult" class="text-xl mb-6 h-16"></div>
                    <div class="grid grid-cols-3 gap-4 max-w-md mx-auto">
                        <div class="bg-green-600 p-3 rounded-lg">
                            <div class="text-sm text-gray-300">Thắng</div>
                            <div class="text-2xl font-bold" id="rpsWins">0</div>
                        </div>
                        <div class="bg-red-600 p-3 rounded-lg">
                            <div class="text-sm text-gray-300">Thua</div>
                            <div class="text-2xl font-bold" id="rpsLosses">0</div>
                        </div>
                        <div class="bg-yellow-600 p-3 rounded-lg">
                            <div class="text-sm text-gray-300">Hòa</div>
                            <div class="text-2xl font-bold" id="rpsTies">0</div>
                        </div>
                    </div>
                </div>
            `;
}

function playRPS(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };
    const names = { rock: 'Búa', paper: 'Bao', scissors: 'Kéo' };

    let result = '';
    if (playerChoice === computerChoice) {
        result = 'tie';
        gameState.ties++;
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = 'win';
        gameState.wins++;
        gameState.score += 10;
    } else {
        result = 'lose';
        gameState.losses++;
    }

    const resultText = result === 'win' ? 'Bạn Thắng! 🎉' :
        result === 'lose' ? 'Bạn Thua! 😢' :
            'Hòa! 🤝';

    document.getElementById('rpsResult').innerHTML = `
                <div>Bạn: ${emojis[playerChoice]} (${names[playerChoice]}) vs Máy: ${emojis[computerChoice]} (${names[computerChoice]})</div>
                <div class="font-bold ${result === 'win' ? 'text-green-400' : result === 'lose' ? 'text-red-400' : 'text-yellow-400'}">${resultText}</div>
            `;

    document.getElementById('rpsWins').textContent = gameState.wins;
    document.getElementById('rpsLosses').textContent = gameState.losses;
    document.getElementById('rpsTies').textContent = gameState.ties;
    document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;
}

function loadWhackAMole() {
    const gameArea = document.getElementById('gameArea');
    gameState = { score: 0, timeLeft: 30, gameActive: false };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-4">Đập Chuột</h3>
                    <div class="mb-6">
                        <div class="text-xl mb-2">Thời gian: <span id="whackTime" class="font-bold text-game-orange">30</span>s</div>
                        <button id="whackStart" onclick="startWhackAMole()" class="bg-game-green hover:bg-green-600 px-6 py-3 rounded-full font-bold transition-colors">
                            Bắt Đầu
                        </button>
                    </div>
                    <div class="grid grid-cols-3 gap-4 max-w-md mx-auto mb-6" id="whackGrid">
                        ${Array(9).fill(0).map((_, i) => `
                            <div class="mole-hole" onclick="whackMole(${i})">
                                <div class="mole" id="mole-${i}"></div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="text-lg">Điểm Cao Nhất: <span class="text-game-purple font-bold">0</span></div>
                </div>
            `;
}

function startWhackAMole() {
    gameState.gameActive = true;
    gameState.score = 0;
    gameState.timeLeft = 30;

    document.getElementById('whackStart').style.display = 'none';

    const timer = setInterval(() => {
        gameState.timeLeft--;
        document.getElementById('whackTime').textContent = gameState.timeLeft;

        if (gameState.timeLeft <= 0) {
            clearInterval(timer);
            clearInterval(gameState.moleInterval);
            gameState.gameActive = false;
            document.getElementById('whackStart').style.display = 'inline-block';
            document.getElementById('whackStart').textContent = 'Chơi Lại';
            showNotification(`Hết giờ! Điểm cuối: ${gameState.score}`);
        }
    }, 1000);

    gameState.moleInterval = setInterval(() => {
        if (gameState.gameActive) {
            showRandomMole();
        }
    }, 800);
}

function showRandomMole() {
    // Hide all moles
    for (let i = 0; i < 9; i++) {
        document.getElementById(`mole-${i}`).classList.remove('show');
    }

    // Show random mole
    const randomHole = Math.floor(Math.random() * 9);
    const mole = document.getElementById(`mole-${randomHole}`);
    mole.classList.add('show');

    setTimeout(() => {
        mole.classList.remove('show');
    }, 600);
}

function whackMole(holeIndex) {
    if (!gameState.gameActive) return;

    const mole = document.getElementById(`mole-${holeIndex}`);
    if (mole.classList.contains('show')) {
        mole.classList.remove('show');
        gameState.score += 10;
        document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;

        // Add hit effect
        mole.parentElement.classList.add('animate-shake');
        setTimeout(() => {
            mole.parentElement.classList.remove('animate-shake');
        }, 500);
    }
}

function load2048() {
    const gameArea = document.getElementById('gameArea');
    gameState = {
        board: Array(4).fill().map(() => Array(4).fill(0)),
        score: 0,
        gameOver: false
    };

    // Initialize with two random tiles
    addRandomTile();
    addRandomTile();

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">2048</h3>
                    <div class="mb-6">
                        <div class="text-lg mb-4">Dùng phím mũi tên để di chuyển</div>
                        <button onclick="restart2048()" class="bg-game-orange hover:bg-yellow-600 px-4 py-2 rounded-full transition-colors">
                            Game Mới
                        </button>
                    </div>
                    <div class="inline-block bg-gray-700 p-4 rounded-2xl">
                        <div class="grid grid-cols-4 gap-2" id="game2048Board">
                            ${render2048Board()}
                        </div>
                    </div>
                    <div class="mt-4 text-sm text-gray-400">
                        Ghép các ô có cùng số để đạt 2048!
                    </div>
                </div>
            `;

    // Add keyboard event listener
    document.addEventListener('keydown', handle2048KeyPress);
}

function addRandomTile() {
    const emptyCells = [];
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (gameState.board[i][j] === 0) {
                emptyCells.push({ row: i, col: j });
            }
        }
    }

    if (emptyCells.length > 0) {
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        gameState.board[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
    }
}

function render2048Board() {
    let html = '';
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const value = gameState.board[i][j];
            const bgColor = get2048TileColor(value);
            html += `
                        <div class="game-2048-cell ${bgColor}">
                            ${value || ''}
                        </div>
                    `;
        }
    }
    return html;
}

function get2048TileColor(value) {
    const colors = {
        0: 'bg-gray-600',
        2: 'bg-gray-500 text-gray-900',
        4: 'bg-gray-400 text-gray-900',
        8: 'bg-orange-400 text-white',
        16: 'bg-orange-500 text-white',
        32: 'bg-red-400 text-white',
        64: 'bg-red-500 text-white',
        128: 'bg-yellow-400 text-gray-900',
        256: 'bg-yellow-500 text-gray-900',
        512: 'bg-yellow-600 text-white',
        1024: 'bg-green-400 text-white',
        2048: 'bg-green-500 text-white'
    };
    return colors[value] || 'bg-purple-500 text-white';
}

function handle2048KeyPress(e) {
    if (!currentGame === '2048' || gameState.gameOver) return;

    let moved = false;
    const oldBoard = gameState.board.map(row => [...row]);

    switch (e.key) {
        case 'ArrowUp':
            e.preventDefault();
            moved = move2048Up();
            break;
        case 'ArrowDown':
            e.preventDefault();
            moved = move2048Down();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            moved = move2048Left();
            break;
        case 'ArrowRight':
            e.preventDefault();
            moved = move2048Right();
            break;
    }

    if (moved) {
        addRandomTile();
        document.getElementById('game2048Board').innerHTML = render2048Board();
        document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;

        if (check2048Win()) {
            showNotification('Chúc mừng! Bạn đã đạt 2048! 🎉');
        }
    }
}

function move2048Left() {
    let moved = false;
    for (let i = 0; i < 4; i++) {
        const row = gameState.board[i].filter(val => val !== 0);
        for (let j = 0; j < row.length - 1; j++) {
            if (row[j] === row[j + 1]) {
                row[j] *= 2;
                gameState.score += row[j];
                row.splice(j + 1, 1);
            }
        }
        while (row.length < 4) {
            row.push(0);
        }

        for (let j = 0; j < 4; j++) {
            if (gameState.board[i][j] !== row[j]) {
                moved = true;
            }
            gameState.board[i][j] = row[j];
        }
    }
    return moved;
}

function move2048Right() {
    let moved = false;
    for (let i = 0; i < 4; i++) {
        const row = gameState.board[i].filter(val => val !== 0);
        for (let j = row.length - 1; j > 0; j--) {
            if (row[j] === row[j - 1]) {
                row[j] *= 2;
                gameState.score += row[j];
                row.splice(j - 1, 1);
                j--;
            }
        }
        while (row.length < 4) {
            row.unshift(0);
        }

        for (let j = 0; j < 4; j++) {
            if (gameState.board[i][j] !== row[j]) {
                moved = true;
            }
            gameState.board[i][j] = row[j];
        }
    }
    return moved;
}

function move2048Up() {
    let moved = false;
    for (let j = 0; j < 4; j++) {
        const column = [];
        for (let i = 0; i < 4; i++) {
            if (gameState.board[i][j] !== 0) {
                column.push(gameState.board[i][j]);
            }
        }

        for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
                column[i] *= 2;
                gameState.score += column[i];
                column.splice(i + 1, 1);
            }
        }

        while (column.length < 4) {
            column.push(0);
        }

        for (let i = 0; i < 4; i++) {
            if (gameState.board[i][j] !== column[i]) {
                moved = true;
            }
            gameState.board[i][j] = column[i];
        }
    }
    return moved;
}

function move2048Down() {
    let moved = false;
    for (let j = 0; j < 4; j++) {
        const column = [];
        for (let i = 0; i < 4; i++) {
            if (gameState.board[i][j] !== 0) {
                column.push(gameState.board[i][j]);
            }
        }

        for (let i = column.length - 1; i > 0; i--) {
            if (column[i] === column[i - 1]) {
                column[i] *= 2;
                gameState.score += column[i];
                column.splice(i - 1, 1);
                i--;
            }
        }

        while (column.length < 4) {
            column.unshift(0);
        }

        for (let i = 0; i < 4; i++) {
            if (gameState.board[i][j] !== column[i]) {
                moved = true;
            }
            gameState.board[i][j] = column[i];
        }
    }
    return moved;
}

function check2048Win() {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (gameState.board[i][j] === 2048) {
                return true;
            }
        }
    }
    return false;
}

function restart2048() {
    gameState = {
        board: Array(4).fill().map(() => Array(4).fill(0)),
        score: 0,
        gameOver: false
    };
    addRandomTile();
    addRandomTile();
    document.getElementById('game2048Board').innerHTML = render2048Board();
    document.getElementById('gameScore').textContent = 'Điểm: 0';
}

function loadMemoryGame() {
    const gameArea = document.getElementById('gameArea');
    const symbols = ['🎮', '🎯', '🎲', '🎪', '🎨', '🎭', '🎵', '🎊'];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);

    gameState = {
        cards: cards,
        flipped: [],
        matched: [],
        score: 0,
        moves: 0
    };

    gameArea.innerHTML = `
                <div class="text-center">
                    <h3 class="text-3xl font-bold mb-6">Game Trí Nhớ</h3>
                    <div class="mb-6">
                        <div class="text-lg">Số Nước: <span id="memoryMoves" class="font-bold text-game-blue">0</span></div>
                        <button onclick="restartMemory()" class="bg-game-pink hover:bg-pink-600 px-4 py-2 rounded-full transition-colors mt-2">
                            Game Mới
                        </button>
                    </div>
                    <div class="grid grid-cols-4 gap-3 max-w-md mx-auto" id="memoryGrid">
                        ${cards.map((symbol, index) => `
                            <div class="w-16 h-16 bg-game-purple rounded-lg flex items-center justify-center text-2xl cursor-pointer transition-all hover:bg-purple-600" 
                                 onclick="flipCard(${index})" id="card-${index}">
                                ?
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
}

function flipCard(index) {
    if (gameState.flipped.length >= 2 || gameState.flipped.includes(index) || gameState.matched.includes(index)) {
        return;
    }

    gameState.flipped.push(index);
    document.getElementById(`card-${index}`).textContent = gameState.cards[index];
    document.getElementById(`card-${index}`).classList.add('bg-game-green');

    if (gameState.flipped.length === 2) {
        gameState.moves++;
        document.getElementById('memoryMoves').textContent = gameState.moves;

        setTimeout(() => {
            checkMemoryMatch();
        }, 1000);
    }
}

function checkMemoryMatch() {
    const [first, second] = gameState.flipped;

    if (gameState.cards[first] === gameState.cards[second]) {
        gameState.matched.push(first, second);
        gameState.score += 10;
        document.getElementById('gameScore').textContent = `Điểm: ${gameState.score}`;

        if (gameState.matched.length === gameState.cards.length) {
            setTimeout(() => {
                showNotification(`Chúc mừng! Bạn thắng trong ${gameState.moves} nước! 🎉`);
            }, 500);
        }
    } else {
        document.getElementById(`card-${first}`).textContent = '?';
        document.getElementById(`card-${first}`).classList.remove('bg-game-green');
        document.getElementById(`card-${second}`).textContent = '?';
        document.getElementById(`card-${second}`).classList.remove('bg-game-green');
    }

    gameState.flipped = [];
}

function restartMemory() {
    loadMemoryGame();
}

function renderLeaderboard() {
    const topPlayersContainer = document.getElementById('topPlayers');
    const gameRecordsContainer = document.getElementById('gameRecords');

    topPlayersContainer.innerHTML = leaderboard.map((player, index) => `
                <div class="leaderboard-entry p-4 rounded-lg">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="text-2xl">${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}</div>
                            <div>
                                <div class="font-bold text-white">${player.name}</div>
                                <div class="text-sm text-gray-400">${player.game}</div>
                            </div>
                        </div>
                        <div class="text-right">
                            <div class="text-xl font-bold text-game-purple">${player.score.toLocaleString()}</div>
                            <div class="text-xs text-gray-400">điểm</div>
                        </div>
                    </div>
                </div>
            `).join('');

    const gameRecords = [
        { game: 'Rắn Săn Mồi', record: '245,000', holder: 'RanSanMoi2024' },
        { game: 'Xếp Hình', record: '189,500', holder: 'XepHinhPro' },
        { game: 'Chim Bay', record: '156,300', holder: 'ChimBayXa' },
        { game: '2048', record: '145,000', holder: 'GameThuVN2024' },
        { game: 'Đập Chuột', record: '128,500', holder: 'PhanXaVang' },
        { game: 'Phá Gạch', record: '98,700', holder: 'PhaGachSieu' }
    ];

    gameRecordsContainer.innerHTML = gameRecords.map(record => `
                <div class="leaderboard-entry p-4 rounded-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <div class="font-bold text-white">${record.game}</div>
                            <div class="text-sm text-gray-400">bởi ${record.holder}</div>
                        </div>
                        <div class="text-xl font-bold text-game-pink">${record.record}</div>
                    </div>
                </div>
            `).join('');
}

function renderForumPosts() {
    const container = document.getElementById('forumPosts');
    const filteredPosts = currentForumFilter === 'all' ? forumPosts : forumPosts.filter(post => post.category === currentForumFilter);

    container.innerHTML = filteredPosts.map(post => `
                <div class="forum-post rounded-xl p-6">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex-1">
                            <h3 class="text-xl font-bold text-white mb-2">${post.title}</h3>
                            <p class="text-gray-300 mb-3">${post.content}</p>
                            <div class="flex items-center space-x-4 text-sm text-gray-400">
                                <span>bởi <span class="text-game-purple font-semibold">${post.author}</span></span>
                                <span>${post.time}</span>
                                <span>💬 ${post.replies} trả lời</span>
                                <span>❤️ ${post.likes} thích</span>
                            </div>
                        </div>
                        <div class="text-2xl">${getCategoryEmoji(post.category)}</div>
                    </div>
                </div>
            `).join('');

}

function getCategoryEmoji(category) {
    const emojis = {
        'scores': '🏆',
        'strategies': '🧠',
        'suggestions': '💡',
        'general': '💬'
    };
    return emojis[category] || '💬';
}

function filterForum(category) {
    currentForumFilter = category;

    document.querySelectorAll('.forum-filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-game-purple', 'text-white');
        btn.classList.add('bg-gray-700', 'text-gray-300');
    });

    event.target.classList.add('active', 'bg-game-purple', 'text-white');
    event.target.classList.remove('bg-gray-700', 'text-gray-300');

   // renderForumPosts();
}

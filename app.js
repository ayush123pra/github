// ==========================================
// DOM SELECTORS
// ==========================================
const modeToggle = document.getElementById('mode-toggle');
const singleView = document.getElementById('single-mode-view');
const battleView = document.getElementById('battle-mode-view');

const singleForm = document.getElementById('single-form');
const singleInput = document.getElementById('single-input');
const singleSpinner = document.getElementById('single-spinner');
const singleError = document.getElementById('single-error');
const singleProfileContainer = document.getElementById('single-profile-container');

const battleForm = document.getElementById('battle-form');
const battleInput1 = document.getElementById('battle-input-1');
const battleInput2 = document.getElementById('battle-input-2');
const battleSpinner = document.getElementById('battle-spinner');
const battleError = document.getElementById('battle-error');
const battleResultsContainer = document.getElementById('battle-results-container');

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
const formatDate = (isoString) => {
    const date = new Date(isoString);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
};

const calculateTotalStars = (reposArray) => {
    return reposArray.reduce((acc, repo) => acc + repo.stargazers_count, 0);
};

// ==========================================
// NETWORK REQUESTS
// ==========================================
async function fetchGithubData(username) {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) {
        if (userRes.status === 404) throw new Error(`User "${username}" not found.`);
        throw new Error("Network error occurred.");
    }
    const userData = await userRes.json();

    const reposRes = await fetch(`${userData.repos_url}?sort=updated&per_page=5`);
    const reposData = await reposRes.json();

    return { user: userData, repos: reposData };
}

// ==========================================
// UI RENDERING LOGIC
// ==========================================
const generateCardHTML = (data, isBattle = false, battleStatus = '') => {
    const { user, repos } = data;
    const totalStars = isBattle ? calculateTotalStars(repos) : null;
    
    const reposHTML = repos.map(repo => `
        <li>
            <a href="${repo.html_url}" target="_blank">${repo.name}</a>
            <span>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</span>
        </li>
    `).join('');

    return `
        <div class="card ${battleStatus}">
            <div class="profile-header">
                <img src="${user.avatar_url}" alt="${user.login}" class="avatar">
                <div class="info">
                    <h2>${user.name || user.login}</h2>
                    <p>Joined: ${formatDate(user.created_at)}</p>
                    ${user.blog ? `<a href="${user.blog.startsWith('http') ? user.blog : 'https://'+user.blog}" target="_blank">Portfolio</a>` : ''}
                </div>
            </div>
            <p class="bio">${user.bio || 'No bio available.'}</p>
            <h3>Latest Repositories</h3>
            <ul class="repos-list">
                ${reposHTML || '<li>No repositories found.</li>'}
            </ul>
            ${isBattle ? `<div class="battle-stats">Total Stars: ${totalStars}</div>` : ''}
        </div>
    `;
};

// ==========================================
// EVENT HANDLERS
// ==========================================
modeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        singleView.classList.remove('active');
        singleView.classList.add('hidden');
        battleView.classList.remove('hidden');
        battleView.classList.add('active');
    } else {
        battleView.classList.remove('active');
        battleView.classList.add('hidden');
        singleView.classList.remove('hidden');
        singleView.classList.add('active');
    }
});

singleForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = singleInput.value.trim();
    if (!username) return;

    singleError.classList.add('hidden');
    singleProfileContainer.classList.add('hidden');
    singleSpinner.classList.remove('hidden');

    try {
        const data = await fetchGithubData(username);
        singleProfileContainer.innerHTML = generateCardHTML(data);
        singleProfileContainer.classList.remove('hidden');
    } catch (err) {
        singleError.textContent = err.message;
        singleError.classList.remove('hidden');
    } finally {
        singleSpinner.classList.add('hidden');
    }
});

battleForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const user1 = battleInput1.value.trim();
    const user2 = battleInput2.value.trim();
    if (!user1 || !user2) return;

    battleError.classList.add('hidden');
    battleResultsContainer.classList.add('hidden');
    battleSpinner.classList.remove('hidden');

    try {
        const [data1, data2] = await Promise.all([
            fetchGithubData(user1),
            fetchGithubData(user2)
        ]);

        const stars1 = calculateTotalStars(data1.repos);
        const stars2 = calculateTotalStars(data2.repos);

        let status1 = '';
        let status2 = '';

        if (stars1 > stars2) {
            status1 = 'winner';
            status2 = 'loser';
        } else if (stars2 > stars1) {
            status1 = 'loser';
            status2 = 'winner';
        }

        battleResultsContainer.innerHTML = 
            generateCardHTML(data1, true, status1) + 
            generateCardHTML(data2, true, status2);
            
        battleResultsContainer.classList.remove('hidden');
    } catch (err) {
        battleError.textContent = err.message;
        battleError.classList.remove('hidden');
    } finally {
        battleSpinner.classList.add('hidden');
    }
});
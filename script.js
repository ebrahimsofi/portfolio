document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    let resumeData = null;
    const contentArea = document.getElementById('content-area');
    const navLinks = document.querySelectorAll('.nav-link');

    // Fetch Data
    fetch('data/resume.json')
        .then(response => response.json())
        .then(data => {
            resumeData = data;
            // Load default section
            renderSection('home');
        })
        .catch(error => console.error('Error loading resume data:', error));

    // Navigation Handling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');

            // Update Active State
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Render Section
            renderSection(section);
        });
    });

    function renderSection(section) {
        if (!resumeData) return;

        let html = '';
        let color = '#535353'; // Default color
        let title = '';
        let description = '';
        let icon = 'briefcase';

        switch (section) {
            case 'home':
                title = 'Ebrahim Sofi';
                description = 'Software Engineer';
                color = '#1DB954'; // Spotify Green
                icon = 'user';
                html = renderHero(title, description, color, icon, true) + renderAbout();
                break;
            case 'search':
                // Search doesn't use the standard hero
                html = renderSearch();
                break;
            case 'connect':
                title = "Let's Connect";
                description = 'Get in Touch';
                color = '#0D72EA'; // LinkedIn Blue-ish
                icon = 'link';
                html = renderHero(title, description, color, icon) + renderConnect();
                break;
            case 'experience':
                title = 'Experience';
                description = 'Professional History';
                color = '#1e3264'; // Blue-ish
                icon = 'briefcase';
                html = renderHero(title, description, color, icon) + renderList(resumeData.experience, 'experience');
                break;
            case 'education':
                title = 'Education';
                description = 'Academic Background';
                color = '#b91d1d'; // Red-ish
                icon = 'graduation-cap';
                html = renderHero(title, description, color, icon) + renderList(resumeData.education, 'education');
                break;
            case 'projects':
                title = 'Projects';
                description = 'Key Technical Projects';
                color = '#602a9e'; // Purple-ish
                icon = 'code';
                html = renderHero(title, description, color, icon) + renderList(resumeData.projects, 'projects');
                break;
            case 'skills':
                title = 'Skills & Tools';
                description = 'Technical Proficiency';
                color = '#af580e'; // Orange-ish
                icon = 'library';
                html = renderHero(title, description, color, icon) + renderSkills(resumeData.skills);
                break;
            default:
                html = '<div style="padding: 32px;"><h1>Page Not Found</h1></div>';
        }

        contentArea.innerHTML = html;
        lucide.createIcons(); // Re-initialize icons for new content

        // Attach Search Listener if in search section
        if (section === 'search') {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
                searchInput.focus();
            }
        }
    }

    function renderAbout() {
        return `
            <div class="about-section">
                <div class="about-quote">
                    "From Kashmir to Minnesota, building technology that bridges gaps."
                </div>
                <div class="about-bio">
                    <p>
                        I'm Ebrahim, a computer science student at the University of Minnesota with a passion for building scalable systems that solve real-world problems. Originally from Kashmir, I've seen firsthand how technology can bridge gaps—and I'm committed to building systems that work for everyone, not just those with perfect infrastructure.
                    </p>
                    <p>
                        Currently, I'm a Teaching Assistant for Introduction to AI, where I help students master everything from search algorithms to formal logic. I also founded Shaping Borders, an initiative establishing rotational book banks in remote Kashmir villages, and I'm working on scaling it with technology access points.
                    </p>
                </div>
                
                <div class="skill-card" style="margin-top: 24px;">
                    <h3>Contact</h3>
                    <div class="item-details">
                        <ul>
                            <li>Email: ${resumeData.profile.email}</li>
                            <li>Phone: ${resumeData.profile.phone}</li>
                            <li>LinkedIn: <a href="https://${resumeData.profile.linkedin}" target="_blank" style="color: white; text-decoration: underline;">${resumeData.profile.linkedin}</a></li>
                            <li>Location: ${resumeData.profile.location}</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    function renderConnect() {
        return `
            <div class="connect-grid">
                <a href="https://${resumeData.profile.linkedin}" target="_blank" class="connect-card">
                    <i data-lucide="linkedin" class="connect-icon"></i>
                    <div class="connect-title">LinkedIn</div>
                    <div class="connect-value">Connect with me</div>
                </a>
                <a href="mailto:${resumeData.profile.email}" class="connect-card">
                    <i data-lucide="mail" class="connect-icon"></i>
                    <div class="connect-title">Email</div>
                    <div class="connect-value">${resumeData.profile.email}</div>
                </a>
                <a href="tel:${resumeData.profile.phone}" class="connect-card">
                    <i data-lucide="phone" class="connect-icon"></i>
                    <div class="connect-title">Phone</div>
                    <div class="connect-value">${resumeData.profile.phone}</div>
                </a>
                <a href="https://github.com/ebrahimsofi" target="_blank" class="connect-card">
                    <i data-lucide="github" class="connect-icon"></i>
                    <div class="connect-title">GitHub</div>
                    <div class="connect-value">Check out my code</div>
                </a>
            </div>
        `;
    }

    function renderSearch() {
        return `
            <div class="search-container">
                <input type="text" id="search-input" class="search-input" placeholder="What do you want to find?">
            </div>
            <div id="search-results">
                <div style="padding: 0 32px; color: #b3b3b3; margin-top: 40px; text-align: center;">
                    <h3>Browse All</h3>
                    <p>Search for skills, companies, or projects.</p>
                </div>
            </div>
        `;
    }

    function handleSearch(query) {
        const resultsContainer = document.getElementById('search-results');
        if (!query) {
            resultsContainer.innerHTML = `
                <div style="padding: 0 32px; color: #b3b3b3; margin-top: 40px; text-align: center;">
                    <h3>Browse All</h3>
                    <p>Search for skills, companies, or projects.</p>
                </div>`;
            return;
        }

        const lowerQuery = query.toLowerCase();
        let resultsHtml = '';

        // Search Experience
        const expResults = resumeData.experience.filter(item =>
            item.role.toLowerCase().includes(lowerQuery) ||
            item.company.toLowerCase().includes(lowerQuery) ||
            (item.tech && item.tech.some(t => t.toLowerCase().includes(lowerQuery)))
        );
        if (expResults.length > 0) {
            resultsHtml += '<div class="search-results-header">Experience</div>';
            resultsHtml += renderList(expResults, 'experience');
        }

        // Search Projects
        const projResults = resumeData.projects.filter(item =>
            item.name.toLowerCase().includes(lowerQuery) ||
            (item.tech && item.tech.some(t => t.toLowerCase().includes(lowerQuery)))
        );
        if (projResults.length > 0) {
            resultsHtml += '<div class="search-results-header">Projects</div>';
            resultsHtml += renderList(projResults, 'projects');
        }

        // Search Skills
        let skillResults = [];
        for (const [category, skills] of Object.entries(resumeData.skills)) {
            const matching = skills.filter(s => s.toLowerCase().includes(lowerQuery));
            if (matching.length > 0) {
                skillResults.push({ category, matching });
            }
        }

        if (skillResults.length > 0) {
            resultsHtml += '<div class="search-results-header">Skills</div>';
            resultsHtml += '<div class="skills-grid">';

            skillResults.forEach(item => {
                const title = item.category.charAt(0).toUpperCase() + item.category.slice(1);
                resultsHtml += `
                    <div class="skill-card">
                        <h3>${title}</h3>
                        <div class="skill-tags">
                            ${item.matching.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                    </div>`;
            });

            resultsHtml += '</div>';
        }

        if (resultsHtml === '') {
            resultsHtml = '<div style="padding: 32px; color: #b3b3b3;">No results found for "' + query + '"</div>';
        }

        resultsContainer.innerHTML = resultsHtml;
        lucide.createIcons();
    }

    function renderHero(title, description, color, iconName, isProfile = false) {
        document.documentElement.style.setProperty('--section-color', color);

        let iconHtml = '';
        if (isProfile) {
            // Placeholder for profile picture since we can't fetch the real one
            // Using a generic user avatar or initials
            iconHtml = `
                <div class="profile-pic-container">
                    <img src="https://ui-avatars.com/api/?name=Ebrahim+Sofi&background=1DB954&color=fff&size=232&font-size=0.4" alt="Ebrahim Sofi" class="profile-pic">
                </div>
            `;
        } else {
            iconHtml = `
                <div class="hero-icon">
                    <i data-lucide="${iconName}" width="80" height="80"></i>
                </div>
            `;
        }

        return `
            <div class="hero">
                ${iconHtml}
                <div class="hero-content">
                    <span>Public Playlist</span>
                    <h1>${title}</h1>
                    <div class="hero-meta">
                        <div class="avatar">E</div>
                        <span>Ebrahim Sofi</span>
                        <span>•</span>
                        <span>2024</span>
                        <span>•</span>
                        <span>${description}</span>
                    </div>
                </div>
            </div>
            <div class="content-list">
                <div class="controls">
                    <button class="play-btn-lg">
                        <i data-lucide="play" fill="black"></i>
                    </button>
                    <button class="like-btn" style="font-size: 32px;"><i data-lucide="heart"></i></button>
                    <button class="like-btn" style="font-size: 24px;"><i data-lucide="more-horizontal"></i></button>
                </div>
        `;
    }

    function renderList(items, type) {
        let listHtml = `
            <div class="list-header">
                <span>#</span>
                <span>Title</span>
                <span>Details</span>
                <div style="text-align: right;"><i data-lucide="clock"></i></div>
            </div>
            <div class="items-container">
        `;

        items.forEach((item, index) => {
            let title = type === 'experience' ? item.role : type === 'education' ? item.school : item.name;
            let subtitle = type === 'experience' ? item.company : type === 'education' ? item.degree : (item.tech ? item.tech.join(', ') : '');
            let date = item.date;

            let detailsHtml = '';
            if (item.points) {
                detailsHtml = '<ul>' + item.points.map(p => `<li>${p}</li>`).join('') + '</ul>';
            } else if (item.gpa) {
                detailsHtml = `<p>GPA: ${item.gpa}</p>`;
            }

            let tagsHtml = '';
            if (item.tech && type === 'experience') {
                tagsHtml = `<div class="tags">${item.tech.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;
            }

            listHtml += `
                <div class="list-item">
                    <div class="item-index">${index + 1}</div>
                    <div class="item-main">
                        <div class="item-title">${title}</div>
                        <div class="item-subtitle">${subtitle}</div>
                        ${tagsHtml}
                    </div>
                    <div class="item-details">
                        ${detailsHtml}
                    </div>
                    <div class="item-date" style="text-align: right;">${date}</div>
                </div>
            `;
        });

        listHtml += '</div></div>'; // Close items-container and content-list
        return listHtml;
    }

    function renderSkills(skills) {
        return `
            <div class="skills-grid">
                <div class="skill-card">
                    <h3>Languages</h3>
                    <div class="skill-tags">
                        ${skills.languages.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                <div class="skill-card">
                    <h3>Tools & Frameworks</h3>
                    <div class="skill-tags">
                        ${skills.tools.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
            </div>
            </div> <!-- Close content-list -->
        `;
    }
});

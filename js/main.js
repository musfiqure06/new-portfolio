/* CSS Reset & Base Styles */ *
{
    margin: 0;
    padding: 0;
    box - sizing: border - box;
}

: root {
    /* Color Palette */
    --primary: #0a0a0a;

    --secondary: # 111111;
    --tertiary: #1a1a1a;

    --accent: # 00 d9ff;
    --accent - dark: #0099cc;

    --text: # ffffff;
    --text - secondary: #b0b0b0;
    --text - muted: #888888;

    

    /* Spacing */

    --section-padding: 5rem 2rem;

    --container-width: 1200px;

    

    /* Typography */

    --font-primary: 'Inter', sans-serif;

    --font-mono: 'JetBrains Mono', monospace;

    

    /* Effects */

    --shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

    --shadow-accent: 0 10px 30px rgba(0, 217, 255, 0.2);

    --glass-bg: rgba(255, 255, 255, 0.05);

    --border-radius: 12px;

    --transition: all 0.3s ease;

}



html {

    scroll-behavior: smooth;

    font-size: 16px;

}



body {

    font-family: var(--font-primary);

    background-color: var(--primary);

    color: var(--text);

    line-height: 1.6;

    overflow-x: hidden;

}



.container {

    max-width: var(--container-width);

    margin: 0 auto;

    padding: 0 1.5rem;

}



/* Typography */

h1, h2, h3, h4 {

    font-weight: 700;

    line-height: 1.2;

}



h1 {

    font-size: clamp(2.5rem, 5vw, 4rem);

}



h2 {

    font-size: clamp(2rem, 4vw, 3rem);

}



h3 {

    font-size: 1.5rem;

}



p {

    margin-bottom: 1rem;

}



.accent {

    color: var(--accent);

}



/* Buttons */

.btn {

    display: inline-flex;

    align-items: center;

    justify-content: center;

    padding: 0.875rem 2rem;

    border-radius: var(--border-radius);

    font-weight: 600;

    text-decoration: none;

    transition: var(--transition);

    border: 2px solid transparent;

    cursor: pointer;

    font-size: 1rem;

    gap: 0.5rem;

}



.btn-primary {

    background-color: var(--accent);

    color: var(--primary);

}



.btn-primary:hover {

    background-color: var(--accent-dark);

    transform: translateY(-2px);

    box-shadow: var(--shadow-accent);

}



.btn-outline {

    background-color: transparent;

    color: var(--accent);

    border-color: var(--accent);

}



.btn-outline:hover {

    background-color: var(--accent);

    color: var(--primary);

    transform: translateY(-2px);

}



/* Navigation */

.navbar {

    position: fixed;

    top: 0;

    left: 0;

    right: 0;

    background-color: rgba(10, 10, 10, 0.9);

    backdrop-filter: blur(10px);

    z-index: 1000;

    padding: 1rem 0;

    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

}



.nav-container {

    display: flex;

    justify-content: space-between;

    align-items: center;

}



.logo {

    font-size: 1.75rem;

    font-weight: 800;

    color: var(--text);

    text-decoration: none;

}



.nav-menu {

    display: flex;

    list-style: none;

    gap: 2rem;

}



.nav-link {

    color: var(--text-secondary);

    text-decoration: none;

    font-weight: 500;

    transition: var(--transition);

    position: relative;

    padding: 0.5rem 0;

}



.nav-link:hover,

.nav-link.active {

    color: var(--accent);

}



.nav-link::after {

    content: '';

    position: absolute;

    bottom: 0;

    left: 0;

    width: 0;

    height: 2px;

    background-color: var(--accent);

    transition: var(--transition);

}



.nav-link:hover::after,

.nav-link.active::after {

    width: 100%;

}



.mobile-menu-btn {

    display: none;

    flex-direction: column;

    gap: 4px;

    background: none;

    border: none;

    cursor: pointer;

    padding: 0.5rem;

}



.mobile-menu-btn span {

    width: 25px;

    height: 2px;

    background-color: var(--text);

    transition: var(--transition);

}



/* Back to Top Button */

.back-to-top {

    position: fixed;

    bottom: 2rem;

    right: 2rem;

    width: 3rem;

    height: 3rem;

    background-color: var(--accent);

    color: var(--primary);

    border: none;

    border-radius: 50%;

    cursor: pointer;

    display: flex;

    align-items: center;

    justify-content: center;

    opacity: 0;

    visibility: hidden;

    transition: var(--transition);

    z-index: 999;

}



.back-to-top.visible {

    opacity: 1;

    visibility: visible;

}



.back-to-top:hover {

    transform: translateY(-5px);

    box-shadow: var(--shadow-accent);

}



.back-to-top svg {

    width: 1.5rem;

    height: 1.5rem;

}



/* Hero Section */

.hero {

    min-height: 100vh;

    display: flex;

    align-items: center;

    position: relative;

    padding-top: 5rem;

    overflow: hidden;

}



.hero-bg {

    position: absolute;

    top: 0;

    left: 0;

    right: 0;

    bottom: 0;

    background: linear-gradient(135deg, rgba(10, 10, 10, 0.9) 0%, rgba(17, 17, 17, 0.8) 100%);

    z-index: -1;

}



.hero-bg::before {

    content: '';

    position: absolute;

    top: -50%;

    left: -50%;

    width: 200%;

    height: 200%;

    background: radial-gradient(circle, rgba(0, 217, 255, 0.1) 0%, transparent 70%);

    animation: float 20s infinite linear;

}



@keyframes float {

    0% { transform: rotate(0deg); }

    100% { transform: rotate(360deg); }

}



.hero-container {

    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 4rem;

    align-items: center;

}



.hero-content {

    animation: slideUp 1s ease-out;

}



@keyframes slideUp {

    from {

        opacity: 0;

        transform: translateY(30px);

    }

    to {

        opacity: 1;

        transform: translateY(0);

    }

}



.hero-subtitle {

    font-size: 1.25rem;

    color: var(--text-secondary);

    margin-bottom: 0.5rem;

}



.hero-typing {

    font-size: clamp(1.5rem, 3vw, 2.5rem);

    font-weight: 600;

    color: var(--text-secondary);

    min-height: 3rem;

    margin: 1rem 0;

}



.cursor {

    display: inline-block;

    width: 3px;

    background-color: var(--accent);

    animation: blink 1s infinite;

}



@keyframes blink {

    0%, 50% { opacity: 1; }

    51%, 100% { opacity: 0; }

}



.hero-description {

    font-size: 1.125rem;

    color: var(--text-secondary);

    margin: 2rem 0;

    max-width: 500px;

}



.hero-buttons {

    display: flex;

    gap: 1rem;

    flex-wrap: wrap;

}



.hero-image {

    position: relative;

    animation: floatImage 3s ease-in-out infinite;

}



@keyframes floatImage {

    0%, 100% { transform: translateY(0); }

    50% { transform: translateY(-20px); }

}



.hero-image img {

    width: 100%;

    border-radius: var(--border-radius);

    position: relative;

    z-index: 1;

}



.hero-image-decoration {

    position: absolute;

    top: 20px;

    left: 20px;

    right: -20px;

    bottom: -20px;

    border: 2px solid var(--accent);

    border-radius: var(--border-radius);

    z-index: 0;

}



.scroll-indicator {

    position: absolute;

    bottom: 2rem;

    left: 50%;

    transform: translateX(-50%);

}



.mouse {

    width: 30px;

    height: 50px;

    border: 2px solid var(--accent);

    border-radius: 20px;

    position: relative;

}



.wheel {

    width: 4px;

    height: 8px;

    background-color: var(--accent);

    border-radius: 2px;

    position: absolute;

    top: 10px;

    left: 50%;

    transform: translateX(-50%);

    animation: scroll 2s infinite;

}



@keyframes scroll {

    0% { transform: translateX(-50%) translateY(0); opacity: 1; }

    100% { transform: translateX(-50%) translateY(20px); opacity: 0; }

}



/* Sections */

.section {

    padding: var(--section-padding);

}



.section-header {

    text-align: center;

    margin-bottom: 4rem;

}



.section-title {

    margin-bottom: 1rem;

}



.section-subtitle {

    color: var(--text-secondary);

    font-size: 1.125rem;

}



/* About Section */

.about-content {

    display: grid;

    grid-template-columns: 1fr 2fr;

    gap: 4rem;

    align-items: center;

}



.about-image {

    position: relative;

}



.about-image img {

    width: 100%;

    border-radius: var(--border-radius);

    position: relative;

    z-index: 1;

}



.about-image-overlay {

    position: absolute;

    top: 20px;

    left: 20px;

    right: -20px;

    bottom: -20px;

    background: linear-gradient(45deg, var(--accent), transparent);

    border-radius: var(--border-radius);

    z-index: 0;

    opacity: 0.3;

}



.about-text h3 {

    margin-bottom: 1.5rem;

}



.about-text p {

    margin-bottom: 1.5rem;

    color: var(--text-secondary);

}



.about-info {

    display: grid;

    grid-template-columns: repeat(2, 1fr);

    gap: 1rem;

    margin-top: 2rem;

}



.info-item {

    display: flex;

    flex-direction: column;

}



.info-label {

    color: var(--accent);

    font-weight: 600;

    font-size: 0.875rem;

    margin-bottom: 0.25rem;

}



.info-value {

    color: var(--text-secondary);

}



/* Skills Section */

.skills-grid {

    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 2rem;

}



.skill-category {

    background: var(--tertiary);

    padding: 2rem;

    border-radius: var(--border-radius);

    border: 1px solid rgba(255, 255, 255, 0.1);

    transition: var(--transition);

}



.skill-category:hover {

    transform: translateY(-5px);

    box-shadow: var(--shadow);

    border-color: var(--accent);

}



.skill-category h3 {

    margin-bottom: 1.5rem;

    color: var(--accent);

}



.skill-items {

    display: flex;

    flex-direction: column;

    gap: 1.5rem;

}



.skill-item {

    display: flex;

    flex-direction: column;

    gap: 0.5rem;

}



.skill-name {

    display: flex;

    justify-content: space-between;

    font-weight: 500;

}



.skill-bar {

    height: 8px;

    background-color: rgba(255, 255, 255, 0.1);

    border-radius: 4px;

    overflow: hidden;

}



.skill-progress {

    height: 100%;

    background: linear-gradient(90deg, var(--accent), var(--accent-dark));

    border-radius: 4px;

    width: 0;

    transition: width 1.5s ease-in-out;

}



.skill-percent {

    align-self: flex-end;

    font-size: 0.875rem;

    color: var(--text-secondary);

}



/* Projects Section */

.projects-grid {

    display: grid;

    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));

    gap: 2rem;

}



.project-card {

    background: var(--tertiary);

    border-radius: var(--border-radius);

    overflow: hidden;

    border: 1px solid rgba(255, 255, 255, 0.1);

    transition: var(--transition);

}



.project-card:hover {

    transform: translateY(-10px);

    box-shadow: var(--shadow);

    border-color: var(--accent);

}



.project-image {

    position: relative;

    height: 250px;

    overflow: hidden;

}



.project-image img {

    width: 100%;

    height: 100%;

    object-fit: cover;

    transition: var(--transition);

}



.project-card:hover .project-image img {

    transform: scale(1.05);

}



.project-overlay {

    position: absolute;

    top: 0;

    left: 0;

    right: 0;

    bottom: 0;

    background: rgba(0, 0, 0, 0.8);

    display: flex;

    align-items: center;

    justify-content: center;

    opacity: 0;

    transition: var(--transition);

}



.project-card:hover .project-overlay {

    opacity: 1;

}



.project-tech {

    display: flex;

    gap: 0.5rem;

    flex-wrap: wrap;

    justify-content: center;

}



.project-tech span {

    background-color: var(--accent);

    color: var(--primary);

    padding: 0.25rem 0.75rem;

    border-radius: 20px;

    font-size: 0.875rem;

    font-weight: 500;

}



.project-content {

    padding: 1.5rem;

}



.project-title {

    margin-bottom: 0.75rem;

}



.project-description {

    color: var(--text-secondary);

    margin-bottom: 1.5rem;

    font-size: 0.95rem;

}



.project-links {

    display: flex;

    gap: 1rem;

}



.project-link {

    display: inline-flex;

    align-items: center;

    gap: 0.5rem;

    color: var(--accent);

    text-decoration: none;

    font-weight: 500;

    transition: var(--transition);

    padding: 0.5rem 1rem;

    border: 1px solid var(--accent);

    border-radius: var(--border-radius);

}



.project-link:hover {

    background-color: var(--accent);

    color: var(--primary);

}



.project-link svg {

    width: 1.25rem;

    height: 1.25rem;

}



/* Education Section */

.timeline {

    position: relative;

    max-width: 800px;

    margin: 0 auto;

}



.timeline::before {

    content: '';

    position: absolute;

    left: 30px;

    top: 0;

    bottom: 0;

    width: 2px;

    background-color: var(--accent);

}



.timeline-item {

    position: relative;

    margin-bottom: 3rem;

    padding-left: 80px;

}



.timeline-date {

    position: absolute;

    left: 0;

    top: 0;

    background-color: var(--accent);

    color: var(--primary);

    padding: 0.5rem 1rem;

    border-radius: var(--border-radius);

    font-weight: 600;

    min-width: 100px;

    text-align: center;

}



.timeline-content {

    background: var(--tertiary);

    padding: 1.5rem;

    border-radius: var(--border-radius);

    border: 1px solid rgba(255, 255, 255, 0.1);

}



.timeline-content h3 {

    color: var(--accent);

    margin-bottom: 0.5rem;

}



.timeline-content h4 {

    color: var(--text-secondary);

    margin-bottom: 0.5rem;

    font-weight: 500;

}



.timeline-content p {

    color: var(--text-muted);

    margin-bottom: 1rem;

}



.timeline-content ul {

    list-style-position: inside;

    color: var(--text-secondary);

}



.timeline-content li {

    margin-bottom: 0.5rem;

}



/* Experience Section */

.experience-grid {

    display: grid;

    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));

    gap: 2rem;

}



.experience-card {

    background: var(--tertiary);

    padding: 2rem;

    border-radius: var(--border-radius);

    border: 1px solid rgba(255, 255, 255, 0.1);

    transition: var(--transition);

}



.experience-card:hover {

    transform: translateY(-5px);

    box-shadow: var(--shadow);

    border-color: var(--accent);

}



.experience-header {

    display: flex;

    justify-content: space-between;

    align-items: flex-start;

    margin-bottom: 1.5rem;

}



.experience-company {

    display: flex;

    align-items: center;

    gap: 1rem;

}



.company-logo {

    width: 50px;

    height: 50px;

    background-color: var(--accent);

    color: var(--primary);

    border-radius: 50%;

    display: flex;

    align-items: center;

    justify-content: center;

    font-size: 1.5rem;

    font-weight: 700;

}



.experience-date {

    color: var(--accent);

    font-weight: 600;

    font-size: 0.875rem;

}



.experience-description {

    color: var(--text-secondary);

    margin-bottom: 1.5rem;

}



.experience-tech {

    display: flex;

    flex-wrap: wrap;

    gap: 0.5rem;

}



.experience-tech span {

    background-color: rgba(0, 217, 255, 0.1);

    color: var(--accent);

    padding: 0.25rem 0.75rem;

    border-radius: 20px;

    font-size: 0.875rem;

    border: 1px solid var(--accent);

}



/* Contact Section */

.contact-container {

    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 4rem;

    max-width: 1000px;

    margin: 0 auto;

}



.contact-info h3 {

    margin-bottom: 1rem;

}



.contact-info > p {

    color: var(--text-secondary);

    margin-bottom: 2rem;

}



.contact-details {

    display: flex;

    flex-direction: column;

    gap: 1.5rem;

    margin-bottom: 2rem;

}



.contact-item {

    display: flex;

    align-items: flex-start;

    gap: 1rem;

}



.contact-icon {

    width: 50px;

    height: 50px;

    background-color: rgba(0, 217, 255, 0.1);

    border-radius: 50%;

    display: flex;

    align-items: center;

    justify-content: center;

    flex-shrink: 0;

}



.contact-icon svg {

    width: 24px;

    height: 24px;

    color: var(--accent);

}



.contact-item h4 {

    margin-bottom: 0.25rem;

}



.contact-item p {

    color: var(--text-secondary);

}



.social-links {

    display: flex;

    gap: 1rem;

}



.social-links a {

    width: 40px;

    height: 40px;

    background-color: rgba(255, 255, 255, 0.1);

    border-radius: 50%;

    display: flex;

    align-items: center;

    justify-content: center;

    transition: var(--transition);

}



.social-links a:hover {

    background-color: var(--accent);

    transform: translateY(-3px);

}



.social-links a svg {

    width: 20px;

    height: 20px;

}



/* Contact Form */

.contact-form {

    background: var(--tertiary);

    padding: 2rem;

    border-radius: var(--border-radius);

    border: 1px solid rgba(255, 255, 255, 0.1);

}



.form-group {

    margin-bottom: 1.5rem;

}



.form-group label {

    display: block;

    margin-bottom: 0.5rem;

    font-weight: 500;

    color: var(--accent);

}



.form-group input,

.form-group textarea {

    width: 100%;

    padding: 0.875rem;

    background-color: rgba(255, 255, 255, 0.05);

    border: 1px solid rgba(255, 255, 255, 0.1);

    border-radius: var(--border-radius);

    color: var(--text);

    font-family: var(--font-primary);

    font-size: 1rem;

    transition: var(--transition);

}



.form-group input:focus,

.form-group textarea:focus {

    outline: none;

    border-color: var(--accent);

    box-shadow: 0 0 0 3px rgba(0, 217, 255, 0.1);

}



.form-group textarea {

    resize: vertical;

    min-height: 120px;

}



.error-message {

    color: # ff6b6b;
    font - size: 0.875 rem;
    margin - top: 0.25 rem;
    min - height: 1 rem;
}

.form - success {
        background - color: rgba(46, 204, 113, 0.1);
        color: #2ecc71;

    padding: 1rem;

    border-radius: var(--border-radius);

    margin-top: 1rem;

    text-align: center;

    display: none;

}



.form-success.show {

    display: block;

    animation: slideUp 0.3s ease-out;

}



/* Footer */

.footer {

    background-color: var(--secondary);

    padding: 3rem 2rem;

    text-align: center;

    border-top: 1px solid rgba(255, 255, 255, 0.1);

}



.footer-content {

    max-width: 600px;

    margin: 0 auto;

}



.footer-logo {

    font-size: 2.5rem;

    font-weight: 800;

    margin-bottom: 1rem;

}



.footer-text {

    color: var(--text-secondary);

    margin-bottom: 2rem;

}



.footer-social {

    display: flex;

    justify-content: center;

    gap: 2rem;

    margin-bottom: 2rem;

}



.footer-social a {

    color: var(--text-secondary);

    text-decoration: none;

    transition: var(--transition);

}



.footer-social a:hover {

    color: var(--accent);

}



.footer-copyright {

    color: var(--text-muted);

    font-size: 0.875rem;

}



/* Animations */

.fade-in {

    opacity: 0;

    transform: translateY(30px);

    transition: opacity 0.8s ease, transform 0.8s ease;

}



.fade-in.visible {

    opacity: 1;

    transform: translateY(0);

}



/* Responsive Design */

@media (max-width: 1024px) {

    .hero-container,

    .about-content,

    .contact-container {

        grid-template-columns: 1fr;

        gap: 3rem;

    }

    

    .skills-grid {

        grid-template-columns: repeat(2, 1fr);

    }

    

    .hero-image {

        order: -1;

        max-width: 500px;

        margin: 0 auto;

    }

}



@media (max-width: 768px) {

    :root {

        --section-padding: 3rem 1.5rem;

    }

    

    .mobile-menu-btn {

        display: flex;

    }

    

    .nav-menu {

        position: fixed;

        top: 70px;

        left: 0;

        right: 0;

        background-color: var(--secondary);

        flex-direction: column;

        padding: 2rem;

        border-top: 1px solid rgba(255, 255, 255, 0.1);

        transform: translateY(-100%);

        opacity: 0;

        visibility: hidden;

        transition: var(--transition);

    }

    

    .nav-menu.active {

        transform: translateY(0);

        opacity: 1;

        visibility: visible;

    }

    

    .skills-grid {

        grid-template-columns: 1fr;

    }

    

    .about-info {

        grid-template-columns: 1fr;

    }

    

    .hero-buttons {

        flex-direction: column;

        align-items: flex-start;

    }

    

    .project-links {

        flex-direction: column;

    }

    

    .timeline::before {

        left: 20px;

    }

    

    .timeline-item {

        padding-left: 60px;

    }

    

    .timeline-date {

        position: relative;

        margin-bottom: 1rem;

        left: -60px;

        width: calc(100% + 60px);

    }

    

    .experience-grid {

        grid-template-columns: 1fr;

    }

}



@media (max-width: 480px) {

    .projects-grid {

        grid-template-columns: 1fr;

    }

    

    .hero-image-decoration {

        display: none;

    }

    

    .section-header {

        margin-bottom: 2rem;

    }

    

    .btn {

        width: 100%;

        justify-content: center;

    }

}
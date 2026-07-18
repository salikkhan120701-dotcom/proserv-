// Sample blog data (In a real application, this would come from a backend/database)
const articles = [
    {
        id: 1,
        title: "Getting Started with Modern Web Design",
        excerpt: "Learn the fundamentals of creating beautiful and functional websites using the latest design principles and tools.",
        content: "Full article content here...",
        category: "Web Design",
        date: "July 15, 2026",
        author: "ProServ Team",
        icon: "🎨"
    },
    {
        id: 2,
        title: "SEO Best Practices for 2026",
        excerpt: "Discover the most effective SEO strategies to improve your website's visibility and ranking on search engines.",
        content: "Full article content here...",
        category: "SEO",
        date: "July 12, 2026",
        author: "ProServ Team",
        icon: "🔍"
    },
    {
        id: 3,
        title: "Digital Marketing Trends This Year",
        excerpt: "Explore the latest trends in digital marketing and how they can help grow your business online.",
        content: "Full article content here...",
        category: "Marketing",
        date: "July 10, 2026",
        author: "ProServ Team",
        icon: "📊"
    },
    {
        id: 4,
        title: "Responsive Web Design Essentials",
        excerpt: "Master the art of creating websites that look perfect on all devices and screen sizes.",
        content: "Full article content here...",
        category: "Web Development",
        date: "July 8, 2026",
        author: "ProServ Team",
        icon: "📱"
    },
    {
        id: 5,
        title: "Freelancing Tips for Success",
        excerpt: "Best practices for freelancers to build a strong portfolio and attract more clients.",
        content: "Full article content here...",
        category: "Freelancing",
        date: "July 5, 2026",
        author: "ProServ Team",
        icon: "💼"
    },
    {
        id: 6,
        title: "Social Media Marketing Strategy",
        excerpt: "Learn how to create an effective social media strategy to engage with your audience and boost sales.",
        content: "Full article content here...",
        category: "Marketing",
        date: "July 1, 2026",
        author: "ProServ Team",
        icon: "📱"
    }
];

// Load articles on page load
window.addEventListener('DOMContentLoaded', () => {
    loadArticles();
});

function loadArticles() {
    const container = document.getElementById('articlesContainer');
    const noArticles = document.getElementById('noArticles');
    
    if (articles.length === 0) {
        noArticles.style.display = 'block';
        return;
    }
    
    container.innerHTML = articles.map(article => `
        <div class="article-card">
            <div class="article-image">${article.icon}</div>
            <div class="article-content">
                <div class="article-date">📅 ${article.date}</div>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <a href="#" class="read-more-btn">Read More →</a>
                <div class="article-meta">
                    <span class="article-category">${article.category}</span>
                    <span>✍️ ${article.author}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Add article submission functionality
const newPostBtn = document.querySelector('.new-post-btn');
if (newPostBtn) {
    newPostBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Redirect to article creation page?')) {
            // In a real app, this would redirect to an admin panel
            console.log('Redirecting to article creation...');
        }
    });
}

// Add click handlers to article cards
document.addEventListener('click', (e) => {
    const readMoreBtn = e.target.closest('.read-more-btn');
    if (readMoreBtn) {
        e.preventDefault();
        // In a real app, this would navigate to the full article page
        alert('Article viewing feature coming soon!');
    }
});

console.log('Blog page loaded successfully!');

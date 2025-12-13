// CS:GO Lounge Clone - Main JavaScript
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('CS:GO Lounge Clone loaded');
console.log('Supabase connected:', SUPABASE_URL);

// Language Switcher
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const lang = this.dataset.lang;
        console.log('Language switched to:', lang);
    });
});

// Tab Switcher
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        const tabName = this.textContent.trim();
        
        if (tabName === 'Upcoming') {
            document.getElementById('upcoming-matches').style.display = 'block';
            document.getElementById('ended-matches').style.display = 'none';
        } else if (tabName === 'Ended') {
            document.getElementById('upcoming-matches').style.display = 'none';
            document.getElementById('ended-matches').style.display = 'block';
        }
        
        console.log('Tab switched to:', tabName);
    });
});
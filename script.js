function blast(element, message, query) {
    const rect = element.getBoundingClientRect();
    

    confetti({
        particleCount: 100,
        spread: 60,
        origin: { 
            x: (rect.left + rect.width / 2) / window.innerWidth, 
            y: (rect.top + rect.height / 2) / window.innerHeight 
        },
        colors: ['#4fc3f7', '#81c784', '#fff176', '#f06292']
    });

    element.style.transform = "scale(0.8)";
    element.style.opacity = "0";

    setTimeout(() => {
        document.getElementById('grid').classList.add('hidden');
        document.querySelector('h1').classList.add('hidden');
        document.querySelector('.belief-text').classList.add('hidden');
        document.querySelector('p').classList.add('hidden');
        
        const result = document.getElementById('result-display');
        result.classList.remove('hidden');
        
        document.getElementById('message').innerText = message;

        document.getElementById('song-link').href = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    }, 400);
}
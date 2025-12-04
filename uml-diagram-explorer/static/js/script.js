document.addEventListener('DOMContentLoaded', function() {
    const viewButton = document.getElementById('viewButton');
    const diagramSelect = document.getElementById('diagramSelect');
    
    if (viewButton && diagramSelect) {
        viewButton.addEventListener('click', function() {
            const selectedDiagram = diagramSelect.value;
            
            if (!selectedDiagram) {
                alert('Please select a diagram type first!');
                diagramSelect.focus();
                return;
            }

            // Redirect based on your pages folder
            window.location.href = `/pages/${selectedDiagram}.html`;
        });
        
        diagramSelect.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                viewButton.click();
            }
        });
    }
    
    // Fade animation for notation cards (if used)
    const cards = document.querySelectorAll('.notation-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Smooth page transition for internal links
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Trigger only for internal relative links
            if (href && href.startsWith('/')) {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.3s ease';
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
});

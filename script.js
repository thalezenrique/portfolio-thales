/**
 * Script para interatividade do Portfólio Thales Henrique
 */

// 1. Efeito de Scroll Suave para os links do menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Pega o destino do link (ex: #about)
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Ajuste para não cobrir o título com o menu fixo
                behavior: 'smooth'
            });
        }
    });
});

// 2. Mudança de cor do Menu ao rolar a página
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#fff';
        navbar.style.padding = '10px 8%'; // Diminui o menu ao rolar
    } else {
        navbar.style.background = '#fff';
        navbar.style.padding = '20px 8%';
    }
});

// DICA TÉCNICA: Você pode adicionar aqui scripts para monitorar 
// cliques nos seus links do Looker Studio usando Google Analytics futuramente.
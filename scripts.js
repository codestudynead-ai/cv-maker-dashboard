// Esperar a que todo el DOM de la página esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    console.log("Dashboard de CV Maker cargado correctamente. ¡Listo para la acción!");

    // 1. Simulación de actualización de datos en tiempo real (Live Stats)
    // Esto simula que entran nuevas visitas y descargas de PDFs a la app
    const viewsElement = document.getElementById('total-views');
    const downloadsElement = document.getElementById('total-downloads');

    if (viewsElement && downloadsElement) {
        // Generar un pequeño aumento aleatorio para simular actividad real
        let actualesVistas = parseInt(viewsElement.innerText);
        let actualesDescargas = parseInt(downloadsElement.innerText);

        // Simulamos que en las últimas horas entraron entre 5 y 25 personas más
        actualesVistas += Math.floor(Math.random() * (25 - 5 + 1)) + 5;
        // Simulamos entre 1 y 8 descargas nuevas
        actualesDescargas += Math.floor(Math.random() * (8 - 1 + 1)) + 1;

        // Inyectar los nuevos valores con una pequeña animación de retraso
        setTimeout(() => {
            viewsElement.innerText = actualesVistas;
            downloadsElement.innerText = actualesDescargas;
        }, 800);
    }

    // 2. Interactividad en el Menú Lateral (Sidebar Navigation)
    // Permite cambiar la clase 'active' entre los enlaces al hacer clic
    const menuLinks = document.querySelectorAll('.nav-menu a');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Quitar la clase activa al enlace que la tenía antes
            document.querySelector('.nav-menu a.active')?.classList.remove('active');
            
            // Añadir la clase activa al enlace donde el usuario hizo clic
            e.currentTarget.classList.add('active');
        });
    });

    // 3. Efecto visual dinámico en las Tarjetas de Estadísticas (Cards)
    const cards = document.querySelectorAll('.stat-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)';
            card.style.transition = 'all 0.3s ease';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
        });
    });
});
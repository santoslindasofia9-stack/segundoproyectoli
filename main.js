// Lógica para el menú móvil
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) { // Asegurarse de que los elementos existen
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Inicializar particles.js lo antes posible una vez que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    particlesJS('particles-js', {
      "particles": {
        "number": {
          "value": 80,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": "#fcd742" // Amarillo de One Piece - Este será el valor inicial, ajustado por JS
        },
        "shape": {
          "type": "circle",
          "stroke": {
            "width": 0,
            "color": "#000000"
          },
          "polygon": {
            "nb_sides": 5
          },
          "image": {
            "src": "img/github.svg", // Podrías cambiar esto por un Jolly Roger si quieres
            "width": 100,
            "height": 100
          }
        },
        "opacity": {
          "value": 0.6,
          "random": false,
          "anim": {
            "enable": false,
            "speed": 1,
            "opacity_min": 0.1,
            "sync": false
          }
        },
        "size": {
          "value": 3,
          "random": true,
          "anim": {
            "enable": false,
            "speed": 40,
            "size_min": 0.1,
            "sync": false
          }
        },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#fcd742", // Amarillo de One Piece para las líneas - Este será el valor inicial
          "opacity": 0.4,
          "width": 1
        },
        "move": {
          "enable": true,
          "speed": 6,
          "direction": "none",
          "random": false,
          "straight": false,
          "out_mode": "out",
          "bounce": false,
          "attract": {
            "enable": false,
            "rotateX": 600,
            "rotateY": 1200
          }
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "grab"
          },
          "onclick": {
            "enable": true,
            "mode": "push"
          },
          "resize": true
        },
        "modes": {
          "grab": {
            "distance": 140,
            "line_linked": {
              "opacity": 1
            }
          },
          "bubble": {
            "distance": 400,
            "size": 40,
            "duration": 2,
            "opacity": 8,
            "speed": 3
          },
          "repulse": {
            "distance": 200,
            "duration": 0.4
          },
          "push": {
            "particles_nb": 4
          },
          "remove": {
            "particles_nb": 2
          }
        }
      },
      "retina_detect": true
    });

    // Una vez que particles.js está inicializado, comprobamos el tema y actualizamos las partículas.
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        // Actualizar el botón inmediatamente
        if (themeToggle) {
            themeToggle.innerHTML = '<span class="material-icons">dark_mode</span> Modo Claro';
        }
        updateParticlesColor(true); // Asegurar que las partículas se actualicen al cargar
    } else {
        // En modo claro, asegúrate de que el botón muestre "Modo Oscuro"
        if (themeToggle) {
            themeToggle.innerHTML = '<span class="material-icons">light_mode</span> Modo Oscuro';
        }
        updateParticlesColor(false); // Asegurar que las partículas se actualicen al cargar
    }
});


// Lógica para el modo oscuro/claro
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Solo intentar añadir el event listener si el botón existe
if (themeToggle) {
    // Función para alternar el modo oscuro
    function toggleDarkMode() {
        body.classList.toggle('dark-mode');

        // Cambiar el texto del botón y el ícono
        if (body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<span class="material-icons">dark_mode</span> Modo Claro'; // Cambiar a ícono de dark
            localStorage.setItem('theme', 'dark'); // Guardar preferencia
            updateParticlesColor(true); // Actualizar color de partículas a oscuro
        } else {
            themeToggle.innerHTML = '<span class="material-icons">light_mode</span> Modo Oscuro'; // Cambiar a ícono de light
            localStorage.setItem('theme', 'light'); // Guardar preferencia
            updateParticlesColor(false); // Actualizar color de partículas a claro
        }
    }

    // Función para actualizar el color de las partículas
    function updateParticlesColor(isDarkMode) {
        // Asegúrate de que pJSDom esté definido antes de intentar acceder a él
        if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS && window.pJSDom[0].pJS.particles) {
            const particles = window.pJSDom[0].pJS.particles;
            const link_linked = window.pJSDom[0].pJS.particles.line_linked;

            if (isDarkMode) {
                particles.color.value = '#bbdefb'; // Un azul claro para el modo oscuro
                link_linked.color = '#bbdefb';
            } else {
                particles.color.value = '#fcd742'; // Amarillo de One Piece original
                link_linked.color = '#fcd742';
            }
            // Forzar la actualización de las partículas
            window.pJSDom[0].pJS.fn.particlesCreate();
        } else {
            console.warn("Particles.js no está inicializado o no es accesible aún.");
        }
    }

    // Event listener para el botón de modo oscuro
    themeToggle.addEventListener('click', toggleDarkMode);
}
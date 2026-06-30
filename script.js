const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
    }
});

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = {
        nombre: formData.get('nombre'),
        email: formData.get('email'),
        mensaje: formData.get('mensaje'),
    };

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            showSuccessMessage('¡Mensaje enviado con éxito! ✅\nGracias por contactarme, te responderé pronto.');
            contactForm.reset();
        } else {
            showSuccessMessage('❌ Error al enviar. Por favor, intenta de nuevo.');
        }
    } catch (error) {
        showSuccessMessage('❌ Error de conexión. Verifica tu internet e intenta de nuevo.');
    }
});

function showSuccessMessage(message) {
    const existing = document.querySelector('.form-message-popup');
    if (existing) existing.remove();

    const popup = document.createElement('div');
    popup.className = 'form-message-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <p>${message.replace(/\n/g, '<br>')}</p>
            <button class="popup-close">Cerrar</button>
        </div>
    `;

    document.body.appendChild(popup);

    popup.querySelector('.popup-close').addEventListener('click', () => {
        popup.remove();
    });

    popup.addEventListener('click', (e) => {
        if (e.target === popup) popup.remove();
    });
}
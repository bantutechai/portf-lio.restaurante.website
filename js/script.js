// Menu mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileBtn = document.querySelector('.mobile-menu');
    const navUl = document.querySelector('nav ul');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navUl.classList.toggle('show');
        });
    }

    // Tabs do cardápio (menu.html)
    const tabBtns = document.querySelectorAll('.tab-btn');
    const categories = document.querySelectorAll('.category-items');
    
    if (tabBtns.length) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                categories.forEach(cat => cat.classList.remove('active'));
                document.getElementById(category).classList.add('active');
            });
        });
    }

    // Submit do formulário de reserva (contacto.html)
    const form = document.getElementById('reservaForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const whats = document.querySelector('input[type="tel"]').value.replace(/\D/g, '');
            if (whats.length >= 10) {
                window.open(`https://wa.me/244${whats}?text=Olá! Gostaria de confirmar minha reserva.`, '_blank');
            } else {
                alert('Por favor, insira um número de WhatsApp válido (com DDD).');
            }
        });
    }
});

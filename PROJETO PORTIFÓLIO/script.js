// Nesta guia armazenei o ícone menu e navegação
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// Essa parte é onde mostra o meu nome sendo digitado na página (apenas um efeito a mais)
const typed = new Typed('.multiple-text', {
      strings: ['Lázaro Vinícius Seixas'],
      typeSpeed: 80,
      backSpeed: 80,
      backDelay: 1200,
      loop: true,
    });


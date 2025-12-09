'use strict';

const toggleMenu = () =>{
    const menu  = document.querySelector('.menu');
    const isVisible = menu.style.display === 'block';

    if (isVisible){
        menu.style.display = 'none';
        menu.style.transform = 'translateX(100%)';
    } else {
        menu.style.display = 'block';
        menu.style.transform = 'translateX(0%)';
    }
}
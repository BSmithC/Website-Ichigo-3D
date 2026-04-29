const items = document.querySelectorAll('.slider .item');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let activeIndex = 0;
const lastIndex = items.length - 1;

function updateSlider() {
    const currentActive = document.querySelector('.slider .item.active');
    if (currentActive) {
        currentActive.classList.remove('active');
    }
    
    items[activeIndex].classList.add('active');
    
    if (prevBtn && nextBtn) {
        if (activeIndex === 0) {
            prevBtn.classList.add('d-none');
        } else {
            prevBtn.classList.remove('d-none');
        }
        
        if (activeIndex === lastIndex) {
            nextBtn.classList.add('d-none');
        } else {
            nextBtn.classList.remove('d-none');
        }
    }
}

if (nextBtn) {
    nextBtn.onclick = () => {
        if (activeIndex < lastIndex) {
            activeIndex++;
            updateSlider();
        }
    };
}

if (prevBtn) {
    prevBtn.onclick = () => {
        if (activeIndex > 0) {
            activeIndex--;
            updateSlider();
        }
    };
}

function setDiameter() {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    
    const width = slider.offsetWidth;
    const height = slider.offsetHeight;
    const diameter = Math.sqrt(width * width + height * height) * 0.55;
    const finalDiameter = Math.min(diameter, 650);
    document.documentElement.style.setProperty('--diameter', finalDiameter + 'px');
}

setDiameter();
window.addEventListener('resize', setDiameter);
updateSlider();
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    if(loader){
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});
const questions = document.querySelectorAll('.faq-question');
questions.forEach((question) => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        document.querySelectorAll('.faq-answer').forEach((item) => {
            if(item !== answer){
                item.style.maxHeight = null;
            }
        });
        if(answer.style.maxHeight){
            answer.style.maxHeight = null;
        }
        else{
            answer.style.maxHeight =
                answer.scrollHeight + 'px';
        }
    });
});
const signInBtn =
    document.getElementById('signInBtn');
if(signInBtn){
    signInBtn.addEventListener('click', () => {
        alert('Netflix Sign In Feature Coming Soon!');
    });
}
const searchInput =
    document.getElementById('searchInput');
if(searchInput){
    searchInput.addEventListener('keyup', () => {
        const value =
            searchInput.value.toLowerCase();
        const cards =
            document.querySelectorAll('.movie-card');
        cards.forEach((card) => {
            const movieName =
                card.innerText.toLowerCase();
            if(movieName.includes(value)){
                card.style.display = 'block';
            }
            else{
                card.style.display = 'none';
            }
        });
    });
}
const themeBtn =
    document.getElementById('themeBtn');
if(themeBtn){
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if(document.body.classList.contains('light-mode')){
            themeBtn.innerText = 'Dark';
        }
        else{
            themeBtn.innerText = 'Theme';
        }
    });
}
const popup =
    document.getElementById('popup');
const closePopup =
    document.getElementById('closePopup');
const movieCards =
    document.querySelectorAll('.movie-card');
movieCards.forEach((card) => {
    card.addEventListener('click', () => {
        if(popup){
            popup.style.display = 'flex';
        }
    });
});
if(closePopup){
    closePopup.addEventListener('click', () => {
        popup.style.display = 'none';
    });
}
window.addEventListener('click', (event) => {
    if(event.target === popup){
        popup.style.display = 'none';
    }
});
const getStartedBtn =
    document.getElementById('getStartedBtn');
if(getStartedBtn){
    getStartedBtn.addEventListener('click', () => {
        const emailInput =
            document.getElementById('emailInput');
        const emailValue =
            emailInput.value.trim();
        if(emailValue === ''){
            alert('Please enter your email address');
        }
        else if(
            !emailValue.includes('@') ||
            !emailValue.includes('.')
        ){
            alert('Please enter a valid email');
        }
        else{
            alert('Welcome to Netflix Clone!');
            emailInput.value = '';
        }
    });
}
window.addEventListener('scroll', () => {
    const nav =
        document.querySelector('nav');
    if(nav){
        if(window.scrollY > 50){
            nav.style.background = 'black';
            nav.style.boxShadow =
                '0 2px 10px rgba(0,0,0,0.8)';
        }
        else{
            nav.style.background = 'transparent';
            nav.style.boxShadow = 'none';
        }
    }
});
const topBtn =
    document.createElement('button');
topBtn.innerHTML = '↑';
document.body.appendChild(topBtn);
topBtn.style.position = 'fixed';
topBtn.style.bottom = '20px';
topBtn.style.right = '20px';
topBtn.style.padding = '12px 18px';
topBtn.style.border = 'none';
topBtn.style.borderRadius = '50%';
topBtn.style.background = '#e50914';
topBtn.style.color = 'white';
topBtn.style.cursor = 'pointer';
topBtn.style.display = 'none';
topBtn.style.fontSize = '20px';
topBtn.style.fontWeight = 'bold';
topBtn.style.zIndex = '9999';
window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
        topBtn.style.display = 'block';
    }
    else{
        topBtn.style.display = 'none';
    }
});
topBtn.addEventListener('click', () => {
    window.scrollTo({
        top:0,
        behavior:'smooth'
    });
});
movieCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.08)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});
const moviesContainer =
    document.querySelector('.movies-container');
const leftBtn =
    document.getElementById('leftBtn');
const rightBtn =
    document.getElementById('rightBtn');
if(rightBtn) {
    rightBtn.addEventListener('click', () => {
        moviesContainer.scrollLeft += 400;
    });
}
if(leftBtn){
    leftBtn.addEventListener('click', () => {
        moviesContainer.scrollLeft -= 400;
    });
}
let scrollAmount = 0;
function autoSlide(){
    if(moviesContainer){
        scrollAmount += 300;
        if(
            scrollAmount >
            moviesContainer.scrollWidth -
            moviesContainer.clientWidth
        ){
            scrollAmount = 0;
        }
        moviesContainer.scrollTo({
            left:scrollAmount,
            behavior:'smooth'
        });
    }
}
setInterval(autoSlide, 4000);
const menuIcon =
    document.getElementById('menuIcon');
const navRight =
    document.getElementById('navRight');
if(menuIcon){
    menuIcon.addEventListener('click', () => {
        navRight.classList.toggle('active');

    });
}
console.log(
    'Netflix Clone Loaded Successfully'
);
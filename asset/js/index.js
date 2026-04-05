// NAVBAR
document.addEventListener('DOMContentLoaded', function () {
    let isScrollingPast100px = false;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 150) {
            if (!isScrollingPast100px) {
                isScrollingPast100px = true;
                document.getElementById('navbar').classList.add('fixed');
            }
        } else {
            isScrollingPast100px = false;
            document.getElementById('navbar').classList.remove('fixed');
        }
    });
});



// interior
let currentSlide = 0;


function showSlide(n) {
    const slides = document.querySelectorAll('.slider-item');
    if (n >= slides.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = n;
    }
    slides.forEach(slide => slide.style.transform = `translateX(-${currentSlide * 100}%)`);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function changeSlide(n) {
    const slides = document.querySelectorAll('.thumbnail');
    currentSlide += n;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlide].classList.add('active');

    const mainSlide = document.querySelector('.main-slide img');
    const thumbnailImage = slides[currentSlide].querySelector('img');
    mainSlide.src = thumbnailImage.src;
}

document.querySelectorAll('.thumbnail').forEach(thumbnail => {
    thumbnail.addEventListener('click', function () {
        const thumbnailIndex = Array.from(this.parentElement.children).indexOf(this);
        currentSlide = thumbnailIndex;
        changeSlide(0);
    });
});

document.querySelector('.main-slide').addEventListener('mouseover', function () {
    if (!document.fullscreenElement) {
        document.querySelector('#fullscreen-icon').style.display = 'block';
    }
});

document.querySelector('.main-slide').addEventListener('mouseout', function () {
    if (!document.fullscreenElement) {
        document.querySelector('#fullscreen-icon').style.display = 'none';
    }
});

document.querySelector('.fullscreen-icon').addEventListener('click', function () {
    const elem = document.querySelector('.main-slide');
    if (!document.fullscreenElement) {
        elem.requestFullscreen().catch(err => {
            alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        });
    } else {
        document.exitFullscreen();
    }
});

document.addEventListener('fullscreenchange', function () {
    const fullscreenIcon = document.querySelector('#fullscreen-icon');
    if (document.fullscreenElement) {
        fullscreenIcon.style.display = 'none';
    } else {
        fullscreenIcon.style.display = 'block';
    }
});


// CLIENT
document.addEventListener('DOMContentLoaded', function () {
    let isDragging = false;
    let startX, scrollLeft;
    const clientList = document.querySelector('.client-list');

    clientList.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX - clientList.offsetLeft;
        scrollLeft = clientList.scrollLeft;
    });

    clientList.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].pageX - clientList.offsetLeft;
        scrollLeft = clientList.scrollLeft;
    });

    clientList.addEventListener('mouseleave', () => {
        isDragging = false;
    });

    clientList.addEventListener('mouseup', () => {
        isDragging = false;
    });

    clientList.addEventListener('touchend', () => {
        isDragging = false;
    });

    clientList.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - clientList.offsetLeft;
        const walk = (x - startX) * 3;
        clientList.scrollLeft = scrollLeft - walk;

        // Tambahkan kondisi untuk efek looping
        if (clientList.scrollLeft <= 0) {
            clientList.scrollLeft += clientList.scrollWidth;
        } else if (clientList.scrollLeft >= clientList.scrollWidth - clientList.clientWidth) {
            clientList.scrollLeft -= clientList.scrollWidth;
        }
    });

    clientList.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.touches[0].pageX - clientList.offsetLeft;
        const walk = (x - startX) * 3;
        clientList.scrollLeft = scrollLeft - walk;

        // Tambahkan kondisi untuk efek looping
        if (clientList.scrollLeft <= 0) {
            clientList.scrollLeft += clientList.scrollWidth;
        } else if (clientList.scrollLeft >= clientList.scrollWidth - clientList.clientWidth) {
            clientList.scrollLeft -= clientList.scrollWidth;
        }
    });
});

// berhitung hero-area
document.addEventListener('DOMContentLoaded', function () {
    var counters = document.querySelectorAll('.purecounter');

    counters.forEach(function (counter) {
        var start = parseInt(counter.getAttribute('data-purecounter-start'));
        var end = parseInt(counter.getAttribute('data-purecounter-end'));
        var duration = parseInt(counter.getAttribute('data-purecounter-duration'));

        var range = end - start;
        var increment = Math.ceil(range / (duration * 60));

        var current = start;
        var interval = setInterval(function () {
            current += increment;
            counter.textContent = current;

            if (current >= end) {
                clearInterval(interval);
                counter.textContent = end;
            }
        }, 1000 / 60);
    });
});

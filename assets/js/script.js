
    // const track = document.getElementById("testimonialTrack");
    // const dots = document.querySelectorAll(".slider-dot");
    // const totalSlides = dots.length;

    // let index = 0;

    // function gotoSlide(i) {
    //     index =i;
    //     track.style.transform = `translateX(-${i * 100}%)`;

    //     // update active dot
    //     dots.forEach(dot => dot.classList.remove("active"));
    //     dots[index].classList.add("active");
    // }

    // // Click event on dots
    // dots.forEach(dot => {
    //     dot.addEventListener("click", () => {
    //         // index = parseInt(dot.getAttribute("data-slide"));
    //         gotoSlide(pareseInt(dot.dataset.slide));
    //     });
    // });

    // // Auto slide every 4 seconds
    // setInterval(() => {
    //     index = (index + 1) % totalSlides;
    //     gotoSlide(index);
    // }, 4000);
    document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById("testimonialTrack");
    const dots = document.querySelectorAll(".slider-dot");

    let currentSlide = 0;
    const totalSlides = dots.length;

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${index * 100}%)`;

        // Update dots
        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");
    }

    // Dot click
    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            goToSlide(parseInt(dot.getAttribute("data-slide")));
        });
    });

    // Auto slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    }, 4000);
});
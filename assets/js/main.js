(function() {
    emailjs.init("MOLz9b6qwqriXngEb");
})();

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    Swal.fire({
        title: 'جاري الإرسال...',
        allowOutsideClick: false,
        didOpen: () => { Swal.showLoading(); }
    });

    // 2. عملية الإرسال
    emailjs.sendForm('service portfolio', 'template_xhjhk5o', this)
        .then(function() {
            Swal.fire({
                title: 'تم بنجاح!',
                text: 'وصلتني رسالتك، سأرد عليك في أقرب وقت.',
                icon: 'success',
                confirmButtonColor: '#3085d6'
            });
            contactForm.reset(); 
        }, function(error) {
            Swal.fire({
                title: 'خطأ!',
                text: 'عذراً، حدثت مشكلة في الإرسال.',
                icon: 'error',
                confirmButtonColor: '#d33'
            });
        });
});

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});
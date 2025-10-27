// Обработка модального окна и форм на странице услуг
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('requestModal');
    const requestButtons = document.querySelectorAll('.request-btn');
    const closeModal = document.querySelector('.close-modal');
    const requestForm = document.getElementById('requestForm');
    const selectedServiceInput = document.getElementById('selectedService');

    // Открытие модального окна
    requestButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceName = this.getAttribute('data-service');
            selectedServiceInput.value = serviceName;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Блокируем скролл
        });
    });

    // Закрытие модального окна
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Закрытие по клику вне модального окна
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Обработка отправки формы
    requestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Собираем данные формы
        const formData = {
            service: selectedServiceInput.value,
            name: document.getElementById('userName').value,
            phone: document.getElementById('userPhone').value,
            email: document.getElementById('userEmail').value,
            message: document.getElementById('userMessage').value
        };

        // Здесь можно отправить данные на сервер
        console.log('Данные формы:', formData);
        
        // Показываем сообщение об успехе
        alert('Спасибо! Ваша заявка на услугу "' + formData.service + '" отправлена. Мы свяжемся с вами в ближайшее время.');
        
        // Закрываем модальное окно и сбрасываем форму
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        requestForm.reset();
    });

    // Плавная прокрутка к услугам при переходе с главной
    if (window.location.hash) {
        const targetElement = document.querySelector(window.location.hash);
        if (targetElement) {
            setTimeout(() => {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }, 500);
        }
    }
});
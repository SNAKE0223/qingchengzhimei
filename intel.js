 window.addEventListener('scroll', function() {
            const parallaxElements = document.querySelectorAll('.parallax-element');
            const scrollY = window.scrollY;
            
            parallaxElements.forEach(element => {
                const speed = 0.02; // 更舒缓的视差，匹配hero沉稳风格
                element.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
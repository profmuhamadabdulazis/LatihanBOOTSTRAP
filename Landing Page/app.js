window.addEventListener("scroll", function () {
            const navbar = document.querySelector(".custom-navbar");
            
            if (window.scrollY > 80) {
                navbar.classList.add("shrink");
            } else {
                navbar.classList.remove("shrink");
            }
        });
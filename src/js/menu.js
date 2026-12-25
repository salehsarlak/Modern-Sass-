/* ======================= Popup's Functions ======================= */
window.addEventListener('DOMContentLoaded', () => {

    const NavItem = document.querySelectorAll('.nav-item');
    const CurrentMenu = document.getElementById('CurrentMenu');

    NavItem.forEach((item) => {
        const targetId = item.getAttribute('data-target');
        const TargetMenu = document.getElementById(targetId);
        if (!TargetMenu) return;

        let CloseTimeout;

        const OpenMenu = () => {
            clearTimeout(CloseTimeout);
            TargetMenu.classList.remove('lg:menu-blur-hidden');
            TargetMenu.classList.add('lg:menu-blur-visible');
            TargetMenu.classList.add('pointer-events-auto');
            item.setAttribute('aria-expanded', true);
        };

        const CloseMenu = () => {
            CloseTimeout = setTimeout(() => {
                TargetMenu.classList.remove('lg:menu-blur-visible');
                TargetMenu.classList.remove('pointer-events-auto');
                TargetMenu.classList.add('lg:menu-blur-hidden');
                item.setAttribute('aria-expanded', false);
            }, 100);
        };

        item.addEventListener('mouseenter', OpenMenu);
        item.addEventListener('mouseleave', CloseMenu);
        TargetMenu.addEventListener('mouseenter', OpenMenu);
        TargetMenu.addEventListener('mouseleave', CloseMenu);
    });

    /* ======================= Mobile Menu ======================= */
    const NavButton = document.getElementById('NavButton');
    const CloseButton = document.getElementById('CloseButton');

    if (NavButton && CloseButton && CurrentMenu) {
        let IsOpen = false;

        NavButton.addEventListener('click', () => {
            if (!IsOpen) {
                CurrentMenu.classList.remove('hidden');
                IsOpen = true;
                NavButton.classList.replace('inline', 'hidden');
                CloseButton.classList.replace('hidden', 'inline');
            }
        });

        CloseButton.addEventListener('click', () => {
            if (IsOpen) {
                CurrentMenu.classList.add('hidden');
                IsOpen = false;
                NavButton.classList.replace('hidden', 'inline');
                CloseButton.classList.replace('inline', 'hidden');
            }
        });
    }

});

/* ======================= Language Menu ======================= */
window.addEventListener('DOMContentLoaded', () => {
    const LanButton = document.getElementById('LanButton');
    const LanContainer = document.getElementById('LanContainer');
    const MolanButton = document.getElementById('MolanButton');

    if (LanButton && LanContainer && MolanButton) {
        LanButton.addEventListener('click', () => {
            LanContainer.classList.remove('hidden');
        });

        MolanButton.addEventListener('click', () => {
            LanContainer.classList.remove('hidden');
        });

        window.addEventListener('click', (e) => {
            if (!LanButton.contains(e.target) && !MolanButton.contains(e.target) && !LanContainer.contains(e.target)) {
                LanContainer.classList.add('hidden');
            }
        });
    }
});

/* ======================= Device Menu ======================= */
window.addEventListener('DOMContentLoaded', () => {
    const DeviceButton = document.getElementById('DeviceButton');
    const DeviceMenu = document.getElementById('DeviceMenu');

    if (DeviceButton && DeviceMenu) {
        DeviceButton.addEventListener('click', (e) => {
            e.stopPropagation();
            DeviceMenu.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!DeviceButton.contains(e.target) && !DeviceMenu.contains(e.target)) {
                DeviceMenu.classList.remove('block');
                DeviceMenu.classList.add('hidden');
            }
        });
    }
});

/* ======================= Scroll Function ======================= */
window.addEventListener('DOMContentLoaded', () => {
    const MyHeader = document.getElementById('MyHeader');
    const MyNav = document.getElementById('MyNac');

    if (MyHeader && MyNav) {
        const HandScroll = () => {
            if (window.scrollY > 15) {
                MyHeader.classList.add('bg-black/10');
                MyHeader.classList.replace('border-transparent', 'border-white/4');
                MyNav.classList.remove('border-[2px]');
                MyNav.classList.replace('bg-white/3', 'bg-transparent');
                MyNav.classList.remove('backdrop-blur-md');
            } else {
                MyHeader.classList.remove('bg-black/10');
                MyHeader.classList.replace('border-white/4', 'border-transparent');
                MyNav.classList.add('border-[2px]');
                MyNav.classList.replace('bg-transparent', 'bg-white/3');
                MyNav.classList.add('backdrop-blur-md');
            }
        };

        HandScroll();
        window.addEventListener('scroll', HandScroll);
    }
});

/* ======================= Stack Cards ======================= */
window.addEventListener('DOMContentLoaded', () => {
    const MyCard = document.querySelectorAll('.MyCard');
    const CardNumber = document.querySelectorAll('.CardNumber');

    if (MyCard.length && CardNumber.length) {
        const HandScroll = () => {
            MyCard.forEach((card, index) => {
                const rect = card.getBoundingClientRect();
                const stickyTop = parseInt(getComputedStyle(card).top);

                if (rect.top <= stickyTop + 5) {
                    CardNumber.forEach((num, i) => {
                        if (i === index) {
                            num.classList.remove('text-[#8d8d8d]');
                            num.classList.add('text-white');
                        } else {
                            num.classList.remove('text-white');
                            num.classList.add('text-[#8d8d8d]');
                        }
                    });
                }
            });
        };

        HandScroll();
        window.addEventListener('scroll', HandScroll);
    }
});

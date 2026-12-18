/* Мобильное меню и поиск в шапке */
(function () {
	const header = document.querySelector('.header');
	const menu = document.getElementById('mobileMenu');
	if (!header || !menu) return;

	const burger = header.querySelector('.header__mobile-btn--burger');
	const searchBtn = header.querySelector('.header__mobile-btn--search');
	const searchInput = header.querySelector('.header__mobile-search .formInput');

	function setMenu(open) {
		menu.classList.toggle('is-open', open);
		document.body.classList.toggle('mobile-menu-open', open);

		if (burger) {
			burger.setAttribute('aria-expanded', open ? 'true' : 'false');
		}
	}

	// Открытие меню
	if (burger) {
		burger.addEventListener('click', function () {
			setMenu(true);
		});
	}

	// Закрытие меню: крестик и любые ссылки внутри меню
	menu.addEventListener('click', function (e) {
		const close = e.target.closest('.mobileMenu__close');
		if (close) {
			e.preventDefault();
			setMenu(false);
			return;
		}

		// Аккордеон (ссылки-переключатели)
		const toggle = e.target.closest('[data-menu-toggle]');
		if (toggle) {
			e.preventDefault();
			const item = toggle.closest('.mobileMenu__item');
			if (!item) return;
			const isOpen = item.classList.toggle('is-open');
			toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		}
	});

	// Escape закрывает меню
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && menu.classList.contains('is-open')) {
			setMenu(false);
		}
	});

	// Раскрытие поиска в мобильной шапке
	if (searchBtn) {
		searchBtn.addEventListener('click', function () {
			const isOpen = header.classList.toggle('is-search-open');
			searchBtn.classList.toggle('button--hover', isOpen);
			searchBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

			if (isOpen && searchInput) {
				searchInput.focus();
			}
		});
	}
})();

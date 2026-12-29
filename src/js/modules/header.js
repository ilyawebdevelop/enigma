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

		// Меню вложено в шапку: transform у скрытой шапки ломает fixed-позиционирование
		if (open) header.classList.remove('header--hidden');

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
				searchInput.focus({ preventScroll: true });
			}
		});
	}
})();

/* Фиксация шапки при скролле */
(function () {
	const header = document.querySelector('.header');
	if (!header) return;

	const wrapper = header.closest('.wrapper');
	const headerTop = header.querySelector('.header__top');
	const mq = window.matchMedia('(min-width: 992px)');

	const CLASS_FIXED = 'header--fixed';
	const CLASS_EXPANDED = 'header--expanded';
	const CLASS_HIDDEN = 'header--hidden';
	const MIN_DELTA = 4; // игнорируем мелкий джиттер при скролле

	let headerHeight = 0;
	let lastY = window.pageYOffset;
	let direction = 'up';
	let ticking = false;

	// Отступ под фиксированную шапку — контент не «прыгает»
	const setSpacer = (on) => {
		if (!wrapper) return;

		wrapper.style.paddingTop = on ? `${headerHeight}px` : '';
	};

	// Возврат к обычной (не фиксированной) шапке
	const resetDesktop = () => {
		header.classList.remove(CLASS_FIXED, CLASS_EXPANDED);
		setSpacer(false);
	};

	// Полная высота шапки, пока она в потоке
	const measure = () => {
		header.classList.remove(CLASS_FIXED, CLASS_EXPANDED);

		if (wrapper) wrapper.style.paddingTop = '';

		headerHeight = header.offsetHeight;

		// Высота верхней строки — для плавного схлопывания (на мобилке она скрыта, там 0)
		const topHeight = headerTop ? headerTop.scrollHeight : 0;

		if (topHeight) header.style.setProperty('--headerTopH', `${topHeight}px`);
	};

	const apply = (y) => {
		// Мобилка: скрываем при скролле вниз, показываем при скролле вверх
		if (!mq.matches) {
			resetDesktop();

			// Пока открыт поиск, шапку не скрываем: она меняет высоту,
			// браузер корректирует скролл и это ложно трактуется как скролл вниз
			const isSearchOpen = header.classList.contains('is-search-open');

			header.classList.toggle(CLASS_HIDDEN, !isSearchOpen && direction === 'down' && y > 0);

			return;
		}

		header.classList.remove(CLASS_HIDDEN);

		const isFixed = header.classList.contains(CLASS_FIXED);

		// Выходим из фиксации только в самом верху страницы:
		// там раскрытая фиксированная шапка визуально совпадает со статичной
		if (isFixed && y < 1) {
			resetDesktop();

			return;
		}

		// Шапка ещё в потоке и не прокручена за экран — ничего не меняем
		if (!isFixed && y <= headerHeight) return;

		if (!isFixed) {
			header.classList.add(CLASS_FIXED);
			setSpacer(true);
		}

		// Верхняя строка видна при скролле вверх и пока не ушли дальше высоты шапки
		header.classList.toggle(CLASS_EXPANDED, direction === 'up' || y <= headerHeight);
	};

	const onScroll = () => {
		if (ticking) return;

		ticking = true;

		window.requestAnimationFrame(() => {
			const y = window.pageYOffset;

			if (Math.abs(y - lastY) >= MIN_DELTA) {
				direction = y > lastY ? 'down' : 'up';
				lastY = y;
			}

			apply(y);

			ticking = false;
		});
	};

	// Пересчёт высоты при ресайзе и смене брейкпоинта
	let resizeTimer = null;

	const onResize = () => {
		clearTimeout(resizeTimer);

		resizeTimer = setTimeout(() => {
			measure();
			apply(window.pageYOffset);
		}, 150);
	};

	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onResize);
	mq.addEventListener('change', onResize);

	measure();
	apply(window.pageYOffset);
})();

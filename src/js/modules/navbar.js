/* Контекстное меню «Написать нам» в нижней навигации */
(function () {
	const btn = document.querySelector('.navbarModalMessBtn');
	const drop = document.querySelector('.drop-message');
	if (!btn || !drop) return;

	const close = drop.querySelector('.drop-message-close');

	function setDrop(open) {
		drop.classList.toggle('isOpen', open);
		btn.setAttribute('aria-expanded', open ? 'true' : 'false');
	}

	// Открытие / закрытие по кнопке в навбаре
	btn.addEventListener('click', function (e) {
		e.preventDefault();
		setDrop(!drop.classList.contains('isOpen'));
	});

	// Закрытие крестиком
	if (close) {
		close.addEventListener('click', function () {
			setDrop(false);
		});
	}

	// «Обратная связь»: меню закрываем после того, как fancybox откроет модалку
	drop.addEventListener('click', function (e) {
		if (!e.target.closest('[data-fancybox]')) return;

		setTimeout(function () {
			setDrop(false);
		}, 0);
	});

	// Закрытие по клику вне меню (кнопка-триггер «вне меню» не считается)
	document.addEventListener('click', function (e) {
		if (!drop.classList.contains('isOpen')) return;
		if (e.target.closest('.drop-message') || e.target.closest('.navbarModalMessBtn')) return;

		setDrop(false);
	});

	// Escape
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && drop.classList.contains('isOpen')) {
			setDrop(false);
		}
	});
})();

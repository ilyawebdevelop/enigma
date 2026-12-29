import * as flsFunctions from "./modules/functions.js";
import "./modules/header.js";
import "./modules/navbar.js";
import "./modules/jquery-3.7.1.min.js";
import { Fancybox } from "./modules/fancybox.esm.js";
import "./modules/inputmask.min.js";
import "./modules/bootstrap.bundle.min.js";

flsFunctions.isWebp();

Fancybox.bind("[data-fancybox]", {
	closeButton: false,
});

let inputs = document.querySelectorAll('input[type="tel"]');
let im = new Inputmask({
  mask: '+7 (999) 999-99-99',
  onBeforeWrite: function (event, buffer, caretPos, opts) {
    // console.log(caretPos);
    // Проверяем:
    // 1. Позиция каретки (caretPos) равна 5 (вторая цифра в "99")
    // 2. Нажата клавиша "8"
    if (caretPos === 5 && event.key === '8') {
      event.preventDefault(); // Запрещаем ввод     
      // console.log("Ввод 8 в этой позиции запрещен!");
      return {
        refreshFromBuffer: true,
        buffer: [],
        caret: 4
      };
    }
  },
  onBeforePaste: function (pastedValue, opts) {
    // Удаляем всё, кроме цифр
    var processedValue = pastedValue.replace(/\D/g, "");

    // Если первая цифра 7 или 8 и в строке 11 цифр, убираем первую
    if (processedValue.length === 11 && (processedValue[0] === '7' || processedValue[0] === '8')) {
      return processedValue.substring(1);
    }

    return pastedValue;
  }
});

im.mask(inputs);

// Import swiper
import Swiper, { Navigation, Pagination, Autoplay, Mousewheel, EffectFade, Thumbs, Scrollbar } from 'swiper';
Swiper.use([Navigation, Pagination, Autoplay, Mousewheel, EffectFade, Thumbs, Scrollbar]);

// Слайдер новостей
const newsSliders = document.querySelectorAll('.newsSlider');

newsSliders.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 3,
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			320: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			992: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
		},
	});
});

// Слайдер новостей
const newsSlidersSidebar = document.querySelectorAll('.newsSlider--sidebar');

newsSlidersSidebar.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 3,
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			320: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 20,
			},
		},
	});
});

// Слайдер направлений
const catsSlider = document.querySelectorAll('.cats-slider');

catsSlider.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 3,
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			320: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			992: {
				slidesPerView: 2,
			},
			1200: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
		},
	});
});


// Слайдер акций
const stocksSliders = document.querySelectorAll('.stocksSlider');

stocksSliders.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 4,
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			0: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			992: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
			1200: {
				slidesPerView: 4,
				spaceBetween: 20,
			},
		},
	});
});

// Слайдер Доков
const docSlider = document.querySelectorAll('.docSlider');

docSlider.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 4,
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			0: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			992: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
			1200: {
				slidesPerView: 4,
				spaceBetween: 20,
			},
		},
	});
});

// Слайдер акций в интро
const introPromoSliders = document.querySelectorAll('.intro-promo');

introPromoSliders.forEach((slider) => {
	new Swiper(slider, {
		slidesPerView: 1,
		spaceBetween: 20,
		watchOverflow: false,
		pagination: {
			el: slider.querySelector('.swiper-pagination'),
			clickable: true,
		},
		autoplay: {
			delay: 3000,
			disableOnInteraction: false,
		},
	});
});

// Слайдер before-after
const beforeAfter = document.querySelectorAll('.before-after-slider');

beforeAfter.forEach((slider) => {
	new Swiper(slider, {
		slidesPerView: 1,
		spaceBetween: 20,
		watchOverflow: false,
		pagination: {
			el: slider.querySelector('.swiper-pagination'),
			clickable: true,
		},
		navigation: {
			prevEl: slider.closest('.swiperW').querySelector('.slideNavPrev'),
			nextEl: slider.closest('.swiperW').querySelector('.slideNavNext'),
		},
	});
});

// Сравнение «до / после» (мобилка)
const beforeAfterBlocks = document.querySelectorAll('.before-after-js');

beforeAfterBlocks.forEach((block) => {
	let isDrag = false;

	const setPos = (clientX) => {
		const rect = block.getBoundingClientRect();

		if (!rect.width) return;

		const pos = ((clientX - rect.left) / rect.width) * 100;

		block.style.setProperty('--pos', `${Math.min(Math.max(pos, 0), 100)}%`);
	};

	block.addEventListener('pointerdown', (e) => {
		isDrag = true;
		block.setPointerCapture(e.pointerId);
		setPos(e.clientX);
	});

	block.addEventListener('pointermove', (e) => {
		if (!isDrag) return;

		setPos(e.clientX);
	});

	const stopDrag = () => {
		isDrag = false;
	};

	block.addEventListener('pointerup', stopDrag);
	block.addEventListener('pointercancel', stopDrag);
});


// Слайдер оборудования
const equipSliders = document.querySelectorAll('.equipSlider');

equipSliders.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 3,
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			0: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			768: {
				slidesPerView: 2,
			},
			992: {
				slidesPerView: 3,
			},
			1200: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
		},
	});
});


// Слайдер отзывов
const reviewsSliders = document.querySelectorAll('.reviewsSlider');

reviewsSliders.forEach((slider) => {
	const wrap = slider.closest('.swiperW');

	new Swiper(slider, {
		slidesPerView: 'auto',
		spaceBetween: 20,
		watchOverflow: false,
		navigation: {
			prevEl: wrap.querySelector('.slideNavPrev'),
			nextEl: wrap.querySelector('.slideNavNext'),
		},
		breakpoints: {
			0: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 16,
			},
			992: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
		},
	});
});


// Слайдер специалистов
const doctorsSliders = document.querySelectorAll('.doctorsSlider');




doctorsSliders.forEach((slider) => {
	const doctors = slider.closest('.doctors');

	const swiper = new Swiper(slider, {
		slidesPerView: 'auto',
		spaceBetween: 20,
		watchOverflow: false,
		breakpoints: {
			0: {
				slidesPerView: 'auto',
				spaceBetween: 16,
			},
			768: {
				slidesPerView: 2,
			},
			992: {
				slidesPerView: 3,
			},
			1200: {
				enabled: false,
				spaceBetween: 20,
			},
		},
	});

	if (!doctors) return;

	const moreBtn = doctors.querySelector('.doctorsMore');

	if (!moreBtn) return;

	// Загрузить ещё специалистов
	moreBtn.addEventListener('click', () => {
		// Берём количество из data-атрибута кнопки (по умолчанию 4)
		const count = parseInt(moreBtn.dataset.count, 10) || 4;

		const hiddenSlides = slider.querySelectorAll('.swiper-slide.doctorsSlideHidden');

		Array.from(hiddenSlides).slice(0, count).forEach((slide) => {
			slide.classList.remove('doctorsSlideHidden');
		});

		swiper.update();

		if (!slider.querySelector('.swiper-slide.doctorsSlideHidden')) {
			doctors.querySelector('.doctorsMoreWrap')?.remove();
		}
	});
});

// Сворачиваемый текст (универсально для подобных блоков)
const actionTextWraps = document.querySelectorAll('.actionTextWrap');

actionTextWraps.forEach((wrap) => {
	const text = wrap.querySelector('.actionText');
	const btn = wrap.querySelector('.loadMoreText');

	if (!text || !btn) return;

	const label = btn.querySelector('.button__label');
	const textClosed = label ? label.textContent : '';
	const textOpened = btn.dataset.textOpen || 'Скрыть';

	btn.addEventListener('click', () => {
		const isOpen = wrap.classList.toggle('isOpen');

		btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

		if (label) {
			label.textContent = isOpen ? textOpened : textClosed;
		}
	});
});

// Услуги: аккордион направлений, в мобилке — select (универсально для всех страниц)
const servNavAccordions = document.querySelectorAll('.servNavAccordion');

servNavAccordions.forEach((acc) => {
	const navW = acc.closest('.servNavW');
	const select = navW ? navW.querySelector('.servNavSelect') : null;

	if (!select) return;

	acc.querySelectorAll('.servNavItem').forEach((item) => {
		const btn = item.querySelector('.servNavItemBtn');
		const title = item.querySelector('.servNavItemTitle');
		const collapse = item.querySelector('.accordion-collapse');

		if (!btn || !collapse) return;

		const option = document.createElement('option');
		option.value = collapse.id;
		option.textContent = title ? title.textContent.trim() : '';
		option.dataset.href = btn.dataset.href || '';
		select.appendChild(option);

		// Ручное раскрытие пункта — синхронизируем select
		collapse.addEventListener('show.bs.collapse', () => {
			select.value = collapse.id;
		});
	});

	const openedItem = acc.querySelector('.accordion-collapse.show');

	if (openedItem) {
		select.value = openedItem.id;
	}

	select.addEventListener('change', () => {
		const option = select.selectedOptions[0];

		if (!option) return;

		// Если у пункта есть ссылка — переходим на страницу направления
		if (option.dataset.href && option.dataset.href !== '#') {
			window.location.href = option.dataset.href;
			return;
		}

		const btn = acc.querySelector(`[data-bs-target="#${option.value}"]`);

		if (btn && btn.classList.contains('collapsed')) {
			btn.click();
		}
	});
});

// Сортировка таблицы цен
const priceTables = document.querySelectorAll('.priceTable');

priceTables.forEach((table) => {
	const body = table.querySelector('.priceTableBody');
	const buttons = table.querySelectorAll('.action-sort');

	if (!body || !buttons.length) return;

	// Значение для сортировки: строка (name) или число (price), либо null
	const getValue = (row, type) => {
		if (type === 'price') {
			const num = parseFloat(String(row.dataset.price ?? '').replace(/\s+/g, '').replace(',', '.'));

			return Number.isNaN(num) ? null : num;
		}

		const name = row.dataset.name || row.children[0]?.textContent || '';

		return name.trim().toLowerCase();
	};

	const sortTable = (type, dir) => {
		const rows = Array.from(body.querySelectorAll('.priceTableRow'));

		rows.sort((a, b) => {
			const av = getValue(a, type);
			const bv = getValue(b, type);

			// Строки без значения (например, «Уточняется») — всегда в конце
			if (av === null && bv === null) return 0;
			if (av === null) return 1;
			if (bv === null) return -1;

			if (typeof av === 'string') {
				return dir === 'asc' ? av.localeCompare(bv, 'ru') : bv.localeCompare(av, 'ru');
			}

			return dir === 'asc' ? av - bv : bv - av;
		});

		rows.forEach((row) => body.appendChild(row));
	};

	buttons.forEach((btn) => {
		btn.addEventListener('click', () => {
			const type = btn.dataset.sort;
			// Повторный клик по активной кнопке меняет направление
			const dir = btn.classList.contains('active') && btn.dataset.dir !== 'desc' ? 'desc' : 'asc';

			buttons.forEach((b) => {
				b.classList.remove('active');
				delete b.dataset.dir;
			});

			btn.classList.add('active');
			btn.dataset.dir = dir;

			sortTable(type, dir);
		});
	});
});

// Фильтр прайса: выбор направления и услуги
const pricesFilters = document.querySelector('.pricesFilters');

if (pricesFilters) {
	const sections = document.querySelectorAll('.priceSect');

	// Название строки прайса
	const getRowName = (row) => (row.dataset.name || row.children[0]?.textContent || '').trim();

	// Строки прайса: все или только выбранного направления
	const getRows = (cat) => {
		const rows = [];

		sections.forEach((section) => {
			if (cat && section.dataset.cat !== cat) return;

			section.querySelectorAll('.priceTableRow').forEach((row) => rows.push(row));
		});

		return rows;
	};

	// Кастомный селект на Bootstrap dropdown
	const initPriceSelect = (root) => {
		if (!root) return null;

		const btn = root.querySelector('.priceSelectBtn');
		const label = root.querySelector('.priceSelectLabel');
		const menu = root.querySelector('.priceSelectMenu');

		if (!btn || !label || !menu) return null;

		const select = {
			btn,
			label,
			menu,
			value: '',

			// Выбранный пункт: текст на кнопке + подсветка пункта
			setValue(value, text) {
				select.value = value;
				label.textContent = text;

				menu.querySelectorAll('.priceSelectItem').forEach((item) => {
					item.classList.toggle('active', item.dataset.value === value);
				});
			},

			// Пересобрать список пунктов, первый — сброс
			fill(items, placeholder) {
				menu.innerHTML = '';

				[placeholder, ...items].forEach(({ value, text }) => {
					const li = document.createElement('li');
					const item = document.createElement('button');

					item.type = 'button';
					item.className = 'dropdown-item priceSelectItem';
					item.dataset.value = value;
					item.textContent = text;

					li.appendChild(item);
					menu.appendChild(li);
				});

				select.setValue('', placeholder.text);
			},
		};

		return select;
	};

	const catSelect = initPriceSelect(pricesFilters.querySelector('[data-price-select="cat"]'));
	const serviceSelect = initPriceSelect(pricesFilters.querySelector('[data-price-select="service"]'));

	if (catSelect && serviceSelect) {
		// Список услуг выбранного направления + сброс фильтра по услуге
		const updateServices = (cat) => {
			const names = [];

			getRows(cat).forEach((row) => {
				const name = getRowName(row);

				if (name && !names.includes(name)) names.push(name);
			});

			serviceSelect.fill(
				names.map((name) => ({ value: name, text: name })),
				{ value: '', text: 'Услуга' }
			);

			serviceSelect.btn.disabled = !cat || !names.length;
		};

		// Показ строк по выбранной услуге
		const filterRows = (service) => {
			getRows(catSelect.value).forEach((row) => {
				row.classList.toggle('d-none', Boolean(service) && getRowName(row) !== service);
			});
		};

		// Выбор направления
		catSelect.menu.addEventListener('click', (e) => {
			const item = e.target.closest('.priceSelectItem');

			if (!item) return;

			const value = item.dataset.value || '';

			catSelect.setValue(value, item.textContent.trim());

			sections.forEach((section) => {
				section.classList.toggle('d-none', Boolean(value) && section.dataset.cat !== value);
			});

			updateServices(value);
			filterRows('');
		});

		// Выбор услуги
		serviceSelect.menu.addEventListener('click', (e) => {
			const item = e.target.closest('.priceSelectItem');

			if (!item) return;

			serviceSelect.setValue(item.dataset.value || '', item.textContent.trim());
			filterRows(serviceSelect.value);
		});
	}
}

// Форма записи на прием (пошаговая модалка #modalZapis)
const zapisModal = document.querySelector('#modalZapis');

if (zapisModal) {
	const panels = Array.from(zapisModal.querySelectorAll('.modalZapisPanel'));
	const steps = Array.from(zapisModal.querySelectorAll('.modalZapisStep'));
	const stepsW = zapisModal.querySelector('.modalZapisSteps');
	const chipsW = zapisModal.querySelector('[data-zapis-chips]');
	const resetBtn = zapisModal.querySelector('[data-zapis-reset]');
	const selectMenu = zapisModal.querySelector('.modalZapisSelectMenu');
	const selectItems = Array.from(zapisModal.querySelectorAll('.modalZapisSelectItem'));

	// Переключение шагов
	const goToStep = (index) => {
		panels.forEach((panel, i) => panel.classList.toggle('modalZapisPanel--active', i === index));
		steps.forEach((step, i) => step.classList.toggle('modalZapisStep--active', i === index));

		// Скролл окна и прокручиваемых родителей модалки к началу
		window.scrollTo({ top: 0, behavior: 'smooth' });

		let parent = zapisModal;

		while (parent && parent !== document.body) {
			if (parent.scrollHeight > parent.clientHeight) parent.scrollTo({ top: 0, behavior: 'smooth' });

			parent = parent.parentElement;
		}

		// Активный шаг — к левому краю (на мобильных, где шаги скроллятся)
		const activeStep = steps[index];

		if (stepsW && activeStep && stepsW.scrollWidth > stepsW.clientWidth) {
			const paddingLeft = parseFloat(getComputedStyle(stepsW).paddingLeft) || 0;
			const offset = activeStep.getBoundingClientRect().left - stepsW.getBoundingClientRect().left + stepsW.scrollLeft - paddingLeft;

			stepsW.scrollTo({ left: Math.max(offset, 0), behavior: 'smooth' });
		}
	};

	const getActiveStep = () => panels.findIndex((panel) => panel.classList.contains('modalZapisPanel--active'));

	zapisModal.querySelectorAll('[data-zapis-next]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const index = getActiveStep();

			if (index < panels.length - 1) goToStep(index + 1);
		});
	});

	zapisModal.querySelectorAll('[data-zapis-prev]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const index = getActiveStep();

			if (index > 0) goToStep(index - 1);
		});
	});

	// Выбранные направления -> чипы
	const getSelected = () => selectItems.filter((item) => item.classList.contains('active'));

	const renderChips = () => {
		if (!chipsW) return;

		chipsW.querySelectorAll('[data-chip-value]').forEach((chip) => chip.remove());

		const selected = getSelected();

		selected.forEach((item) => {
			const chip = document.createElement('button');

			chip.type = 'button';
			chip.className = 'modalZapisChip';
			chip.dataset.chipValue = item.dataset.value;
			chip.innerHTML = `<span>${item.textContent.trim()}</span>
        <svg class="modalZapisChipIcon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 20L4 4m16 0L4 20"></path>
        </svg>`;

			chipsW.insertBefore(chip, resetBtn || null);
		});

		chipsW.classList.toggle('d-none', !selected.length);
	};

	// Мультивыбор направлений в дропдауне
	if (selectMenu) {
		selectMenu.addEventListener('click', (e) => {
			const item = e.target.closest('.modalZapisSelectItem');

			if (!item) return;

			e.stopPropagation();

			item.classList.toggle('active');

			renderChips();
		});
	}

	// Удаление чипа и сброс всего выбора
	if (chipsW) {
		chipsW.addEventListener('click', (e) => {
			const chip = e.target.closest('[data-chip-value]');

			if (chip) {
				const value = chip.dataset.chipValue;

				selectItems.forEach((item) => {
					if (item.dataset.value === value) item.classList.remove('active');
				});

				renderChips();
				return;
			}

			if (e.target.closest('[data-zapis-reset]')) {
				selectItems.forEach((item) => item.classList.remove('active'));

				renderChips();
			}
		});
	}

	// Выбор врача по клику на карточку
	zapisModal.querySelectorAll('.modalZapisDoctors .modalZapisDoctor').forEach((card) => {
		const input = card.querySelector('input[type="radio"]');

		if (!input) return;

		card.addEventListener('click', (e) => {
			if (e.target.closest('.modalZapisDoctorMore')) return;

			input.checked = true;
		});
	});

	// Выбор времени приема
	const times = Array.from(zapisModal.querySelectorAll('.modalZapisTime'));

	times.forEach((time) => {
		time.addEventListener('click', () => {
			times.forEach((item) => item.classList.remove('modalZapisTime--active'));
			time.classList.add('modalZapisTime--active');
		});
	});
}

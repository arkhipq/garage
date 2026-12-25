"use strict";

/* ===== 0. Фото ===== */
const PHOTOS = {
  // 1: 4, 26: 4,
};

/* ===== 1. Данные: 50 машин ===== */
const CURRENT_YEAR = 2026;

/* Индивидуальные комплекты комплектаций для каждой марки.
   add1=add2=add3=add4 — опции по уровням; signature добавляется в последнюю. */
const TRIM_PRESETS = [
  // 0 — Lada Granta
  { names: ["Classic", "Standard", "Comfort", "Luxe"],
    mults: [1, 1.08, 1.18, 1.30],
    adds: [
      ["Кондиционер", "Электростеклоподъёмники", "ABS и ESP", "2 подушки безопасности", "Штатная магнитола"],
      ["Подогрев передних сидений", "Бортовой компьютер", "Центральный замок с ДУ", "Обогрев зеркал"],
      ["Климат-контроль", "Датчики парковки", "Противотуманные фары", "Легкосплавные диски R15", "Мультимедиа 7″"],
      ["Обогрев лобового стекла", "Камера заднего вида", "Навигация", "Круиз-контроль"],
    ]},
  // 1 — Lada Vesta
  { names: ["Classic", "Comfort", "Image", "Luxe"],
    mults: [1, 1.10, 1.22, 1.38],
    adds: [
      ["Кондиционер", "Электростеклоподъёмники", "ABS и ESP", "2 подушки безопасности", "Штатная аудиосистема"],
      ["Климат-контроль", "Подогрев сидений и руля", "Мультимедиа 8″", "Камера заднего вида"],
      ["LED-фары", "Датчик дождя и света", "Бесключевой доступ", "Парктроники", "Легкосплавные диски R16"],
      ["Цифровая приборная панель", "Адаптивный круиз", "Кожаный руль", "Проекция на лобовое"],
    ]},
  // 2 — Lada Niva Legend
  { names: ["Classic", "Comfort", "Luxe", "Black Edition"],
    mults: [1, 1.12, 1.25, 1.40],
    adds: [
      ["Раздаточная коробка", "Блокировка межосевого дифференциала", "Понижающая передача", "ГУР"],
      ["Кондиционер", "Электростеклоподъёмники", "Подогрев сидений", "Аудиосистема"],
      ["Легкосплавные диски", "Защита днища", "Шины AT", "Рейлинги", "Противотуманки"],
      ["Чёрные матовые диски", "Расширители арок", "Мультимедиа с навигацией", "Камера заднего вида"],
    ]},
  // 3 — Lada Largus
  { names: ["Classic", "Comfort", "Luxe", "Cross"],
    mults: [1, 1.10, 1.22, 1.35],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "2 подушки безопасности"],
      ["Климат-контроль", "Подогрев сидений", "Мультимедиа 7″", "Центральный замок с ДУ"],
      ["7-местный салон", "Рейлинги", "Противотуманные фары", "Легкосплавные диски"],
      ["Клиренс 200 мм", "Внедорожный обвес", "Защита картера", "Шины AT"],
    ]},
  // 4 — УАЗ
  { names: ["Оптимум", "Комфорт", "Экспедиция", "Премиум"],
    mults: [1, 1.15, 1.32, 1.55],
    adds: [
      ["Раздатка с электроприводом", "ABS и ESP", "2 подушки безопасности", "Кондиционер"],
      ["Мультимедиа 9″", "Подогрев сидений", "Круиз-контроль", "Камера заднего вида"],
      ["Блокировка заднего дифференциала", "Шины BF Goodrich AT", "Силовые бампера", "Лебёдка", "Шноркель"],
      ["Кожаный салон", "Аудио Bose", "Адаптивный свет", "Панорамная крыша"],
    ]},
  // 5 — Москвич
  { names: ["Base", "Active", "Comfort", "Premium"],
    mults: [1, 1.12, 1.28, 1.45],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 10,25″"],
      ["Климат-контроль", "Подогрев сидений и руля", "Камера заднего вида", "Датчик дождя"],
      ["Панорамная крыша", "Адаптивный круиз", "LED-фары", "Легкосплавные диски R18"],
      ["Вентиляция сидений", "Аудио Sony", "Проекция на лобовое", "Камеры 360°"],
    ]},
  // 6 — Renault
  { names: ["Authentique", "Expression", "Privilege", "Intens"],
    mults: [1, 1.10, 1.25, 1.40],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Центральный замок"],
      ["Мультимедиа 7″", "Противотуманные фары", "Круиз-контроль", "Подогрев сидений"],
      ["Климат-контроль", "Датчики парковки", "LED-фары", "Легкосплавные диски R17"],
      ["Навигация", "Камера заднего вида", "Бесключевой доступ", "Кожаный руль"],
    ]},
  // 7 — Skoda
  { names: ["Active", "Ambition", "Style", "Sportline"],
    mults: [1, 1.12, 1.28, 1.48],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Штатная аудиосистема"],
      ["Климат-контроль", "Подогрев сидений", "Мультимедиа 8″", "Датчики парковки"],
      ["Адаптивная подвеска DCC", "LED-фары", "Навигация", "Легкосплавные диски R18"],
      ["Спортивная подвеска", "Спортивные сиденья", "Чёрный декор", "Адаптивный круиз"],
    ]},
  // 8 — Volkswagen
  { names: ["Trendline", "Comfortline", "Highline", "R-Line"],
    mults: [1, 1.15, 1.32, 1.55],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "Круиз-контроль", "Датчики парковки"],
      ["Digital Cockpit", "LED-фары Matrix", "Адаптивный круиз", "Навигация Discover Pro"],
      ["Пакет R-Line", "Спортивные сиденья", "Адаптивная подвеска", "Панорамная крыша"],
    ]},
  // 9 — Kia (седаны)
  { names: ["Classic", "Comfort", "Luxe", "GT-Line"],
    mults: [1, 1.10, 1.25, 1.42],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений и руля", "Камера заднего вида", "Круиз-контроль"],
      ["Вентиляция сидений", "LED-фары", "Аудио Harman Kardon", "Бесключевой доступ"],
      ["Пакет GT-Line", "Спортивные сиденья", "Адаптивный круиз", "Панорамная крыша"],
    ]},
  // 10 — Kia (кроссоверы)
  { names: ["Classic", "Comfort", "Luxe", "Prestige"],
    mults: [1, 1.12, 1.30, 1.50],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений и руля", "Камера 360°", "Адаптивный круиз"],
      ["Изогнутый дисплей", "LED-фары", "Аудио Harman Kardon", "Проекция на лобовое"],
      ["Панорамная крыша", "Вентиляция сидений", "Электропривод багажника", "Матричные фары"],
    ]},
  // 11 — Hyundai (седаны)
  { names: ["Start", "Active", "Comfort", "High-Tech"],
    mults: [1, 1.08, 1.20, 1.38],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Штатная аудиосистема"],
      ["Климат-контроль", "Подогрев сидений и руля", "Камера заднего вида", "Мультимедиа 8″"],
      ["LED-фары", "Адаптивный круиз", "Навигация", "Бесключевой доступ"],
      ["Двойной экран 10,25″", "Проекция на лобовое", "Аудио Bose", "Вентиляция сидений"],
    ]},
  // 12 — Hyundai (кроссоверы)
  { names: ["Start", "Active", "Comfort", "Limited"],
    mults: [1, 1.12, 1.30, 1.52],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений и руля", "Камера 360°", "Адаптивный круиз"],
      ["Пиксельные LED-фары", "Проекция на лобовое", "Аудио Bose", "Навигация"],
      ["Панорамная крыша", "Вентиляция сидений", "Электропривод багажника", "Цифровое зеркало"],
    ]},
  // 13 — Genesis
  { names: ["Luxury", "Premium", "Elite", "Ultimate"],
    mults: [1, 1.15, 1.32, 1.55],
    adds: [
      ["Кожаный салон", "Климат-контроль", "Подогрев и вентиляция сидений", "Мультимедиа 12,3″"],
      ["Аудио Lexicon", "Адаптивная подвеска", "Матричные LED-фары", "Панорамная крыша"],
      ["Массаж передних сидений", "Проекция на лобовое", "Ароматизация салона", "Камеры 360°"],
      ["Шумоподавление", "Задние кресла-реклайнеры", "Массаж задних сидений", "Холодильник"],
    ]},
  // 14 — Toyota (седаны)
  { names: ["Standard", "Comfort", "Elegance", "Prestige"],
    mults: [1, 1.10, 1.25, 1.45],
    adds: [
      ["Кондиционер", "ABS и ESP", "Комплекс TSS", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "Адаптивный круиз", "Камера заднего вида"],
      ["LED-фары", "Навигация", "Аудио JBL", "Бесключевой доступ"],
      ["Панорамная крыша", "Вентиляция сидений", "Проекция на лобовое", "Адаптивная подвеска"],
    ]},
  // 15 — Toyota (кроссоверы)
  { names: ["Standard", "Comfort", "Elegance", "Prestige"],
    mults: [1, 1.12, 1.30, 1.55],
    adds: [
      ["Кондиционер", "ABS и ESP", "Комплекс TSS", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "Адаптивный круиз", "Multi-Terrain Select"],
      ["LED-фары", "Навигация", "Аудио JBL", "Камера 360°"],
      ["Панорамная крыша", "Вентиляция сидений", "Проекция на лобовое", "Адаптивная подвеска"],
    ]},
  // 16 — Lexus (седаны)
  { names: ["Base", "Executive", "Luxury", "F Sport"],
    mults: [1, 1.18, 1.40, 1.60],
    adds: [
      ["Кожаный салон", "Климат-контроль", "Комплекс Lexus Safety System+", "Мультимедиа 12,3″"],
      ["Аудио Mark Levinson", "Адаптивная подвеска", "Матричные LED-фары", "Панорамная крыша"],
      ["Массаж передних сидений", "Проекция на лобовое", "Ароматизация салона", "Задний климат"],
      ["Пакет F Sport", "Спортивная подвеска", "Карбоновые вставки", "Спортивные сиденья"],
    ]},
  // 17 — Lexus (кроссоверы)
  { names: ["Base", "Executive", "Luxury", "F Sport"],
    mults: [1, 1.18, 1.40, 1.60],
    adds: [
      ["Кожаный салон", "Климат-контроль", "Комплекс Lexus Safety System+", "Мультимедиа 12,3″"],
      ["Аудио Mark Levinson", "Адаптивная подвеска", "Матричные LED-фары", "Панорамная крыша"],
      ["Массаж передних сидений", "Проекция на лобовое", "Ароматизация салона", "Задний климат"],
      ["Пакет F Sport", "Спортивная подвеска", "Карбоновые вставки", "21″ диски"],
    ]},
  // 18 — Mazda
  { names: ["Drive", "Active", "Supreme", "Exclusive"],
    mults: [1, 1.12, 1.28, 1.48],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "Адаптивный круиз", "Камера заднего вида"],
      ["Адаптивные LED-фары", "Аудио Bose", "Кожа Nappa", "Проекция на лобовое"],
      ["Подвеска Bilstein", "Панорамная крыша", "Вентиляция сидений", "Матричные фары"],
    ]},
  // 19 — Nissan
  { names: ["XE", "SE", "LE", "Tekna"],
    mults: [1, 1.10, 1.25, 1.45],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "Камера заднего вида", "Адаптивный круиз"],
      ["LED-фары", "Навигация", "Аудио Bose", "Камеры 360°"],
      ["Проекция на лобовое", "Вентиляция сидений", "ProPilot", "Панорамная крыша"],
    ]},
  // 20 — Mitsubishi
  { names: ["Instyle", "Intense", "Ultimate", "S Edition"],
    mults: [1, 1.12, 1.30, 1.52],
    adds: [
      ["Кондиционер", "ABS и ESP", "Электростеклоподъёмники", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "Адаптивный круиз", "Камера заднего вида"],
      ["Полный привод S-AWC", "LED-фары", "Навигация", "Аудио Rockford Fosgate"],
      ["Панорамная крыша", "Вентиляция сидений", "Проекция на лобовое", "Спортивный обвес"],
    ]},
  // 21 — Subaru
  { names: ["Base", "Comfort", "Premium", "Limited"],
    mults: [1, 1.12, 1.30, 1.50],
    adds: [
      ["Кондиционер", "ABS и ESP", "Симметричный полный привод", "Мультимедиа 8″"],
      ["Климат-контроль", "Подогрев сидений", "EyeSight", "Адаптивный круиз"],
      ["LED-фары", "Навигация", "Аудио Harman Kardon", "X-Mode"],
      ["Панорамная крыша", "Вентиляция сидений", "Проекция на лобовое", "Кожа Nappa"],
    ]},
];

const CARS = [
  { id: 1,  brand: "Lada", model: "Granta",          year: 2024, price: 1100000, power: 90,  gearbox: "МКПП",    drive: "передний", accel: 12.2, body: "sedan", cls: "budget",  trimSet: 0,  signature: "Обогрев лобового стекла", desc: "Самая доступная новая машина России: простой салон, дешёвые запчасти и обслуживание, идеальна как первый автомобиль." },
  { id: 2,  brand: "Lada", model: "Granta Cross",    year: 2024, price: 1250000, power: 90,  gearbox: "МКПП",    drive: "передний", accel: 12.8, body: "wagon", cls: "budget",  trimSet: 0,  signature: "Клиренс 198 мм и обвес", desc: "Приподнятая версия Гранты с защитным обвесом и клиренсом почти 20 см — для дачных дорог и бордюров." },
  { id: 3,  brand: "Lada", model: "Granta лифтбек",  year: 2024, price: 1200000, power: 90,  gearbox: "МКПП",    drive: "передний", accel: 12.4, body: "hatch", cls: "budget",  trimSet: 0,  signature: "Практичный кузов лифтбек", desc: "Гранта с кузовом лифтбек: багажник как у универсала, силуэт как у седана." },
  { id: 4,  brand: "Lada", model: "Vesta",           year: 2024, price: 1850000, power: 122, gearbox: "вариатор", drive: "передний", accel: 11.0, body: "sedan", cls: "mass",    trimSet: 1,  signature: "Цифровая приборная панель", desc: "Флагман АВТОВАЗа: просторный салон, современная мультимедиа и достойная управляемость за свои деньги." },
  { id: 5,  brand: "Lada", model: "Vesta SW",        year: 2024, price: 2000000, power: 122, gearbox: "вариатор", drive: "передний", accel: 11.3, body: "wagon", cls: "mass",    trimSet: 1,  signature: "Рейлинги и органайзер багажника", desc: "Универсал с огромным багажником и органайзерами — семейный и дачный вариант Весты." },
  { id: 6,  brand: "Lada", model: "Vesta SW Cross",  year: 2024, price: 2150000, power: 122, gearbox: "вариатор", drive: "передний", accel: 11.5, body: "wagon", cls: "mass",    trimSet: 1,  signature: "Клиренс 203 мм и внедорожный обвес", desc: "Внедорожный универсал: клиренс 203 мм, обвес и подогревы — для регионов с плохими дорогами." },
  { id: 7,  brand: "Lada", model: "Iskra",           year: 2025, price: 1600000, power: 106, gearbox: "МКПП",    drive: "передний", accel: 11.7, body: "sedan", cls: "mass",    trimSet: 0,  signature: "Сервисы Яндекса в мультимедиа", desc: "Новая бюджетная модель АВТОВАЗа 2025 года, промежуточное звено между Грантой и Вестой." },
  { id: 8,  brand: "Lada", model: "Aura",            year: 2025, price: 2600000, power: 122, gearbox: "вариатор", drive: "передний", accel: 10.8, body: "sedan", cls: "mass",    trimSet: 1,  signature: "Удлинённая база и диван-лаунж", desc: "Удлинённая представительская Веста для такси-бизнеса и корпоративных парков." },
  { id: 9,  brand: "Lada", model: "Niva Legend",     year: 2024, price: 1100000, power: 83,  gearbox: "МКПП",    drive: "полный",   accel: 19.0, body: "suv",   cls: "budget",  trimSet: 2,  signature: "Блокировка межосевого дифференциала", desc: "Легендарный компактный внедорожник с честным полным приводом и понижайкой, не боится грязи." },
  { id: 10, brand: "Lada", model: "Niva Travel",     year: 2024, price: 1350000, power: 80,  gearbox: "МКПП",    drive: "полный",   accel: 18.5, body: "suv",   cls: "budget",  trimSet: 2,  signature: "Внедорожная геометрия и защита днища", desc: "Современная версия Нивы: тот же внедорожный характер, но более цивильный кузов." },
  { id: 11, brand: "Lada", model: "Largus",          year: 2024, price: 1700000, power: 90,  gearbox: "МКПП",    drive: "передний", accel: 13.8, body: "wagon", cls: "mass",    trimSet: 3,  signature: "Трансформируемый салон на 7 мест", desc: "Практичный универсал-работяга: до семи мест и распашные двери багажника." },
  { id: 12, brand: "Lada", model: "Largus Cross",    year: 2024, price: 1850000, power: 90,  gearbox: "МКПП",    drive: "передний", accel: 14.0, body: "wagon", cls: "mass",    trimSet: 3,  signature: "Клиренс 200 мм и рейлинги", desc: "Largus с увеличенным клиренсом и защитным обвесом — фургон для просёлков." },
  { id: 13, brand: "УАЗ", model: "Патриот",          year: 2024, price: 1900000, power: 150, gearbox: "МКПП",    drive: "полный",   accel: 14.0, body: "suv",   cls: "mass",    trimSet: 4,  signature: "Блокировка заднего дифференциала", desc: "Рамный внедорожник для настоящего бездорожья: понижайка, блокировки, просторный салон." },
  { id: 14, brand: "УАЗ", model: "Хантер",           year: 2024, price: 1600000, power: 135, gearbox: "МКПП",    drive: "полный",   accel: 16.0, body: "suv",   cls: "budget",  trimSet: 4,  signature: "Съёмный мягкий верх", desc: "Аскетичный внедорожник с армейскими корнями: минимум электроники, максимум проходимости." },
  { id: 15, brand: "УАЗ", model: "Пикап",            year: 2024, price: 1750000, power: 150, gearbox: "МКПП",    drive: "полный",   accel: 14.5, body: "suv",   cls: "mass",    trimSet: 4,  signature: "Грузовая платформа с кунгом", desc: "Грузопассажирская версия Патриота с платформой под кунг или груз." },
  { id: 16, brand: "Москвич", model: "3",            year: 2024, price: 2100000, power: 136, gearbox: "вариатор", drive: "передний", accel: 10.8, body: "suv",   cls: "mass",    trimSet: 5,  signature: "Панорамная крыша", desc: "Возрождённая марка: городской кроссовер на платформе JAC с современным салоном." },
  { id: 17, brand: "Москвич", model: "6",            year: 2024, price: 2500000, power: 136, gearbox: "вариатор", drive: "передний", accel: 10.2, body: "hatch", cls: "mass",    trimSet: 5,  signature: "Бескаркасные двери и кузов лифтбек", desc: "Лифтбек среднего класса с богатым оснащением за разумные деньги." },
  { id: 18, brand: "Renault", model: "Duster",       year: 2021, price: 2000000, power: 114, gearbox: "МКПП",    drive: "полный",   accel: 12.9, body: "suv",   cls: "mass",    trimSet: 6,  signature: "Внедорожный режим 4WD Lock", desc: "Народный кроссовер с надёжной простой конструкцией и честным полным приводом." },
  { id: 19, brand: "Renault", model: "Arkana",       year: 2021, price: 2200000, power: 150, gearbox: "вариатор", drive: "полный",   accel: 10.3, body: "suv",   cls: "mass",    trimSet: 6,  signature: "Купеобразный силуэт и клиренс 205 мм", desc: "Купе-кроссовер с высоким клиренсом и эффектным силуэтом." },
  { id: 20, brand: "Renault", model: "Logan",        year: 2021, price: 1500000, power: 113, gearbox: "вариатор", drive: "передний", accel: 11.9, body: "sedan", cls: "budget",  trimSet: 6,  signature: "Усиленная подвеска для плохих дорог", desc: "Неубиваемый бюджетник с огромным багажником и подвеской для любых дорог." },
  { id: 21, brand: "Skoda", model: "Octavia",        year: 2021, price: 2400000, power: 150, gearbox: "АКПП",    drive: "передний", accel: 8.9,  body: "hatch", cls: "mass",    trimSet: 7,  signature: "Адаптивная подвеска DCC", desc: "Лифтбек гольф-класса с багажником как у универсала и немецкой эргономикой." },
  { id: 22, brand: "Skoda", model: "Kodiaq",         year: 2021, price: 3300000, power: 150, gearbox: "робот",   drive: "полный",   accel: 9.8,  body: "suv",   cls: "mass",    trimSet: 7,  signature: "Третий ряд сидений", desc: "Семейный семиместный кроссовер с практичностью во всём." },
  { id: 23, brand: "Volkswagen", model: "Tiguan",    year: 2022, price: 3600000, power: 150, gearbox: "робот",   drive: "полный",   accel: 9.2,  body: "suv",   cls: "mass",    trimSet: 8,  signature: "Цифровая панель Digital Cockpit", desc: "Бестселлер среди европейских кроссоверов: баланс комфорта, технологий и ликвидности." },
  { id: 24, brand: "Volkswagen", model: "Touareg",   year: 2022, price: 7500000, power: 249, gearbox: "АКПП",    drive: "полный",   accel: 6.8,  body: "suv",   cls: "premium", trimSet: 8,  signature: "Пневмоподвеска и матричные фары", desc: "Флагманский внедорожник Volkswagen с пневмоподвеской и роскошным салоном." },
  { id: 25, brand: "Volkswagen", model: "Passat",    year: 2021, price: 3000000, power: 150, gearbox: "робот",   drive: "передний", accel: 8.7,  body: "sedan", cls: "mass",    trimSet: 8,  signature: "Пакет R-Line и адаптивный круиз", desc: "Классический бизнес-седан для дальних поездок." },
  { id: 26, brand: "Kia", model: "Rio",              year: 2021, price: 1700000, power: 100, gearbox: "АКПП",    drive: "передний", accel: 12.2, body: "sedan", cls: "mass",    trimSet: 9,  signature: "Вентиляция передних сидений", desc: "Одна из самых популярных иномарок России: надёжна, ликвидна, дешёвая в содержании." },
  { id: 27, brand: "Kia", model: "K5",               year: 2021, price: 2900000, power: 150, gearbox: "АКПП",    drive: "передний", accel: 9.4,  body: "sedan", cls: "mass",    trimSet: 9,  signature: "Панорамная крыша и аудио Bose", desc: "Стильный бизнес-седан с богатой комплектацией и панорамной крышей." },
  { id: 28, brand: "Kia", model: "Sportage",         year: 2022, price: 3300000, power: 150, gearbox: "АКПП",    drive: "полный",   accel: 10.3, body: "suv",   cls: "mass",    trimSet: 10, signature: "Изогнутый дисплей и камеры 360°", desc: "Кроссовер с футуристичным салоном и изогнутым дисплеем." },
  { id: 29, brand: "Kia", model: "Sorento",          year: 2021, price: 4000000, power: 180, gearbox: "АКПП",    drive: "полный",   accel: 9.8,  body: "suv",   cls: "premium", trimSet: 10, signature: "Капитанские кресла второго ряда", desc: "Крупный семейный кроссовер вплоть до семи мест." },
  { id: 30, brand: "Hyundai", model: "Solaris",      year: 2021, price: 1600000, power: 123, gearbox: "АКПП",    drive: "передний", accel: 11.3, body: "sedan", cls: "mass",    trimSet: 11, signature: "Подогрев руля и лобового стекла", desc: "Простой и надёжный седан для города и такси." },
  { id: 31, brand: "Hyundai", model: "Elantra",      year: 2021, price: 2300000, power: 128, gearbox: "АКПП",    drive: "передний", accel: 10.9, body: "sedan", cls: "mass",    trimSet: 11, signature: "Двойной экран 10,25″", desc: "Дерзкий дизайн и цифровая приборка в компактном седане." },
  { id: 32, brand: "Hyundai", model: "Sonata",       year: 2021, price: 2900000, power: 150, gearbox: "АКПП",    drive: "передний", accel: 9.4,  body: "sedan", cls: "mass",    trimSet: 11, signature: "Проекция на лобовое и Bose", desc: "Комфортный бизнес-седан с тихим салоном." },
  { id: 33, brand: "Hyundai", model: "Creta",        year: 2022, price: 2400000, power: 150, gearbox: "АКПП",    drive: "полный",   accel: 10.7, body: "suv",   cls: "mass",    trimSet: 12, signature: "Выбор режимов движения 4WD", desc: "Компактный кроссовер-бестселлер с высоким клиренсом." },
  { id: 34, brand: "Hyundai", model: "Tucson",       year: 2022, price: 3400000, power: 150, gearbox: "АКПП",    drive: "полный",   accel: 10.4, body: "suv",   cls: "mass",    trimSet: 12, signature: "Пиксельные LED-фары", desc: "Технологичный кроссовер с пиксельными фарами и просторным салоном." },
  { id: 35, brand: "Hyundai", model: "Santa Fe",     year: 2021, price: 4200000, power: 180, gearbox: "АКПП",    drive: "полный",   accel: 9.8,  body: "suv",   cls: "premium", trimSet: 12, signature: "Цифровое зеркало заднего вида", desc: "Большой кроссовер для семьи с премиальным оснащением." },
  { id: 36, brand: "Genesis", model: "G80",          year: 2022, price: 6500000, power: 249, gearbox: "АКПП",    drive: "полный",   accel: 6.9,  body: "sedan", cls: "premium", trimSet: 13, signature: "Аудио Lexicon и шумоподавление", desc: "Корейский ответ немецкой премиальной классике: тишина, материалы, сервис." },
  { id: 37, brand: "Genesis", model: "GV80",         year: 2022, price: 8000000, power: 249, gearbox: "АКПП",    drive: "полный",   accel: 7.3,  body: "suv",   cls: "premium", trimSet: 13, signature: "Подвеска со сканером дороги", desc: "Флагманский кроссовер Genesis с подвеской, сканирующей дорогу." },
  { id: 38, brand: "Toyota", model: "Corolla",       year: 2021, price: 2400000, power: 122, gearbox: "вариатор", drive: "передний", accel: 11.0, body: "sedan", cls: "mass",    trimSet: 14, signature: "Комплекс безопасности TSS", desc: "Эталон надёжности: миллионы владельцев и минимальные потери стоимости." },
  { id: 39, brand: "Toyota", model: "Camry",         year: 2021, price: 3800000, power: 181, gearbox: "АКПП",    drive: "передний", accel: 8.7,  body: "sedan", cls: "mass",    trimSet: 14, signature: "Премиум-аудио JBL", desc: "Легендарный бизнес-седан: комфорт, ликвидность, огромный ресурс." },
  { id: 40, brand: "Toyota", model: "RAV4",          year: 2022, price: 3900000, power: 149, gearbox: "вариатор", drive: "полный",   accel: 10.3, body: "suv",   cls: "mass",    trimSet: 15, signature: "Внедорожные режимы Multi-Terrain", desc: "Самый продаваемый кроссовер мира: практичность и надёжность." },
  { id: 41, brand: "Toyota", model: "Land Cruiser 300", year: 2022, price: 11000000, power: 415, gearbox: "АКПП", drive: "полный",   accel: 6.7,  body: "suv",   cls: "luxury",  trimSet: 15, signature: "Блокировки и понижающая передача", desc: "Флагманский рамный внедорожник: статус, ресурс и проходимость." },
  { id: 42, brand: "Lexus", model: "ES",             year: 2022, price: 6000000, power: 200, gearbox: "АКПП",    drive: "передний", accel: 9.1,  body: "sedan", cls: "premium", trimSet: 16, signature: "Пакет F Sport и Mark Levinson", desc: "Представительский седан с плавным ходом и салоном-лаунжем." },
  { id: 43, brand: "Lexus", model: "RX",             year: 2022, price: 8500000, power: 249, gearbox: "АКПП",    drive: "полный",   accel: 7.7,  body: "suv",   cls: "premium", trimSet: 17, signature: "Проекция и адаптивная подвеска", desc: "Комфортный премиальный кроссовер для города и трассы." },
  { id: 44, brand: "Lexus", model: "LX",             year: 2022, price: 13000000, power: 415, gearbox: "АКПП",   drive: "полный",   accel: 6.9,  body: "suv",   cls: "luxury",  trimSet: 17, signature: "Гидроподвеска AHC и Mark Levinson", desc: "Люксовый внедорожник с гидроподвеской и турбо-V6." },
  { id: 45, brand: "Mazda", model: "CX-5",           year: 2021, price: 3200000, power: 150, gearbox: "АКПП",    drive: "полный",   accel: 10.6, body: "suv",   cls: "mass",    trimSet: 18, signature: "Адаптивные фары и Bose", desc: "Кроссовер с драйверским характером и премиальным салоном за разумные деньги." },
  { id: 46, brand: "Mazda", model: "MX-5",           year: 2019, price: 3300000, power: 131, gearbox: "МКПП",    drive: "задний",   accel: 8.3,  body: "coupe", cls: "mass",    trimSet: 18, signature: "Спортивная подвеска Bilstein", desc: "Лёгкий родстер для удовольствия от вождения: задний привод и механика." },
  { id: 47, brand: "Nissan", model: "Qashqai",       year: 2021, price: 2700000, power: 144, gearbox: "вариатор", drive: "полный",   accel: 10.5, body: "suv",   cls: "mass",    trimSet: 19, signature: "Проекция на лобовое 10,8″", desc: "Пионер класса компактных кроссоверов, сбалансированный и экономичный." },
  { id: 48, brand: "Nissan", model: "X-Trail",       year: 2021, price: 3100000, power: 144, gearbox: "вариатор", drive: "полный",   accel: 11.0, body: "suv",   cls: "mass",    trimSet: 19, signature: "Интеллектуальный полный привод 4x4-i", desc: "Семейный кроссовер с просторным салоном и умным полным приводом." },
  { id: 49, brand: "Mitsubishi", model: "Outlander", year: 2021, price: 2900000, power: 146, gearbox: "вариатор", drive: "полный",   accel: 11.2, body: "suv",   cls: "mass",    trimSet: 20, signature: "Система полного привода S-AWC", desc: "Просторный кроссовер с фирменным полным приводом S-AWC." },
  { id: 50, brand: "Subaru", model: "Forester",      year: 2021, price: 3400000, power: 150, gearbox: "вариатор", drive: "полный",   accel: 10.6, body: "suv",   cls: "mass",    trimSet: 21, signature: "Симметричный полный привод и X-Mode", desc: "Кроссовер с симметричным полным приводом и отличной обзорностью." },
];

/* Сборка комплектаций для каждой машины */
function buildTrims(car) {
  const p = TRIM_PRESETS[car.trimSet] || TRIM_PRESETS[0];
  const cumulative = [];
  return p.names.map((name, i) => {
    cumulative.push(...p.adds[i]);
    const features = [...cumulative];
    if (i === p.names.length - 1) features.push(car.signature);
    return {
      name,
      price: Math.round((car.price * p.mults[i]) / 10000) * 10000,
      features,
    };
  });
}
for (const car of CARS) car.trims = buildTrims(car);

const BODY_TYPES = {
  sedan: { label: "Седан",     img: "assets/img/sedan.svg" },
  hatch: { label: "Хэтчбек",   img: "assets/img/hatch.svg" },
  wagon: { label: "Универсал", img: "assets/img/wagon.svg" },
  suv:   { label: "Кроссовер", img: "assets/img/suv.svg" },
  coupe: { label: "Купе",      img: "assets/img/coupe.svg" },
};

const CLASSES = {
  budget:  { label: "Бюджетные" },
  mass:    { label: "Массовые" },
  premium: { label: "Премиум" },
  luxury:  { label: "Люкс" },
  ev:      { label: "Электро и гибриды" },
};

function usedPrice(car) {
  const age = Math.max(0, CURRENT_YEAR - car.year);
  const factor = Math.max(0.4, 1 - 0.1 * age);
  return Math.round((car.price * factor) / 10000) * 10000;
}

const MAX_COMPARE = 10;
const REDUCE_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== 2. Утилиты и состояние ===== */
const $ = (sel) => document.querySelector(sel);
const formatPrice = (n) => n.toLocaleString("ru-RU") + " ₽";
const plural = (n, forms) => {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
};
const clampTrim = (t) => (Number.isInteger(t) && t >= 0 && t < (car) => car.trims.length) ? t : 0;

function loadGarage() {
  try {
    const raw = JSON.parse(localStorage.getItem("garage") || "[]");
    const map = new Map();
    if (!Array.isArray(raw)) return map;
    for (const item of raw) {
      if (typeof item === "number" && CARS.some((c) => c.id === item)) map.set(item, 0);
      else if (Array.isArray(item) && item.length === 2 && CARS.some((c) => c.id === item[0])) map.set(item[0], Number(item[1]));
    }
    return map;
  } catch (e) { return new Map(); }
}
function loadTrims() {
  try {
    const raw = JSON.parse(localStorage.getItem("garage-trims") || "[]");
    const map = new Map();
    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (Array.isArray(item) && item.length === 2 && CARS.some((c) => c.id === item[0])) map.set(item[0], Number(item[1]));
      }
    }
    return map;
  } catch (e) { return new Map(); }
}
function loadCompare() {
  try {
    const raw = JSON.parse(localStorage.getItem("compare") || "[]");
    const set = new Set();
    if (Array.isArray(raw)) for (const id of raw) if (CARS.some((c) => c.id === id)) set.add(id);
    return set;
  } catch (e) { return new Set(); }
}
const garage = loadGarage();
const trimChoice = loadTrims();
const compare = loadCompare();

function saveGarage() { try { localStorage.setItem("garage", JSON.stringify([...garage])); } catch (e) {} }
function saveTrims() { try { localStorage.setItem("garage-trims", JSON.stringify([...trimChoice])); } catch (e) {} }
function saveCompare() { try { localStorage.setItem("compare", JSON.stringify([...compare])); } catch (e) {} }
const getTrimIndex = (car) => {
  const idx = trimChoice.get(car.id);
  return Number.isInteger(idx) && idx >= 0 && idx < car.trims.length ? idx : 0;
};
const getTrim = (car) => car.trims[getTrimIndex(car)];

function createCarImage(car, extraClass) {
  const img = document.createElement("img");
  const fallback = BODY_TYPES[car.body].img;
  const hasPhoto = Boolean(PHOTOS[car.id]);
  img.src = hasPhoto ? `assets/img/cars/${car.id}-1.webp` : fallback;
  if (hasPhoto) img.classList.add("is-photo");
  if (extraClass) img.classList.add(extraClass);
  img.alt = `${car.brand} ${car.model} — ${BODY_TYPES[car.body].label.toLowerCase()}`;
  img.width = 320; img.height = 160;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    if (img.dataset.fb) return;
    img.dataset.fb = "1";
    img.classList.remove("is-photo");
    img.src = fallback;
  });
  return img;
}

function createGallery(car, mode) {
  const count = PHOTOS[car.id] | 0;
  const box = document.createElement("div");
  box.className = "gallery" + (mode === "big" ? " gallery--big" : "");
  const track = document.createElement("div");
  track.className = "gallery__track";
  track.tabIndex = 0;
  track.setAttribute("aria-label", `Фотографии: ${car.brand} ${car.model}`);
  const slides = [];
  if (count > 0) {
    for (let n = 1; n <= count; n++) {
      const slide = document.createElement(mode === "big" ? "div" : "a");
      slide.className = "gallery__slide";
      if (mode !== "big") { slide.href = `car.html?id=${car.id}`; slide.tabIndex = -1; }
      const img = document.createElement("img");
      img.src = `assets/img/cars/${car.id}-${n}.webp`;
      img.alt = `${car.brand} ${car.model}, фото ${n} из ${count}`;
      img.width = 640; img.height = 320;
      img.loading = "lazy";
      img.classList.add("is-photo");
      img.addEventListener("error", () => {
        if (img.dataset.fb) return;
        img.dataset.fb = "1";
        img.classList.remove("is-photo");
        img.src = BODY_TYPES[car.body].img;
      });
      slide.append(img);
      track.append(slide);
      slides.push(slide);
    }
  } else {
    const slide = document.createElement("div");
    slide.className = "gallery__slide";
    slide.append(createCarImage(car));
    track.append(slide);
    slides.push(slide);
    box.classList.add("gallery--single");
  }
  box.append(track);
  if (slides.length > 1) {
    const dots = document.createElement("div");
    dots.className = "gallery__dots";
    slides.forEach((s, i) => {
      const dot = document.createElement("button");
      dot.type = "button"; dot.className = "gallery__dot";
      dot.setAttribute("aria-label", `Фото ${i + 1}`);
      dot.addEventListener("click", (e) => { e.preventDefault(); go(i); });
      dots.append(dot);
    });
    const slideWidth = () => track.clientWidth;
    const current = () => Math.round(track.scrollLeft / Math.max(1, slideWidth()));
    const go = (i) => { track.scrollLeft = i * slideWidth(); setActive(i); };
    const setActive = (i) => [...dots.children].forEach((d, j) => d.classList.toggle("is-active", j === i));
    const prev = document.createElement("button");
    prev.type = "button"; prev.className = "gallery__btn gallery__btn--prev";
    prev.setAttribute("aria-label", "Предыдущее фото"); prev.textContent = "‹";
    prev.addEventListener("click", (e) => { e.preventDefault(); go((current() - 1 + slides.length) % slides.length); });
    const next = document.createElement("button");
    next.type = "button"; next.className = "gallery__btn gallery__btn--next";
    next.setAttribute("aria-label", "Следующее фото"); next.textContent = "›";
    next.addEventListener("click", (e) => { e.preventDefault(); go((current() + 1) % slides.length); });
    track.addEventListener("scroll", () => requestAnimationFrame(() => setActive(current())));
    setActive(0);
    box.append(prev, next, dots);
  }
  return box;
}

function createTrimBadge(index, name) {
  const badge = document.createElement("span");
  badge.className = `trim-badge trim-lv${index % 4}`;
  badge.textContent = name;
  return badge;
}

const toast = $("#toast");
let toastTimer = null;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

/* ===== 3. Тема и меню ===== */
const themeBtn = $("#theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  try { localStorage.setItem("theme", theme); } catch (e) {}
}
themeBtn.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
applyTheme(document.documentElement.dataset.theme || "light");

const burger = $("#burger");
const nav = $("#site-nav");
function setMenu(open) {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); }
});

function updateNavCounts() {
  for (const el of document.querySelectorAll(".js-garage-count")) el.textContent = String(garage.size);
  for (const el of document.querySelectorAll(".js-compare-count")) el.textContent = String(compare.size);
}

/* ===== 4. Кнопки гаража/сравнения ===== */
function updateGarageButton(btn, id) {
  const inGarage = garage.has(id);
  btn.setAttribute("aria-pressed", String(inGarage));
  btn.textContent = inGarage ? "В гараже ✓" : "В гараж";
}
function updateCompareButton(btn, id) {
  const inCompare = compare.has(id);
  btn.setAttribute("aria-pressed", String(inCompare));
  btn.textContent = inCompare ? "✓ В сравнении" : "⇄ Сравнить";
}
function updateAllButtons() {
  for (const btn of document.querySelectorAll("[data-id]")) updateGarageButton(btn, Number(btn.dataset.id));
  for (const btn of document.querySelectorAll("[data-compare-id]")) updateCompareButton(btn, Number(btn.dataset.compareId));
}

function toggleGarage(id) {
  if (garage.has(id)) { garage.delete(id); }
  else { const car = CARS.find((c) => c.id === id); garage.set(id, getTrimIndex(car)); }
  saveGarage(); syncUI();
}
function toggleCompare(id) {
  if (compare.has(id)) { compare.delete(id); }
  else if (compare.size >= MAX_COMPARE) {
    showToast(`Можно сравнивать не больше ${MAX_COMPARE} машин`);
    const inner = $("#compare-inner"); if (inner) inner.classList.add("shake"); return;
  } else compare.add(id);
  saveCompare(); syncUI();
}

/* ===== 5. Оснащение ===== */
function renderEquipList(listEl, car, trim) {
  listEl.replaceChildren(...trim.features.map((feature) => {
    const li = document.createElement("li");
    const mark = document.createElement("span");
    mark.setAttribute("aria-hidden", "true");
    if (feature === car.signature) { li.className = "equip__sig"; mark.textContent = "★"; }
    else { mark.className = "equip__check"; mark.textContent = "✓"; }
    li.append(mark, document.createTextNode(feature));
    return li;
  }));
}

/* ===== 6. Каталог ===== */
const grid = $("#catalog-grid");
if (grid) {
  const countEl = $("#catalog-count");
  const emptyEl = $("#catalog-empty");
  const searchInput = $("#filter-search");
  const brandSelect = $("#filter-brand");
  const bodySelect = $("#filter-body");
  const classSelect = $("#filter-class");
  const sortSelect = $("#filter-sort");
  const filtersForm = $("#filters");

  for (const brand of [...new Set(CARS.map((c) => c.brand))].sort((a, b) => a.localeCompare(b, "ru"))) brandSelect.append(new Option(brand, brand));
  for (const [value, info] of Object.entries(BODY_TYPES)) bodySelect.append(new Option(info.label, value));
  for (const [value, info] of Object.entries(CLASSES)) classSelect.append(new Option(info.label, value));

  function getFilteredCars() {
    const q = searchInput.value.trim().toLowerCase();
    const brand = brandSelect.value, body = bodySelect.value, cls = classSelect.value;
    const list = CARS.filter((c) =>
      `${c.brand} ${c.model}`.toLowerCase().includes(q) &&
      (!brand || c.brand === brand) && (!body || c.body === body) && (!cls || c.cls === cls)
    );
    const sorters = {
      "price-asc":  (a, b) => getTrim(a).price - getTrim(b).price,
      "price-desc": (a, b) => getTrim(b).price - getTrim(a).price,
      "year-desc":  (a, b) => b.year - a.year,
      "power-desc": (a, b) => b.power - a.power,
    };
    return list.sort(sorters[sortSelect.value] || sorters["price-asc"]);
  }

  function createCard(car, index) {
    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--i", Math.min(index, 12));
    card.append(createGallery(car, "card"));

    const main = document.createElement("a");
    main.className = "card__main";
    main.href = `car.html?id=${car.id}`;
    main.setAttribute("aria-label", `Подробнее: ${car.brand} ${car.model}`);
    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = `${car.brand} ${car.model}`;
    const tags = document.createElement("p");
    tags.className = "card__tags";
    for (const text of [String(car.year), BODY_TYPES[car.body].label, CLASSES[car.cls].label, `#${car.id}`]) {
      const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = text; tags.append(tag);
    }
    main.append(title, tags);

    const trims = document.createElement("fieldset");
    trims.className = "trims";
    const legend = document.createElement("legend");
    legend.className = "sr-only"; legend.textContent = `Комплектация ${car.brand} ${car.model}`;
    trims.append(legend);
    const current = getTrimIndex(car);
    car.trims.forEach((trim, i) => {
      const label = document.createElement("label");
      label.className = `trim trim-lv${i % 4}`;
      const input = document.createElement("input");
      input.type = "radio"; input.className = "sr-only";
      input.name = `trim-${car.id}`; input.value = String(i); input.checked = i === current;
      const pill = document.createElement("span");
      pill.className = "trim__pill"; pill.textContent = trim.name;
      label.append(input, pill);
      trims.append(label);
    });

    const specs = document.createElement("dl");
    specs.className = "card__specs";
    for (const [name, value] of [
      ["Мощность", `${car.power} л.с.`], ["Коробка", car.gearbox],
      ["Привод", car.drive], ["0–100 км/ч", `${car.accel.toFixed(1)} с`],
    ]) {
      const row = document.createElement("div");
      const dt = document.createElement("dt"); dt.textContent = name;
      const dd = document.createElement("dd"); dd.textContent = value;
      row.append(dt, dd); specs.append(row);
    }

    const equip = document.createElement("details");
    equip.className = "equip";
    const equipSummary = document.createElement("summary");
    const equipCount = document.createElement("span");
    equipSummary.append(document.createTextNode("Оснащение · "), equipCount);
    const equipList = document.createElement("ul"); equipList.className = "equip__list";
    equip.append(equipSummary, equipList);

    const price = document.createElement("p");
    price.className = "card__price";
    price.addEventListener("animationend", () => price.classList.remove("price-pop"));
    const used = document.createElement("p");
    used.className = "card__used";

    function refreshTrim() {
      const trim = getTrim(car);
      price.textContent = formatPrice(trim.price);
      used.textContent = `Б/у от ~${formatPrice(usedPrice(car))}`;
      equipCount.textContent = `${trim.features.length} ${plural(trim.features.length, ["опция", "опции", "опций"])}`;
      renderEquipList(equipList, car, trim);
    }
    refreshTrim();

    trims.addEventListener("change", (e) => {
      const idx = Number(e.target.value);
      trimChoice.set(car.id, idx);
      saveTrims();
      refreshTrim();
      price.classList.add("price-pop");
      if (garage.has(car.id)) { garage.set(car.id, idx); saveGarage(); }
      syncUI();
    });

    const actions = document.createElement("div");
    actions.className = "card__actions";
    const garageBtn = document.createElement("button");
    garageBtn.type = "button"; garageBtn.className = "btn btn--ghost"; garageBtn.dataset.id = car.id;
    garageBtn.addEventListener("click", () => toggleGarage(car.id));
    const compareBtn = document.createElement("button");
    compareBtn.type = "button"; compareBtn.className = "btn btn--ghost"; compareBtn.dataset.compareId = car.id;
    compareBtn.addEventListener("click", () => toggleCompare(car.id));
    actions.append(garageBtn, compareBtn);

    card.append(main, trims, specs, equip, price, used, actions);
    return card;
  }

  window.renderCatalog = function () {
    const list = getFilteredCars();
    grid.replaceChildren(...list.map((car, i) => createCard(car, i)));
    countEl.textContent = `Найдено: ${list.length}`;
    emptyEl.hidden = list.length > 0;
    updateAllButtons();
  };

  searchInput.addEventListener("input", window.renderCatalog);
  filtersForm.addEventListener("change", window.renderCatalog);
  filtersForm.addEventListener("submit", (e) => e.preventDefault());
  filtersForm.addEventListener("reset", () => requestAnimationFrame(window.renderCatalog));

  const navLinks = [...nav.querySelectorAll('.nav__link[href^="index.html#"], .nav__link[href^="#"]')];
  const spy = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) {
        for (const link of navLinks) link.classList.toggle("is-active", link.hash === `#${en.target.id}`);
      }
    }
  }, { rootMargin: "-40% 0px -55% 0px" });
  for (const id of ["catalog", "garage", "testdrive"]) spy.observe(document.getElementById(id));
}

/* ===== 7. Гараж ===== */
const garageList = $("#garage-list");
if (garageList) {
  const garageEmpty = $("#garage-empty");
  const garageTotal = $("#garage-total");
  const garageClear = $("#garage-clear");

  window.renderGarage = function () {
    const cars = CARS.filter((c) => garage.has(c.id));
    garageList.replaceChildren(...cars.map((car) => {
      const trimIndex = garage.get(car.id);
      const trim = car.trims[trimIndex];
      const li = document.createElement("li"); li.className = "garage__item";
      const name = document.createElement("span"); name.className = "garage__name";
      const link = document.createElement("a");
      link.href = `car.html?id=${car.id}`;
      link.textContent = `${car.brand} ${car.model} (${car.year})`;
      name.append(link);
      const price = document.createElement("span");
      price.className = "garage__price";
      price.textContent = formatPrice(trim.price);
      const remove = document.createElement("button");
      remove.type = "button"; remove.className = "garage__remove"; remove.textContent = "Убрать";
      remove.setAttribute("aria-label", `Убрать ${car.brand} ${car.model} из гаража`);
      remove.addEventListener("click", () => {
        toggleGarage(car.id);
        const next = garageList.querySelector(".garage__remove");
        (next || $("#garage-title")).focus();
      });
      li.append(name, createTrimBadge(trimIndex, trim.name), price, remove);
      return li;
    }));
    const total = cars.reduce((sum, c) => sum + c.trims[garage.get(c.id)].price, 0);
    garageEmpty.hidden = cars.length > 0;
    garageTotal.hidden = cars.length === 0;
    garageClear.hidden = cars.length === 0;
    garageTotal.textContent = `Машин: ${cars.length} · Итого: ${formatPrice(total)}`;
  };

  garageClear.addEventListener("click", () => {
    garage.clear(); saveGarage(); syncUI(); $("#garage-title").focus();
  });
}

/* ===== 8. Форма тест-драйва ===== */
const form = $("#booking-form");
if (form) {
  const result = $("#booking-result");
  const summary = $("#booking-summary");
  const comment = $("#bk-comment");
  const commentCount = $("#comment-count");
  const modelSelect = $("#bk-model");
  const trimSelect = $("#bk-trim");
  const dateInput = $("#bk-date");

  for (const car of CARS) modelSelect.append(new Option(`${car.brand} ${car.model} (${car.year})`, String(car.id)));

  function fillTrimOptions() {
    const car = CARS.find((c) => String(c.id) === modelSelect.value);
    trimSelect.replaceChildren(new Option("— сначала выберите модель —", ""));
    if (!car) return;
    car.trims.forEach((trim, i) => trimSelect.append(new Option(`${trim.name} — ${formatPrice(trim.price)}`, String(i))));
    trimSelect.value = String(getTrimIndex(car));
  }
  modelSelect.addEventListener("change", fillTrimOptions);

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().slice(0, 10);

  function updateCommentCount() { commentCount.textContent = `${comment.value.length} / 200`; }
  comment.addEventListener("input", updateCommentCount);
  updateCommentCount();

  function customMessage(el) {
    const v = el.validity;
    if (el.id === "bk-name" && el.value.trim() === "") return "Введите имя: одни пробелы не подойдут";
    if (v.valueMissing) {
      if (el.type === "checkbox") return "Без согласия заявку отправить нельзя";
      if (el.id === "bk-model") return "Выберите модель из каталога";
      if (el.id === "bk-trim") return "Выберите комплектацию";
      return "Заполните это поле";
    }
    if (v.typeMismatch && el.type === "email") return "Похоже, в адресе ошибка: нужен формат name@mail.ru";
    if (v.patternMismatch) return "Телефон в формате +7XXXXXXXXXX или 8XXXXXXXXXX";
    if (v.rangeUnderflow) return "Дата не может быть в прошлом";
    if (v.tooLong) return "Слишком длинный текст";
    return "";
  }
  function setError(el, message) {
    el.setCustomValidity(message);
    const err = document.getElementById(el.getAttribute("aria-describedby"));
    if (err) err.textContent = message;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;
    for (const el of form.querySelectorAll("input, select, textarea")) {
      setError(el, "");
      const message = customMessage(el);
      if (message !== "" || !el.checkValidity()) { setError(el, message || el.validationMessage); firstInvalid ??= el; }
    }
    if (firstInvalid) { result.hidden = true; firstInvalid.reportValidity(); firstInvalid.focus(); return; }
    const car = CARS.find((c) => String(c.id) === modelSelect.value);
    const trim = car ? car.trims[Number(trimSelect.value)] : null;
    summary.textContent =
      `Имя: ${$("#bk-name").value.trim()}\nТелефон: ${$("#bk-phone").value}\nПочта: ${$("#bk-email").value}\n` +
      `Модель: ${car ? `${car.brand} ${car.model}` : "—"}\nКомплектация: ${trim ? `${trim.name} · ${formatPrice(trim.price)}` : "—"}\n` +
      `Дата: ${dateInput.value}\nКомментарий: ${comment.value.trim() || "нет"}`;
    result.hidden = false;
  });

  function clearFieldState(e) {
    const el = e.target;
    if (el.matches("input, select, textarea")) { setError(el, ""); result.hidden = true; }
  }
  form.addEventListener("input", clearFieldState);
  form.addEventListener("change", clearFieldState);
}

/* ===== 9. Панель сравнения ===== */
const compareBar = $("#compare-bar");
function renderCompareBar() {
  if (!compareBar) return;
  const cars = [...compare].map((id) => CARS.find((c) => c.id === id));
  compareBar.hidden = cars.length === 0;
  document.body.classList.toggle("has-compare", cars.length > 0);
  for (const el of document.querySelectorAll(".js-compare-count-text")) el.textContent = `${cars.length} / ${MAX_COMPARE}`;
  const chips = $("#compare-chips");
  chips.replaceChildren(...cars.map((car) => {
    const chip = document.createElement("div"); chip.className = "chip";
    chip.append(createCarImage(car, "chip__img"));
    const name = document.createElement("a");
    name.className = "chip__name"; name.href = `car.html?id=${car.id}`;
    name.style.color = "inherit"; name.style.textDecoration = "none";
    name.textContent = `${car.brand} ${car.model}`;
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "chip__remove"; remove.textContent = "✕";
    remove.setAttribute("aria-label", `Убрать ${car.brand} ${car.model} из сравнения`);
    remove.addEventListener("click", () => {
      toggleCompare(car.id);
      if (compare.size === 0) { const t = $("#catalog-title"); if (t) t.focus(); return; }
      const next = chips.querySelector(".chip__remove");
      (next || $("#compare-clear")).focus();
    });
    chip.append(name, remove);
    return chip;
  }));
}
if (compareBar) {
  $("#compare-inner").addEventListener("animationend", () => $("#compare-inner").classList.remove("shake"));
  $("#compare-clear").addEventListener("click", () => {
    compare.clear(); saveCompare(); syncUI();
    showToast("Сравнение очищено"); $("#catalog-title").focus();
  });
}

/* ===== 10. Таблица сравнения ===== */
const COMPARE_ROWS = [
  { label: "Комплектация",    get: (c, t) => t.name,            fmt: (v) => v },
  { label: "Цена новой",      get: (c, t) => t.price,           fmt: formatPrice, best: "min" },
  { label: "Цена б/у",        get: (c) => usedPrice(c),         fmt: formatPrice, best: "min" },
  { label: "Год выпуска",     get: (c) => c.year,               fmt: String,      best: "max" },
  { label: "Кузов",           get: (c) => BODY_TYPES[c.body].label, fmt: (v) => v },
  { label: "Класс",           get: (c) => CLASSES[c.cls].label, fmt: (v) => v },
  { label: "Мощность, л.с.",  get: (c) => c.power,              fmt: String,      best: "max" },
  { label: "Коробка",         get: (c) => c.gearbox,            fmt: (v) => v },
  { label: "Привод",          get: (c) => c.drive,              fmt: (v) => v },
  { label: "Разгон 0–100, с", get: (c) => c.accel,              fmt: (v) => v.toFixed(1), best: "min" },
  { label: "Опций, шт.",      get: (c, t) => t.features.length, fmt: String,      best: "max" },
];

function buildCompareTable(wrap) {
  const cars = [...compare].map((id) => CARS.find((c) => c.id === id));
  const trims = cars.map((car) => getTrim(car));
  const table = document.createElement("table");
  table.className = "compare-table";
  const caption = document.createElement("caption");
  caption.className = "sr-only";
  caption.textContent = "Сравнение характеристик и оснащения выбранных автомобилей";
  table.append(caption);

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const paramTh = document.createElement("th");
  paramTh.className = "col-param"; paramTh.scope = "col";
  const paramSr = document.createElement("span");
  paramSr.className = "sr-only"; paramSr.textContent = "Параметр";
  paramTh.append(paramSr);
  headRow.append(paramTh);

  cars.forEach((car, i) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.append(createCarImage(car, "compare-table__img"));
    const name = document.createElement("div");
    name.className = "compare-table__name"; name.textContent = `${car.brand} ${car.model}`;
    th.append(name, createTrimBadge(getTrimIndex(car), trims[i].name));
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "col-remove"; remove.textContent = "✕ убрать";
    remove.setAttribute("aria-label", `Убрать ${car.brand} ${car.model} из сравнения`);
    remove.addEventListener("click", () => {
      toggleCompare(car.id);
      const next = wrap.querySelector(".col-remove"); if (next) next.focus();
    });
    th.append(remove);
    headRow.append(th);
  });
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement("tbody");
  for (const row of COMPARE_ROWS) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row"; th.textContent = row.label;
    tr.append(th);
    const values = cars.map((car, i) => row.get(car, trims[i]));
    let target = null;
    if (row.best && new Set(values).size > 1) target = row.best === "min" ? Math.min(...values) : Math.max(...values);
    for (const value of values) {
      const td = document.createElement("td");
      td.textContent = row.fmt(value);
      if (target !== null && value === target) {
        td.classList.add("is-best");
        const star = document.createElement("span");
        star.className = "star"; star.setAttribute("aria-hidden", "true"); star.textContent = " ★";
        const sr = document.createElement("span");
        sr.className = "sr-only"; sr.textContent = " — лучшее значение";
        td.append(star, sr);
      }
      tr.append(td);
    }
    tbody.append(tr);
  }

  const featureRows = [];
  for (const car of cars) {
    const trim = getTrim(car);
    for (const feature of trim.features) if (!featureRows.includes(feature)) featureRows.push(feature);
  }

  const sectionRow = document.createElement("tr");
  sectionRow.className = "row-section";
  const sectionTh = document.createElement("th");
  sectionTh.colSpan = cars.length + 1; sectionTh.textContent = "Оснащение";
  sectionRow.append(sectionTh);
  tbody.append(sectionRow);

  for (const feature of featureRows) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row"; th.textContent = feature;
    tr.append(th);
    for (const trim of trims) {
      const td = document.createElement("td");
      const has = trim.features.includes(feature);
      td.className = has ? "feat-yes" : "feat-no";
      td.textContent = has ? "✓" : "—";
      const sr = document.createElement("span");
      sr.className = "sr-only"; sr.textContent = has ? " есть" : " нет";
      td.append(sr);
      tr.append(td);
    }
    tbody.append(tr);
  }
  table.append(tbody);
  wrap.replaceChildren(table);
}

/* ===== 11. Страница сравнения ===== */
const comparePageWrap = $("#compare-page-wrap");
if (comparePageWrap) {
  window.renderComparePage = function () {
    const empty = $("#compare-page-empty");
    const has = compare.size >= 2;
    empty.hidden = compare.size !== 0;
    comparePageWrap.hidden = !has;
    if (!has) return;
    const chips = $("#compare-page-chips");
    const cars = [...compare].map((id) => CARS.find((c) => c.id === id));
    chips.replaceChildren(...cars.map((car) => {
      const chip = document.createElement("div"); chip.className = "chip";
      chip.append(createCarImage(car, "chip__img"));
      const name = document.createElement("a");
      name.className = "chip__name"; name.href = `car.html?id=${car.id}`;
      name.style.color = "inherit"; name.style.textDecoration = "none";
      name.textContent = `${car.brand} ${car.model}`;
      const remove = document.createElement("button");
      remove.type = "button"; remove.className = "chip__remove"; remove.textContent = "✕";
      remove.setAttribute("aria-label", `Убрать ${car.brand} ${car.model} из сравнения`);
      remove.addEventListener("click", () => toggleCompare(car.id));
      chip.append(name, remove);
      return chip;
    }));
    buildCompareTable($("#compare-page-table"));
  };
  $("#compare-page-clear").addEventListener("click", () => {
    compare.clear(); saveCompare(); syncUI(); showToast("Сравнение очищено");
  });
}

/* ===== 12. Страница машины ===== */
const carPage = $("#car-page");
if (carPage) {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const car = CARS.find((c) => c.id === id);
  if (!car) {
    carPage.hidden = true;
    $("#car-notfound").hidden = false;
  } else {
    carPage.hidden = false;
    document.title = `${car.brand} ${car.model} — Автокаталог «Гараж»`;
    $("#car-img").append(createGallery(car, "big"));
    $("#car-title").textContent = `${car.brand} ${car.model}`;
    const tags = $("#car-tags");
    for (const text of [String(car.year), BODY_TYPES[car.body].label, CLASSES[car.cls].label, `#${car.id}`]) {
      const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = text; tags.append(tag);
    }
    $("#car-desc").textContent = car.desc;
    $("#car-used").textContent = `~${formatPrice(usedPrice(car))}`;

    const priceEl = $("#car-price");
    const equipCount = $("#car-equip-count");
    const equipList = $("#car-equip-list");
    function refreshTrim() {
      const trim = getTrim(car);
      priceEl.textContent = formatPrice(trim.price);
      equipCount.textContent = `${trim.features.length} ${plural(trim.features.length, ["опция", "опции", "опций"])}`;
      renderEquipList(equipList, car, trim);
    }

    const trimsBox = $("#car-trims");
    const fieldset = document.createElement("fieldset");
    fieldset.className = "trims";
    const legend = document.createElement("legend");
    legend.className = "sr-only"; legend.textContent = "Комплектация";
    fieldset.append(legend);
    car.trims.forEach((trim, i) => {
      const label = document.createElement("label");
      label.className = `trim trim-lv${i % 4}`;
      const input = document.createElement("input");
      input.type = "radio"; input.className = "sr-only";
      input.name = "car-trim"; input.value = String(i); input.checked = i === getTrimIndex(car);
      const pill = document.createElement("span");
      pill.className = "trim__pill"; pill.textContent = trim.name;
      label.append(input, pill);
      fieldset.append(label);
    });
    fieldset.addEventListener("change", (e) => {
      const idx = Number(e.target.value);
      trimChoice.set(car.id, idx);
      saveTrims();
      refreshTrim();
      priceEl.classList.add("price-pop");
      if (garage.has(car.id)) { garage.set(car.id, idx); saveGarage(); }
      syncUI();
    });
    trimsBox.append(fieldset);
    refreshTrim();
    priceEl.addEventListener("animationend", () => priceEl.classList.remove("price-pop"));

    const specs = $("#car-specs");
    for (const [name, value] of [
      ["Мощность", `${car.power} л.с.`], ["Коробка", car.gearbox], ["Привод", car.drive],
      ["0–100 км/ч", `${car.accel.toFixed(1)} с`], ["Класс", CLASSES[car.cls].label], ["Кузов", BODY_TYPES[car.body].label],
    ]) {
      const row = document.createElement("div");
      const dt = document.createElement("dt"); dt.textContent = name;
      const dd = document.createElement("dd"); dd.textContent = value;
      row.append(dt, dd); specs.append(row);
    }

    const garageBtn = $("#car-garage-btn");
    garageBtn.dataset.id = car.id;
    garageBtn.addEventListener("click", () => toggleGarage(car.id));
    const compareBtn = $("#car-compare-btn");
    compareBtn.dataset.compareId = car.id;
    compareBtn.addEventListener("click", () => toggleCompare(car.id));
  }
}

/* ===== 13. Синхронизация ===== */
function syncUI() {
  updateNavCounts();
  updateAllButtons();
  renderCompareBar();
  if (window.renderGarage) window.renderGarage();
  if (window.renderComparePage) window.renderComparePage();
}

/* ===== 14. Инициализация ===== */
updateNavCounts();
updateAllButtons();
if (window.renderCatalog) {
  window.renderCatalog();
  $("#stat-cars").textContent = CARS.length;
  $("#stat-brands").textContent = new Set(CARS.map((c) => c.brand)).size;
  $("#stat-bodies").textContent = new Set(CARS.map((c) => c.body)).size;
  $("#stat-trims").textContent = CARS.reduce((sum, c) => sum + c.trims.length, 0);
}
if (window.renderGarage) window.renderGarage();
if (window.renderComparePage) window.renderComparePage();
renderCompareBar();

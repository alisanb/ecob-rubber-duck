const upsellConfig = {
    // Target recipient email address for FormSubmit
    emailRecipient: "alisanbakir1@gmail.com",
    
    // Localized Strings (Internationalization)
    i18n: {
        az: {
            title: "Sifarişiniz təsdiqləndi!",
            successTitle: "Sifarişiniz qəbul olundu!",
            successDesc: "Müraciətiniz uğurla daxil oldu. Operatorumuz qısa zamanda sizinlə əlaqə saxlayacaq.",
            backBtn: "Əsas səhifəyə qayıt",
            
            upsellSectionTitle: "XÜSUSİ TƏKLİF: BİRLİKDƏ DAHA SƏRFƏLİ!",
            upsellSectionDesc: "Aşağıdakı məhsulları tək kliklə 60%-dək xüsusi endirimlə sifarişinizə əlavə edə bilərsiniz.",
            
            addToOrderBtn: "+ Sifarişə əlavə et",
            addedText: "✓ Əlavə olundu",
            addingText: "Əlavə edilir...",
            
            currency: "AZN",
            
            // Email fields and subject
            subjectLine: "SİFARİŞƏ ƏLAVƏ (AZE) — {name} ({phone})",
            emailHeaderTitle: "Sifarişə Əlavə Edilmiş Məhsul",
            clientNameLabel: "Müştəri Adı",
            clientPhoneLabel: "Əlaqə Telefonu",
            productsLabel: "Seçilmiş Məhsul",
            totalLabel: "Məbləğ",
            
            // Footer
            footerCompany: "EcoBeauty LLC",
            footerPhone: "TEL: +99477 602-23-22",
            footerPolicyText: "Məxfilik siyasəti"
        },
        ru: {
            title: "Заказ успешно оформлен!",
            successTitle: "Заказ успешно оформлен!",
            successDesc: "Ваша заявка принята. Наш менеджер свяжется с вами в ближайшее время.",
            backBtn: "Вернуться на сайт",
            
            upsellSectionTitle: "СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ (Скидки до 60%)",
            upsellSectionDesc: "Добавьте эти полезные товары к вашему текущему заказу в один клик без повторного ввода данных!",
            
            addToOrderBtn: "+ Добавить к заказу",
            addedText: "✓ Добавлено",
            addingText: "Добавление...",
            
            currency: "AZN",
            
            // Email fields and subject
            subjectLine: "ДОП-ЗАКАЗ (RU) — {name} ({phone})",
            emailHeaderTitle: "Дополнительные товары к заказу",
            clientNameLabel: "Имя клиента",
            clientPhoneLabel: "Телефон клиента",
            productsLabel: "Выбранный товар",
            totalLabel: "Сумма",
            
            // Footer
            footerCompany: "EcoBeauty LLC",
            footerPhone: "ТЕЛ: +99477 602-23-22",
            footerPolicyText: "Политика конфиденциальности"
        }
    },
    
    // Product List (Fixed Unique IDs)
    products: [
        {
            id: "upsell_organiser",
            names: {
                az: "Qatlanan parça qutu",
                ru: "Складной тканевый короб"
            },
            descriptions: {
                az: "İdeal nizam və estetik görünüş!",
                ru: "Идеальный порядок в вашем доме!"
            },
            price: 18,
            oldPrice: 36,
            discount: "-50%",
            images: [
                "images/upsell_801.webp",
                "images/upsell_802.webp",
                "images/upsell_803.webp",
                "images/upsell_804.webp"
            ]
        },
        {
            
            id: "upsell_shampoo_bar",
            names: {
                az: "Saç tökülməsinə qarşı təbii bərk sabun-şampun",
                ru: "Натуральное твердое мыло-шампунь против выпадения и для активного роста волос"
            },
            descriptions: {
                az: "",
                ru: ""
            },
            price: 12,
            oldPrice: 26,
            discount: "-60%",
            images: [
                "images/upsell_701.webp",
                "images/upsell_702.webp",
                "images/upsell_703.webp",
                "images/upsell_704.webp"
            ]
        },
        {
            id: "upsell_hose_nozzle",
            names: {
                az: "Yüksək təzyiqli şlanq ucluğu",
                ru: "Насадка высокого давления на шланг"
            },
            descriptions: {
                az: "Avtomobil və həyəti rahat təmizləmək üçün güclü su şırnağı təmin edən dözümlü ucluq.",
                ru: "Превращает обычный шланг в мощный водомет для быстрой мойки авто и участка."
            },
            price: 4,
            oldPrice: 10,
            discount: "-60%",
            images: [
                "images/upsell_101.webp",
                "images/upsell_102.webp",
                "images/upsell_103.webp",
                "images/upsell_104.webp"
            ]
        },
        {
            id: "upsell_foot_pumice",
            names: {
                az: "Elektrikli daban təmizləyən pilka",
                ru: "Электрическая пемза для ног"
            },
            descriptions: {
                az: "Dabanlardakı cod dərini tez və ağrısız hamarlayan rahat aparat.",
                ru: "Бережно и быстро удаляет огрубевшую кожу, делая пятки гладкими за считанные минуты."
            },
            price: 10,
            oldPrice: 22,
            discount: "-60%",
            images: [
                "images/upsell_201.webp",
                "images/upsell_202.webp",
                "images/upsell_203.webp",
                "images/upsell_204.webp"
            ]
        },
        {
            id: "upsell_fly_trap_auto",
            names: {
                az: "Avtomatik milçək tələsi",
                ru: "Автоматическая вращающаяся ловушка для мух"
            },
            descriptions: {
                az: "Milçəkləri aldadıcı yemlə cəlb edərək səssizcə konteynerə yığan effektiv cihaz.",
                ru: "Бесшумно приманивает и затягивает мух в закрытый контейнер без химии и запаха."
            },
            price: 15,
            oldPrice: 36,
            discount: "-60%",
            images: [
                "images/upsell_301.webp",
                "images/upsell_302.webp",
                "images/upsell_303.webp",
                "images/upsell_304.webp"
            ]
        },
        {
            id: "upsell_uv_lamp",
            names: {
                az: "UF ağcaqanad qovan fənər-lampa",
                ru: "УФ лампа-уничтожитель комаров"
            },
            descriptions: {
                az: "Bütün uçan həşəratları UV işığı ilə cəlb edib elektrik toru ilə məhv edən lampa.",
                ru: "Привлекает комаров и мошек мягким УФ-светом и мгновенно уничтожает их током."
            },
            price: 9,
            oldPrice: 20,
            discount: "-60%",
            images: [
                "images/upsell_401.webp",
                "images/upsell_402.webp",
                "images/upsell_403.webp",
                "images/upsell_404.webp"
            ]
        },
        {
            id: "upsell_solar_camera_light",
            names: {
                az: "Kamera görünüşlü günəş enerjili LED projektor",
                ru: "Уличный прожектор-муляж камеры на солнечной батарее"
            },
            descriptions: {
                az: "Hərəkət sensorlu parlaq LED işıqlandırma və realist kamera dizaynı ilə qoruma.",
                ru: "Яркое освещение с датчиком движения и эффективное отпугивание посторонних."
            },
            price: 15,
            oldPrice: 36,
            discount: "-60%",
            images: [
                "images/upsell_601.webp",
                "images/upsell_602.webp",
                "images/upsell_603.webp",
                "images/upsell_604.webp"
            ]
        },
        {
            id: "upsell_wireless_nasos",
            names: {
                az: "Simsiz avtomobil kompressoru",
                ru: "Портативный беспроводной автокомпрессор"
            },
            descriptions: {
                az: "",
                ru: ""
            },
            price: 15,
            oldPrice: 36,
            discount: "-60%",
            images: [
                "images/upsell_901.webp",
                "images/upsell_902.webp",
                "images/upsell_903.webp",
                "images/upsell_904.webp"
            ]
        }
    ]
};
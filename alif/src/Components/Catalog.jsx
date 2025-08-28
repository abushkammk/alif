import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Data for the catalog with translation KEYS for ALL categories
const catalogData = {
    "smartfony_i_gadzhety": {
        "smartfony_i_telefony": ["smartfony_apple", "smartfony_tecno", "smartfony_xiaomi", "smartfony_vivo", "smartfony_honor", "smartfony_samsung", "drugie_smartfony", "knopochnye_telefony", "radiotelefony"],
        "vse_naushniki": ["naushniki", "naushniki_true_wireless", "nakladnye_i_polnorazmernye_naushniki"],
        "gadzhety": ["ochki_virtualnoy_realnosti", "umnye_ochki", "tovary_dlya_bloga"],
        "aksessuary_dlya_telefonov": ["chekhly_dlya_smartfonov", "chekhly_dlya_iphone", "zaryadnye_ustroystva", "styokla_i_plyonki"],
        "soputstvuyushchie_tovary": ["batareyki_i_akkumulyatory", "kabeli", "vneshnie_akkumulyatory"],
        "chasy_i_aksessuary": ["smart_chasy", "naruchnye_chasy", "fitnes_braslety", "detskie_umnye_chasy", "remeshki_dlya_chasov"],
        "fotoapparaty_i_videokamery": ["fotobumaga", "ekshen_kamery"]
    },
    "noutbuki_i_kompyutery": {
        "noutbuki": ["vse_noutbuki", "igrovye_noutbuki", "noutbuki_transformer", "ultrabuki", "podstavki_dlya_noutbukov", "chekhly_dlya_noutbukov", "ryukzaki_i_sumki", "aksessuary_dlya_noutbuka"],
        "kompyutery_i_monitory": ["kompyutery", "monitory", "sistemnye_bloki", "igrovye_sistemnye_bloki", "monobloki"],
        "setevoe_oborudovanie": ["perekhodniki_adaptery", "wi_fi_routery", "wi_fi_usiliteli", "wi_fi_adaptery", "kommutatory", "marshrutizator"],
        "printery_i_mfu": ["printery", "laminatory", "skanery", "mfu"],
        "komplektuyushchie_pk": ["vnutrennie_zhestkie_diski_i_ssd", "korpusa", "bloki_pitaniya", "operativnaya_pamyat", "videokarty"],
        "planshety_i_elektronnye_knigi": ["vse_planshety", "aksessuary_dlya_elektronnykh_knig", "apple_ipad", "samsung_galaxy_tab", "graficheskie_planshety", "detskie_planshety", "elektronnye_knigi", "aksessuary_dlya_planshetov", "stilusy"],
        "periferiynye_ustroystva": ["trekpady", "akustika_i_kolonki", "komplekty_klaviatur_i_myshey", "klaviatury", "myshi", "veb_kamery", "mikrofony_i_aksessuary", "ups", "kovriki_dlya_myshi", "chistyashchie_sredstva"],
        "khranenie_dannykh": ["vneshnie_zhestkie_diski_i_ssd", "flesh_nakopitel", "karty_pamyati"]
    },
    "tv_i_proektory": {
        "televizory_i_proektory": ["televizory", "4k_uhd_televizory", "smart_televizory", "qled_televizory", "oled_televizory", "interaktivnye_doski"],
        "aksessuary_dlya_tv": ["kronshteyny", "telekarty", "tv_pristavka", "setevye_filtry_i_udliniteli"]
    },
    "audiotekhnika": {
        "portativnoe_audio": ["portativnye_kolonki"],
        "domashnee_audio_i_dj": ["muzykalnye_tsentry"]
    },
    "transport": {
        "avtomobili": ["elektromobili"],
        "prochiy_transport": ["golf_kary"]
    },
    "tekhnika_dlya_doma": {
        "stiralnye_i_sushilnye_mashiny": ["stiralnye_mashiny", "sushilnye_mashiny"],
        "ukhod_za_odezhdoy_i_obuvyu": ["mashinki_dlya_udaleniya_katyshkov"],
        "instrumenty_dlya_doma": ["parovye_shvabry", "stekloochistiteli", "paroochistiteli"],
        "britye_i_strizhka": ["elektrobritvy", "trimmery", "mashinki_dlya_strizhki", "epilyatory"],
        "pylesosy": ["vse_pylesosy", "pylesosy_s_konteynerom_dlya_pyli", "roboty_pylesosy"],
        "tovary_dlya_zdorovya": ["elektricheskie_zubnye_shchetki", "aksessuary_dlya_zubnykh_shchetok", "vesy_napolnye", "massazhery"],
        "ukladka_volos": ["feny_i_fen_shchetki", "rascheski", "elektroshchiptsy_i_ployki", "vypryamiteli"],
        "osveshchenie": ["podsvetki", "svetilniki"],
        "tovary_dlya_ukhoda_za_odezhdoy": ["utyugi", "otparivateli", "gladilnye_doski", "sushilki_dlya_belya", "shveynye_mashiny"],
        "aksessuary_dlya_pylesosov": ["aksessuary_dlya_robota_pylesosa"],
        "klimaticheskaya_tekhnika": ["konditsionery", "aksessuary_dlya_uvlazhniteley_i_ochistiteley", "ochistiteli_vozdukha", "uvlazhniteli_vozdukha", "ventilyatory", "obogrevateli", "vodonagrevateli"]
    },
    "tekhnika_dlya_kukhni": {
        "prigotovlenie_pishchi": ["mikrovolnovye_pechi", "elektrogril", "blendery", "miksery", "multivarki", "kukhonnye_mashiny_i_kombayn", "myasorubki", "khlebopechi"],
        "krupnaya_kukhonnaya_tekhnika": ["kholodilniki_i_morozilnye_kamery", "side_by_side_kholodilniki", "morozilniki", "gazovye_plity", "posudomoechnye_mashiny", "kulery_dlya_vody"],
        "vstraivaemaya_tekhnika": ["vstraivaemye_mikrovolnovye_pechi", "dukhovye_shkafy", "paneli_gazovye_i_elektricheskie", "vytyazhki", "kartridzhi_i_filtry_dlya_vody"],
        "melkaya_kukhonnaya_tekhnika": ["mini_pechi", "plity_elektricheskie", "izmelchiteli", "sokovyzhimalki", "tostery_i_rostery", "elektrochayniki", "kukhonnye_vesy", "sendvichnitsa"],
        "prigotovlenie_kofe": ["kofevarki", "avtomaticheskie_kofemashiny", "kofemolki"],
        "posuda_i_aksessuary": ["termosy_i_termokruzhki", "filtr_kuvshiny"]
    },
    "krasota_i_ukhod": {
        "ukhod_za_telom": ["sredstva_dlya_dusha_i_vanny", "kremy_dlya_ruk", "solntsezashchitnye_krema", "kremy_dlya_nog", "skrab_dlya_tela", "dezodoranty_i_antiperspiranty"],
        "dekorativnaya_kosmetika": ["karandashi_dlya_brovey", "fiksatory_dlya_brovey", "podvodki_i_karandashi_dlya_glaz", "balzamy_dlya_gub", "blesk_dlya_gub", "karandashi_dlya_gub", "pomady_dlya_gub", "tonalnye_krema"],
        "pishchevye_dobavki": ["bady", "vitaminy"],
        "ukhod_za_litsom": ["ochishchenie_litsa", "uvlazhnenie_i_pitanie", "sredstva_dlya_problemnoy_kozhi", "patchi", "skraby_i_piling", "maski", "ukhodovaya_kosmetika"],
        "parfyumeriya": ["zhenskaya_parfyumeriya", "muzhskaya_parfyumeriya", "uniseks_parfyumeriya"],
        "ukhod_za_volosami": ["sredstva_dlya_ochishcheniya_i_ukhoda", "sredstva_dlya_ukladki"],
        "massazhnoe_oborudovanie": ["massazhnye_kresla"],
        "tekhnika_dlya_krasoty": ["kosmetologicheskie_apparaty"]
    },
    "umnyy_dom": {
        "rabotayut_s_umnym_domom": ["kamera_videonablyudeniya", "umnye_kolonki", "umnyy_svet", "datchiki", "ip_kamery", "upravlenie_umnym_domom", "termometry_i_barometry", "domofony"]
    },
    "tekhnika_dlya_igr": {
        "sony_playstation": ["konsoli_playstation", "aksessuary_playstation"],
        "igrovye_aksessuary": ["geympady_i_dzhoystiki", "igrovye_myshi", "igrovye_kresla"]
    },
    "sportivnye_tovary": {
        "trenazhery": ["velotrenazhery", "inversionnye_stoly", "grebnye_trenazhery", "shtangi", "mini_steppery", "vibroplatformy", "ellipticheskiy_trenazher", "begovye_dorozhki", "ganteli", "silovoy_trenazher"],
        "sportivnoe_pitanie": ["protein", "kreatin", "geyner", "proteinovye_batonchiki", "bcaa", "l_karnitin"],
        "boks_i_edinoborstva": ["bokserskie_trenazhery"],
        "transporty": ["elektrosamokaty"],
        "uslugi": ["abonementy"],
        "vodnyy_sport_i_otdykh_na_vode": ["sbornye_i_naduvnye_basseyny"]
    },
    "avtotovary": {
        "avtokhimiya_i_masla": ["motornye_masla"],
        "avtoelektronika_i_avto_akustika": ["kolonki_avtomobilnye", "avtosignalizatsiya", "golovnye_ustroystva", "avtomagnitoly", "radar_detektory", "usiliteli", "videoregistrator", "elektronasosy"],
        "naruzhnye_i_vnutrisalonnye_aksessuary": ["zashchita_zadnego_bampera", "rul", "bryzgoviki", "avtokholodilniki", "podlokotniki", "zashchita_vneshnikh_chastey_kuzova", "porog_ploshchadka", "kovriki_dlya_avtomobilya", "chekhly_i_nakidki_na_sidenya", "avtomobilnye_derzhateli"],
        "akkumulyatory_i_aksessuary": ["akkumulyatory", "zaryadnye_stantsii"],
        "avtozapchasti": ["fary", "tormoznye_kolodki"],
        "shiny_i_diski": ["shiny", "diski"]
    },
    "detskie_tovary": {
        "detskaya_mebel": ["kresla_kachalki_i_shezlongi_detskie", "stulchiki_dlya_kormleniya", "detskaya_krovat"],
        "odezhda_dlya_novorozhdyonnykh": ["bodi_i_kombinezony"],
        "podguzniki_i_gigiena": ["detskie_podguzniki", "salfetki_dlya_detey", "pelenki_i_kleenki", "detskie_stiralnye_poroshki", "detskie_konditsionery_i_opolaskivateli"],
        "detskoe_pitanie": ["detskie_smesi", "detskie_kashi"],
        "kolyaski_i_avtokresla": ["kolyaski_progulochnye", "kolyaski_transformery", "detskie_khodunki"],
        "bezopasnost_rebenka": ["radio_i_video_nyani"],
        "detskiy_transport": ["detskie_elektromobili", "elektromototsikly", "detskie_samokaty", "detskie_trekhkolesnye_velosipedy", "tolokary"],
        "detskaya_komnata": ["igrovye_kompleksy"]
    },
    "stroitelstvo_i_remont": {
        "ruchnye_instrumenty": ["otvyortki", "nabor_instrumentov", "izmeritelnye_instrumenty"],
        "generatory": ["benzinovye_generatory"],
        "izmeritelnye_schetchiki": ["schetchiki_vody"],
        "elektroinstrumenty": ["bolgarki_ushm", "montazhnye_pistolety", "kraskopulty", "svarochnye_apparaty", "apparaty_dlya_svarki_trub", "elektrorubanki", "frezeri", "tochilnye_stanki", "dreli_i_shurupoverty", "elektro_i_benzopily", "perforatory", "nabor_elektroinstrumentov", "stroitelnye_feny", "elektricheskie_vodyanye_nasosy", "shlifovalnye_mashiny", "kompressory"],
        "elektrika": ["pribory_kontrolya_i_signalizatsii", "stabilizatory_napryazheniya"]
    },
    "tovary_dlya_doma": {
        "mebel": ["kresla", "stoly"],
        "tovary_dlya_kukhni": ["tarelki", "salfetnitsy", "chashki_i_kruzhki", "miski_i_salatnitsy"]
    },
    "dom_i_sad": {
        "sadovaya_tekhnika_i_oborudovanie": ["gazonokosilki_i_trimmery", "vozdukhoduvki_i_sadovye_pylesosy", "moyki_vysokogo_davleniya_i_aksessuary"],
        "sadovaya_mebel": ["sadovye_kacheli"]
    },
    "produkty_pitaniya": {
        "zdorovoe_pitanie": ["superfoody"]
    }
};

const mainCategories = Object.keys(catalogData);

const Catalog = () => {
    const { t } = useTranslation();
    const [activeCategory, setActiveCategory] = useState(mainCategories[0]);
    
    const subCategories = catalogData[activeCategory] || {};
    const subCategoryColumns = Object.entries(subCategories);

    // Split subcategories into multiple columns for layout
    const firstCol = subCategoryColumns.slice(0, 4);
    const secondCol = subCategoryColumns.slice(4, 8);
    const thirdCol = subCategoryColumns.slice(8);

    return (
        <div className="w-full max-h-[calc(100vh-80px)] bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-lg flex">
            {/* Main Categories Column */}
            <div className="w-1/4 border-r border-gray-200 dark:border-gray-600 overflow-y-auto bg-gray-200 dark:bg-slate-800 p-2">
                <ul>
                    {mainCategories.map((categoryKey) => (
                        <li key={categoryKey}
                            onMouseEnter={() => setActiveCategory(categoryKey)}
                            className={`flex justify-between items-center py-2 px-3 rounded-md cursor-pointer text-sm ${activeCategory === categoryKey ? 'bg-white  dark:bg-slate-500 text-black hover:text-amber-300 dark:text-white font-semibold' : 'text-gray-700 dark:text-gray-300 hover:bg-white hover:text-black dark:hover:bg-slate-700'}`}
                        >
                            <span>{t(`catalog.main_category_${categoryKey}`)}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Sub Categories Columns */}
            <div className="flex-1 flex gap-x-8 p-6 overflow-y-auto">
                {/* Column 1 of Subcategories */}
                <div className="w-1/3 space-y-6">
                    {firstCol.map(([titleKey, items]) => (
                         <div key={titleKey}>
                            <h3 className="font-bold text-base text-gray-900 dark:text-white mb-2">
                                {t(`catalog.subcategory_title_${titleKey}`)}
                            </h3>
                            <ul className="space-y-1">
                                {items.map((itemKey) => (
                                    <li key={itemKey}>
                                        <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-amber-500">
                                            {t(`catalog.${itemKey}`)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Column 2 of Subcategories */}
                <div className="w-1/3 space-y-6">
                    {secondCol.map(([titleKey, items]) => (
                        <div key={titleKey}>
                            <h3 className="font-bold text-base text-gray-900 dark:text-white mb-2">
                               {t(`catalog.subcategory_title_${titleKey}`)}
                            </h3>
                            <ul className="space-y-1">
                                {items.map((itemKey) => (
                                    <li key={itemKey}>
                                        <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-amber-500">
                                            {t(`catalog.${itemKey}`)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Column 3 of Subcategories */}
                 <div className="w-1/3 space-y-6">
                    {thirdCol.map(([titleKey, items]) => (
                         <div key={titleKey}>
                            <h3 className="font-bold text-base text-gray-900 dark:text-white mb-2">
                                {t(`catalog.subcategory_title_${titleKey}`)}
                            </h3>
                            <ul className="space-y-1">
                                {items.map((itemKey) => (
                                    <li key={itemKey}>
                                        <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-amber-500">
                                            {t(`catalog.${itemKey}`)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Catalog;
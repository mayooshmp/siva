document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initMobileNav();
    updateNadaStatus();
    initPoojaFilters();
    initVazhipaduFilters();
    initVazhipaduSelection();
    initAjaxBooking();
    initGalleryLightbox();
});

const malayalamTranslations = {
    'language.label': 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    'nav.heritage': 'പൈതൃകം',
    'nav.poojas': 'ദൈനംദിന പൂജകൾ',
    'nav.vazhipadu': 'വഴിപാട്',
    'nav.festivals': 'ഉത്സവങ്ങൾ',
    'nav.gallery': 'ചിത്രശാല',
    'nav.visit': 'ദർശനം',
    'nav.book': 'വഴിപാട് ബുക്ക് ചെയ്യുക',
    'Toggle navigation': 'നാവിഗേഷൻ തുറക്കുക',
    'Primary Navigation': 'പ്രധാന നാവിഗേഷൻ',
    'hero.aria': 'ക്ഷേത്ര പരിചയം',
    'hero.lead': 'തിരുവനന്തപുരം ജില്ലയിലെ പച്ചപ്പാർന്ന തണൽമരങ്ങൾക്കിടയിൽ സ്ഥിതി ചെയ്യുന്ന ശാന്തമായ കേരള ശൈവക്ഷേത്രം — നിത്യവേദമന്ത്രങ്ങളും തെളിയുന്ന നിലവിളക്കുകളും കാലാതീതമായ ഭക്തിയും പരമേശ്വരന്റെ അനുഗ്രഹം വിളിച്ചോതുന്ന പുണ്യസങ്കേതം.',
    'hero.offer': 'വഴിപാട് സമർപ്പിക്കുക',
    'hero.schedule': 'ദൈനംദിന പൂജാസമയം',
    'hero.gallery': 'പുണ്യചിത്രശാല കാണുക',
    'hours.morning': 'രാവിലെ ദർശനം',
    'hours.evening': 'വൈകുന്നേര ദർശനം',
    'hours.highlights': 'വാർഷിക വിശേഷങ്ങൾ',
    'heritage.dhyana': 'ധ്യാനസ്വരൂപം',
    'heritage.grace': 'ഓം നമഃ ശിവായ · പരമശാന്തിയും അനുഗ്രഹവും',
    'heritage.eyebrow': 'പുണ്യപൈതൃകം',
    'heritage.heading': 'ശാന്തിയുടെയും സംരക്ഷണത്തിന്റെയും ആത്മീയ നവോത്ഥാനത്തിന്റെയും സങ്കേതം',
    'heritage.paragraph1': 'ആറ്റിങ്ങലിന് സമീപമുള്ള ശാന്തമായ എളമ്പ-മുടയ്ക്കൽ പ്രദേശത്ത് സ്ഥിതി ചെയ്യുന്ന കോട്ടയത്തുകോണം മാടൻനട ശിവക്ഷേത്രം, പരമചൈതന്യത്തിന്റെയും മംഗളകരമായ പരിവർത്തനത്തിന്റെയും കാരുണ്യപൂർണമായ സംരക്ഷണത്തിന്റെയും പ്രതീകമായ ശ്രീപരമശിവന്റെ പുണ്യസന്നിധിയായി തിരുവനന്തപുരത്തെ ഭക്തർ ആദരിക്കുന്നു.',
    'heritage.paragraph2': 'ചരിവുള്ള ഓടുമേഞ്ഞ മേൽക്കൂരകളും പ്രദക്ഷിണവഴിയുമുള്ള പരമ്പരാഗത കേരളീയ ക്ഷേത്രശൈലിയിൽ നിർമിച്ച ഈ ശ്രീകോവിൽ, പുലരിയിലെ നിർമ്മാല്യദർശനം മുതൽ സന്ധ്യയിലെ അത്താഴപൂജ വരെ ശാന്തിയുടെ അനുഭൂതി പകരുന്നു.',
    'heritage.deity': 'പ്രതിഷ്ഠാമൂർത്തി',
    'heritage.deityDescription': 'ആരോഗ്യത്തിനും ഐക്യത്തിനുമായി ജലധാര, കൂവളയില, രുദ്രം മന്ത്രങ്ങൾ എന്നിവയോടെ ആരാധിക്കുന്ന ഭഗവാൻ ശിവൻ.',
    'heritage.rites': 'കേരളീയ ആചാരാനുഷ്ഠാനങ്ങൾ',
    'heritage.ritesDescription': 'കേരള ക്ഷേത്രാചാരങ്ങൾ അനുസരിച്ച് ദിവസവും അഞ്ച് താന്ത്രിക-വേദ പൂജകൾ നടത്തുന്നു.',
    'pooja.heading': 'ദൈനംദിന ദർശനവും പൂജാസമയങ്ങളും',
    'pooja.intro': 'വിശുദ്ധ അഭിഷേകം, ദീപാരാധന, മാടൻനട ശിവന്റെ ശാന്തമായ ദർശനം എന്നിവയ്ക്കായി നിങ്ങളുടെ സന്ദർശനം ആസൂത്രണം ചെയ്യുക.',
    'pooja.deity': 'ശ്രീ മാടൻനട പരമേശ്വരൻ',
    'pooja.description': 'ക്ഷേമത്തിനും ദീർഘായുസ്സിനും ആത്മീയ തെളിച്ചത്തിനുമായി ഭക്തർ കൂവളമാല, ജലധാര, നെയ്‌വിളക്ക് എന്നിവ സമർപ്പിക്കുന്നു.',
    'hours.morningNada': 'രാവിലെ നട',
    'hours.eveningNada': 'വൈകുന്നേരം നട',
    'pooja.filter': 'ദൈനംദിന പൂജകൾ തിരിക്കുക',
    'pooja.all': 'എല്ലാ പൂജകളും',
    'pooja.morning': 'രാവിലത്തെ പൂജകൾ',
    'pooja.evening': 'വൈകുന്നേരത്തെ പൂജകൾ',
    'offerings.eyebrow': 'പുണ്യസമർപ്പണങ്ങൾ',
    'offerings.heading': 'വഴിപാടുകളും പൂജാസേവകളും',
    'offerings.intro': 'വരാനിരിക്കുന്ന ക്ഷേത്രചടങ്ങുകൾക്കായുള്ള സങ്കൽപ രജിസ്ട്രേഷൻ പൂരിപ്പിക്കാൻ താഴെ നിന്ന് ഒരു വഴിപാട് തിരഞ്ഞെടുക്കുക.',
    'offerings.filter': 'വഴിപാട് വിഭാഗങ്ങൾ തിരിക്കുക',
    'common.all': 'എല്ലാം',
    'offerings.select': 'സങ്കൽപത്തിനായി തിരഞ്ഞെടുക്കുക →',
    'booking.eyebrow': 'സങ്കൽപ സമർപ്പണകേന്ദ്രം',
    'booking.heading': 'വഴിപാട് സമർപ്പണം രജിസ്റ്റർ ചെയ്യുക',
    'booking.intro': 'നിങ്ങളുടെ ജന്മനക്ഷത്രം, വഴിപാട് നടത്താൻ ആഗ്രഹിക്കുന്ന തീയതി, സങ്കൽപവിവരങ്ങൾ എന്നിവ സമർപ്പിച്ച്, കോട്ടയത്തുകോണം ക്ഷേത്ര ദേവസ്വം കൗണ്ടറിൽ നൽകാവുന്ന ഒരു റഫറൻസ് സ്ലിപ്പ് നേടുക.',
    'booking.howItWorks': 'ക്ഷേത്ര വഴിപാട് എങ്ങനെ ചെയ്യാം',
    'booking.step1': 'വഴിപാട് തിരഞ്ഞെടുത്ത് ഭക്തന്റെ പേരും മലയാളത്തിലുള്ള നക്ഷത്രവും നൽകുക.',
    'booking.step2': 'കൗണ്ടറിൽ സ്ഥിരീകരിക്കുന്നതിനായി ലഭിക്കുന്ന റഫറൻസ് നമ്പർ (ഉദാ., MKM-1001) സൂക്ഷിക്കുക.',
    'booking.step3': 'രാവിലത്തെ ഉച്ചപൂജയ്ക്കോ വൈകുന്നേരത്തെ ദീപാരാധനയ്ക്കോ ശേഷം പ്രസാദം വിതരണം ചെയ്യും.',
    'receipt.registered': 'സങ്കൽപം രജിസ്റ്റർ ചെയ്തു',
    'receipt.devotee': 'ഭക്തൻ',
    'receipt.nakshatra': 'നക്ഷത്രം',
    'receipt.vazhipadu': 'വഴിപാട്',
    'receipt.amount': 'നിർദ്ദേശിച്ച ദക്ഷിണ',
    'receipt.date': 'ആഗ്രഹിക്കുന്ന തീയതി',
    'receipt.loggedAt': 'രജിസ്റ്റർ ചെയ്ത സമയം',
    'form.name': 'ഭക്തന്റെ പൂർണ്ണനാമം',
    'form.namePlaceholder': 'സങ്കൽപത്തിനായി ഭക്തന്റെ പേര് നൽകുക',
    'form.birthStar': 'ജന്മനക്ഷത്രം',
    'form.selectNakshatra': 'നക്ഷത്രം തിരഞ്ഞെടുക്കുക',
    'form.preferredDate': 'ആഗ്രഹിക്കുന്ന തീയതി',
    'form.offering': 'വഴിപാട് സമർപ്പണം',
    'form.contact': 'ഫോൺ അല്ലെങ്കിൽ ഇമെയിൽ (ഐച്ഛികം)',
    'form.contactPlaceholder': 'ക്ഷേത്ര ഓഫീസിൽ നിന്ന് ബന്ധപ്പെടേണ്ടതുണ്ടെങ്കിൽ മാത്രം നൽകുക',
    'form.note': 'പ്രാർത്ഥന / സങ്കൽപ കുറിപ്പ് (ഐച്ഛികം)',
    'form.notePlaceholder': 'കുടുംബാംഗങ്ങളുടെ പേരുകൾ, പ്രത്യേക പ്രാർത്ഥനാ ഉദ്ദേശ്യം തുടങ്ങിയവ',
    'form.confirm': 'സങ്കൽപ സ്ലിപ്പ് സ്ഥിരീകരിക്കുക',
    'festivals.eyebrow': 'പുണ്യകലണ്ടർ',
    'festivals.heading': 'പ്രധാന ഉത്സവങ്ങളും വിശേഷദിവസങ്ങളും',
    'festivals.intro': 'വിളക്കുകളും വാദ്യങ്ങളും പ്രാർത്ഥനകളും കൊണ്ട് ക്ഷേത്രമുറ്റം സജീവമാകുന്ന കൂട്ടായ ഭക്തിയുടെ നിമിഷങ്ങൾ.',
    'gallery.eyebrow': 'ദർശനവും ക്ഷേത്രമുറ്റവും',
    'gallery.heading': 'പുണ്യക്ഷേത്ര ചിത്രശാല',
    'gallery.intro': 'പൂർണ്ണവലുപ്പത്തിൽ കാണാൻ താഴെയുള്ള ചിത്രത്തിലോ പുണ്യകലാസൃഷ്ടിയിലോ ക്ലിക്ക് ചെയ്യുക.',
    'visit.eyebrow': 'തീർത്ഥാടനം ആസൂത്രണം ചെയ്യുക',
    'visit.heading': 'ക്ഷേത്രത്തിന്റെ സ്ഥലവും വഴിയും',
    'visit.directions': 'ആറ്റിങ്ങലിന് സമീപമുള്ള ശാന്തമായ എളമ്പ-മുടയ്ക്കൽ ഗ്രാമപ്രദേശത്താണ് ക്ഷേത്രം. ആറ്റിങ്ങൽ പട്ടണത്തിൽ നിന്നും തിരുവനന്തപുരം-കൊല്ലം ബന്ധിപ്പിക്കുന്ന ദേശീയപാത 66-ൽ നിന്നും റോഡ് മാർഗം എളുപ്പത്തിൽ എത്തിച്ചേരാം.',
    'visit.maps': 'മാപ്പിൽ വഴി കാണുക ↗',
    'visit.etiquette': 'ക്ഷേത്ര മര്യാദകൾ',
    'visit.guidelines': 'ഭക്തർക്കുള്ള മാർഗനിർദേശങ്ങൾ',
    'visit.attire': 'പരമ്പരാഗത വസ്ത്രധാരണം: നാലമ്പലത്തിൽ പ്രവേശിക്കുമ്പോൾ മുണ്ട്, സാരി, സെറ്റ് മുണ്ട് അല്ലെങ്കിൽ സൽവാർ പോലുള്ള മാന്യമായ കേരളീയ വസ്ത്രധാരണം അഭികാമ്യമാണ്.',
    'visit.footwear': 'പാദരക്ഷകൾ: കൽപ്രദക്ഷിണവഴിയിൽ പ്രവേശിക്കുന്നതിന് മുമ്പ് ക്ഷേത്രത്തിന്റെ പുറംമുറ്റത്തിന് പുറത്തായി പാദരക്ഷകൾ അഴിക്കുക.',
    'visit.silence': 'നിശ്ശബ്ദതയുടെ പവിത്രത: ശ്രീകോവിലിന് സമീപവും ദീപാരാധന സമയത്തും നിശ്ശബ്ദമായ ഭക്തി പാലിക്കുക.',
    'visit.counter': 'വഴിപാട് കൗണ്ടർ: രാവിലത്തെ അഭിഷേകത്തിനോ ഹോമത്തിനോ നേരത്തെയെത്തുന്ന ഭക്തർക്ക് കോട്ടയത്തുകോണം ക്ഷേത്ര കൗണ്ടറിൽ സമയം സ്ഥിരീകരിക്കാം.',
    'lightbox.close': 'ചിത്രം അടയ്ക്കുക',
    'lightbox.previous': 'മുൻ ചിത്രം',
    'lightbox.next': 'അടുത്ത ചിത്രം'
};

const malayalamDynamicTranslations = {
    'Morning': 'രാവിലെ',
    'Evening': 'വൈകുന്നേരം',
    'Abhishekam': 'അഭിഷേകം',
    'Archana': 'അർച്ചന',
    'Homam': 'ഹോമം',
    'Lamp Offering': 'വിളക്ക് സമർപ്പണം',
    'Special': 'വിശേഷം',
    'Please enter the devotee\'s name for the Sankalpam.': 'സങ്കൽപത്തിനായി ഭക്തന്റെ പേര് നൽകുക.',
    'Please select a valid Vazhipadu offering.': 'സാധുവായ ഒരു വഴിപാട് തിരഞ്ഞെടുക്കുക.',
    'Could not register Sankalpam. Please verify the details.': 'സങ്കൽപം രജിസ്റ്റർ ചെയ്യാനായില്ല. വിവരങ്ങൾ പരിശോധിക്കുക.',
    'Sacred dawn opening of the sanctum sanctorum with Abhishekam of the previous day\'s floral garlands.': 'കഴിഞ്ഞ ദിവസത്തെ പുഷ്പമാലകൾ അഭിഷേകം ചെയ്ത് പുലർച്ചെ ശ്രീകോവിൽ തുറക്കുന്ന പുണ്യചടങ്ങ്.',
    'Early morning Vedic worship accompanied by sacred Jaladhara and Bilva leaf offerings to Lord Shiva.': 'ശിവന് പുണ്യജലധാരയും കൂവളയില സമർപ്പണവും നടത്തുന്ന പുലർകാല വേദാരാധന.',
    'Mid-morning and midday naivedyam offerings followed by sanctum closing at 11:00 AM.': 'രാവിലെയും ഉച്ചസമയത്തെയും നിവേദ്യങ്ങൾക്കുശേഷം രാവിലെ 11 മണിക്ക് ശ്രീകോവിൽ അടയ്ക്കുന്നു.',
    'Temple lamps (Nilavilakku) are lit across the Nalambalam and Chuttambalam with evening camphor aarti at sunset.': 'സൂര്യാസ്തമയത്തിൽ കർപ്പൂരാരതിയോടൊപ്പം നാലമ്പലത്തിലും ചുറ്റമ്പലത്തിലും നിലവിളക്കുകൾ തെളിയിക്കുന്നു.',
    'Final evening worship and Tripuka before the sanctum closes for the night.': 'രാത്രിയിൽ ശ്രീകോവിൽ അടയ്ക്കുന്നതിനു മുമ്പുള്ള അവസാന സന്ധ്യാരാധനയും തൃപ്പുകയും.',
    'Jaladhara (₹50)': 'ജലധാര (₹50)',
    'Koovala Mala & Archana (₹25)': 'കൂവളമാലയും അർച്ചനയും (₹25)',
    'Mrityunjaya Homam (₹501)': 'മൃത്യുഞ്ജയ ഹോമം (₹501)',
    'Rudrabhishekam (₹351)': 'രുദ്രാഭിഷേകം (₹351)',
    'Neyvilakku / Pinvilakku (₹50)': 'നെയ്‌വിളക്ക് / പിൻവിളക്ക് (₹50)',
    'Ayushya Suktha Pushpanjali (₹101)': 'ആയുഷ്യസൂക്ത പുഷ്പാഞ്ജലി (₹101)',
    'Karuka Homam (₹251)': 'കറുക ഹോമം (₹251)',
    'Pradosha Special Pooja (₹201)': 'പ്രദോഷ വിശേഷപൂജ (₹201)',
    'Continuous sacred water stream poured over the Shiva Lingam for peace, cooling energy, and spiritual clarity.': 'ശാന്തിക്കും മനഃശീതളതയ്ക്കും ആത്മീയ തെളിച്ചത്തിനുമായി ശിവലിംഗത്തിൽ തുടർച്ചയായി പുണ്യജലം അഭിഷേകം ചെയ്യുന്നു.',
    'Offering of fresh sacred Bilva (Koovalam) leaves and garlands with Ashtottara Shatanamavali chanting.': 'അഷ്ടോത്തരശതനാമാവലി ജപത്തോടെ പുത്തൻ കൂവളയിലകളും മാലകളും സമർപ്പിക്കുന്നു.',
    'Vedic fire ritual invoking Lord Mrityunjaya for longevity, healing, and protection from adversities.': 'ദീർഘായുസ്സിനും രോഗശാന്തിക്കും വിപത്തുകളിൽ നിന്നുള്ള സംരക്ഷണത്തിനുമായി മൃത്യുഞ്ജയ ഭഗവാനെ പ്രീതിപ്പെടുത്തുന്ന വേദഹോമം.',
    'Ceremonial abhishekam accompanied by Sri Rudram chanting for harmony, prosperity, and inner strength.': 'ഐക്യത്തിനും ഐശ്വര്യത്തിനും ആത്മബലത്തിനുമായി ശ്രീരുദ്രജപത്തോടെ നടത്തുന്ന അഭിഷേകച്ചടങ്ങ്.',
    'Lighting sacred ghee lamps inside the sanctum perimeter seeking divine illumination and family well-being.': 'ദൈവികപ്രകാശത്തിനും കുടുംബക്ഷേമത്തിനുമായി ശ്രീകോവിലിനു സമീപം പുണ്യനെയ്‌വിളക്കുകൾ തെളിയിക്കുന്നു.',
    'Floral archana performed with Ayushya Suktam hymns dedicated on the devotee\'s birth star (Nakshatra).': 'ഭക്തന്റെ ജന്മനക്ഷത്രത്തിൽ ആയുഷ്യസൂക്ത മന്ത്രങ്ങളോടെ പുഷ്പാർച്ചന നടത്തുന്നു.',
    'Traditional Kerala Vedic homam using sacred Bermuda grass (Karuka) for children\'s health and vitality.': 'കുട്ടികളുടെ ആരോഗ്യത്തിനും ഉന്മേഷത്തിനുമായി കറുകപ്പുല്ല് ഉപയോഗിച്ച് നടത്തുന്ന കേരളീയ വേദഹോമം.',
    'Auspicious twilight worship performed on Trayodashi evenings dedicated to Lord Shiva and Nandi.': 'ത്രയോദശി സന്ധ്യകളിൽ ശിവനും നന്ദിക്കും സമർപ്പിച്ച് നടത്തുന്ന മംഗളകരമായ സന്ധ്യാപൂജ.',
    'Mahashivaratri': 'മഹാശിവരാത്രി',
    'Meena Atham Maholsavam': 'മീനത്തിലെ അത്തം മഹോത്സവം',
    'Samooha Pongala': 'സമൂഹ പൊങ്കാല',
    'Pradosha Vratham': 'പ്രദോഷവ്രതം',
    'Kumbham (Feb – Mar)': 'കുംഭം (ഫെബ്രുവരി – മാർച്ച്)',
    'Meenam – Atham Star (Mar – Apr)': 'മീനം – അത്തം നക്ഷത്രം (മാർച്ച് – ഏപ്രിൽ)',
    'Annual Community Offering': 'വാർഷിക സമൂഹ സമർപ്പണം',
    'Bi-monthly Trayodashi': 'പക്ഷത്തിലൊരിക്കൽ വരുന്ന ത്രയോദശി',
    'Night-long Jagaran & Special Abhishekam': 'രാത്രി മുഴുവൻ ജാഗരണവും വിശേഷ അഭിഷേകവും',
    'Annual Temple Festival & Procession': 'വാർഷിക ക്ഷേത്രോത്സവവും ഘോഷയാത്രയും',
    'Sacred Earthen-Pot Offering': 'പുണ്യകുംഭത്തിലെ നിവേദ്യം',
    'Twilight Abhishekams & Deeparadhana': 'സന്ധ്യാ അഭിഷേകങ്ങളും ദീപാരാധനയും',
    'The premier observance of the temple featuring night-long vigil (Jagaran), special Rudrabhishekam, Vilakku illumination, and continuous Panchakshari chanting.': 'രാത്രി മുഴുവൻ ജാഗരണം, വിശേഷ രുദ്രാഭിഷേകം, വിളക്കുകൾ, തുടർച്ചയായ പഞ്ചാക്ഷരീജപം എന്നിവയോടെ ക്ഷേത്രത്തിൽ ആചരിക്കുന്ന പ്രധാന ഉത്സവം.',
    'A vibrant annual festival celebrated in the Malayalam month of Meenam on the Atham star day, marked by traditional rituals, cultural programs, and ceremonial processions.': 'മീനമാസത്തിലെ അത്തം നാളിൽ പരമ്പരാഗത ചടങ്ങുകൾ, കലാപരിപാടികൾ, ഘോഷയാത്രകൾ എന്നിവയോടെ ആഘോഷിക്കുന്ന വാർഷിക ഉത്സവം.',
    'Devotees gather across the temple courtyard to prepare traditional offerings of rice, jaggery, and coconut in earthen pots, invoking collective grace and prosperity.': 'ഐക്യാനുഗ്രഹവും ഐശ്വര്യവും പ്രാർത്ഥിച്ച് ഭക്തർ ക്ഷേത്രമുറ്റത്ത് മൺകലങ്ങളിൽ അരി, ശർക്കര, തേങ്ങ എന്നിവ ചേർത്ത പരമ്പരാഗത നിവേദ്യം ഒരുക്കുന്നു.',
    'Observed twice every lunar month during the sacred evening twilight hours with special Abhishekam and floral decoration.': 'ഓരോ ചാന്ദ്രമാസത്തിലും രണ്ടുതവണ പുണ്യസന്ധ്യാസമയത്ത് വിശേഷ അഭിഷേകവും പുഷ്പാലങ്കാരവുമായി ആചരിക്കുന്നു.',
    'Kottayathukonam Madannada Temple Complex': 'കോട്ടയത്തുകോണം മാടൻനട ക്ഷേത്രസമുച്ചയം',
    'Kailasa Dhyana Swaroopam': 'കൈലാസ ധ്യാനസ്വരൂപം',
    'Sri Parameswara — Trishul Dhari': 'ശ്രീപരമേശ്വരൻ — ത്രിശൂലധാരി',
    'Aerial view of the traditional Kerala terracotta-tiled Nalambalam nestled amidst the serene groves of Mudakkal.': 'മുടയ്ക്കലിലെ ശാന്തമായ തണൽമരങ്ങൾക്കിടയിൽ സ്ഥിതി ചെയ്യുന്ന പരമ്പരാഗത ഓടുമേഞ്ഞ കേരളീയ നാലമ്പലത്തിന്റെ ആകാശദൃശ്യം.',
    'Lord Shiva seated in serene Himalayan meditation beside the sacred dhuni, Damaru, and Trishul.': 'പുണ്യധൂനി, ഡമരു, ത്രിശൂലം എന്നിവയ്ക്കരികിൽ ഹിമാലയത്തിൽ ശാന്തധ്യാനത്തിലിരിക്കുന്ന ഭഗവാൻ ശിവൻ.',
    'Standing form of Lord Shiva adorning the crescent moon, Vasuki, rudraksha, and the radiant Trishul.': 'ചന്ദ്രക്കലയും വാസുകിയും രുദ്രാക്ഷവും ദിവ്യത്രിശൂലവും അണിഞ്ഞുനിൽക്കുന്ന ഭഗവാൻ ശിവന്റെ രൂപം.',
    'Temple Grounds': 'ക്ഷേത്രമുറ്റം',
    'Sacred Vision': 'പുണ്യദർശനം',
    'Deity Darshan': 'ദേവദർശനം',
    Aswathi: 'അശ്വതി',
    Bharani: 'ഭരണി',
    Karthika: 'കാർത്തിക',
    Rohini: 'രോഹിണി',
    Makayiram: 'മകയിരം',
    Thiruvathira: 'തിരുവാതിര',
    Punartham: 'പുണർതം',
    Pooyam: 'പൂയം',
    Ayilyam: 'ആയില്യം',
    Makam: 'മകം',
    Pooram: 'പൂരം',
    Uthram: 'ഉത്രം',
    Atham: 'അത്തം',
    Chithira: 'ചിത്തിര',
    Chothi: 'ചോതി',
    Vishakham: 'വിശാഖം',
    Anizham: 'അനിഴം',
    Thrikketta: 'തൃക്കേട്ട',
    Moolam: 'മൂലം',
    Pooradam: 'പൂരാടം',
    Uthradam: 'ഉത്രാടം',
    Thiruvonam: 'തിരുവോണം',
    Avittam: 'അവിട്ടം',
    Chathayam: 'ചതയം',
    Pooruruttathi: 'പൂരുരുട്ടാതി',
    Uthrattathi: 'ഉത്രട്ടാതി',
    Revathi: 'രേവതി'
};

let currentLanguage = 'en';

function initLanguageSwitcher() {
    document.querySelectorAll('[data-language]').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
    setLanguage('en');
}

function setLanguage(language) {
    if (language !== 'en' && language !== 'ml') return;
    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        if (!Object.prototype.hasOwnProperty.call(element.dataset, 'originalHtml')) {
            element.dataset.originalHtml = element.innerHTML;
        }
        if (language === 'en') {
            element.innerHTML = element.dataset.originalHtml;
        } else if (malayalamTranslations[element.dataset.i18n]) {
            element.textContent = malayalamTranslations[element.dataset.i18n];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (!element.dataset.originalPlaceholder) {
            element.dataset.originalPlaceholder = element.placeholder;
        }
        element.placeholder = language === 'ml'
            ? malayalamTranslations[key] || element.dataset.originalPlaceholder
            : element.dataset.originalPlaceholder;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(element => {
        const key = element.dataset.i18nAria;
        if (!element.dataset.originalAria) {
            element.dataset.originalAria = element.getAttribute('aria-label') || '';
        }
        element.setAttribute('aria-label', language === 'ml'
            ? malayalamTranslations[key] || element.dataset.originalAria
            : element.dataset.originalAria);
    });

    translateDynamicText(language);

    const submitButton = document.getElementById('bookingSubmitBtn');
    if (submitButton) {
        submitButton.textContent = submitButton.disabled
            ? (language === 'ml' ? 'സങ്കൽപം രജിസ്റ്റർ ചെയ്യുന്നു...' : 'Registering Sankalpam...')
            : (language === 'ml' ? malayalamTranslations['form.confirm'] : 'Confirm Sankalpam Slip');
    }

    document.querySelectorAll('[data-language]').forEach(button => {
        const selected = button.dataset.language === language;
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
    });
    updateNadaStatus();
}

function translateDynamicText(language) {
    const elements = document.querySelectorAll(
        '.session-badge, .pooja-title-row h3, .pooja-info-col > p, .cat-pill, .vazhipadu-card h3, ' +
        '.vazhipadu-desc, button[data-vazhipadu-filter]:not([data-i18n]), .fest-period, .festival-card h3, ' +
        '.fest-highlight, .festival-card > p:not(.fest-highlight), .gallery-badge, .gallery-card figcaption h3, ' +
        '.gallery-card figcaption p, #nakshatra option, #vazhipaduId option, #receiptSeva, #receiptStar, #bookingErrorBox'
    );

    elements.forEach(element => {
        if (!Object.prototype.hasOwnProperty.call(element.dataset, 'originalLanguageText')) {
            element.dataset.originalLanguageText = element.textContent.trim();
        }
        const originalText = element.dataset.originalLanguageText;
        const translatedText = malayalamDynamicTranslations[originalText];
        element.textContent = language === 'ml' && translatedText ? translatedText : originalText;
    });
}

function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function updateNadaStatus() {
    const pill = document.getElementById('nadaStatusPill');
    const text = document.getElementById('nadaStatusText');
    if (!pill || !text) return;

    // Evaluate current time in IST (UTC+5:30)
    const now = new Date();
    const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const istMinutes = (utcMinutes + 330) % 1440;

    const morningOpen = 5 * 60;
    const morningClose = 11 * 60;
    const eveningOpen = 17 * 60;
    const eveningClose = 20 * 60;

    if (istMinutes >= morningOpen && istMinutes < morningClose) {
        pill.classList.remove('closed');
        text.textContent = currentLanguage === 'ml'
            ? 'ഇപ്പോൾ നട തുറന്നിരിക്കുന്നു · രാവിലെ ദർശനം (രാവിലെ 11:00 വരെ)'
            : 'Nada Open Now · Morning Darshan (until 11:00 AM IST)';
    } else if (istMinutes >= eveningOpen && istMinutes < eveningClose) {
        pill.classList.remove('closed');
        text.textContent = currentLanguage === 'ml'
            ? 'ഇപ്പോൾ നട തുറന്നിരിക്കുന്നു · വൈകുന്നേര ദർശനം (രാത്രി 8:00 വരെ)'
            : 'Nada Open Now · Evening Darshan (until 8:00 PM IST)';
    } else if (istMinutes >= morningClose && istMinutes < eveningOpen) {
        pill.classList.add('closed');
        text.textContent = currentLanguage === 'ml'
            ? 'ഉച്ചവിശ്രമം · വൈകുന്നേരം 5:00-ന് വീണ്ടും തുറക്കും'
            : 'Midday Break · Reopens at 5:00 PM IST';
    } else {
        pill.classList.add('closed');
        text.textContent = currentLanguage === 'ml'
            ? 'ശ്രീകോവിൽ വിശ്രമസമയം · രാവിലെ 5:00-ന് തുറക്കും'
            : 'Sanctum Resting · Opens at 5:00 AM IST';
    }
}

function initPoojaFilters() {
    const buttons = document.querySelectorAll('[data-pooja-filter]');
    const cards = document.querySelectorAll('#poojaList .pooja-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.poojaFilter;
            cards.forEach(card => {
                const match = filter === 'all' || card.dataset.session === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });
}

function initVazhipaduFilters() {
    const buttons = document.querySelectorAll('[data-vazhipadu-filter]');
    const cards = document.querySelectorAll('#vazhipaduGrid .vazhipadu-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.vazhipaduFilter;
            cards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });
}

function initVazhipaduSelection() {
    const select = document.getElementById('vazhipaduId');
    const bookingSection = document.getElementById('vazhipadu-booking');
    const nameInput = document.getElementById('devoteeName');

    document.querySelectorAll('.btn-select-seva').forEach(btn => {
        btn.addEventListener('click', () => {
            const sevaId = btn.dataset.sevaId;
            if (select && sevaId) {
                select.value = sevaId;
            }
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            }
            if (nameInput) {
                setTimeout(() => nameInput.focus(), 450);
            }
        });
    });
}

function initAjaxBooking() {
    const form = document.getElementById('vazhipaduForm');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const submitBtn = document.getElementById('bookingSubmitBtn');
        const receiptBox = document.getElementById('bookingReceiptBox');
        const errorBox = document.getElementById('bookingErrorBox');

        const payload = {
            devoteeName: document.getElementById('devoteeName')?.value || '',
            nakshatra: document.getElementById('nakshatra')?.value || '',
            preferredDate: document.getElementById('preferredDate')?.value || '',
            vazhipaduId: document.getElementById('vazhipaduId')?.value || '',
            contactInfo: document.getElementById('contactInfo')?.value || '',
            sankalpamNote: document.getElementById('sankalpamNote')?.value || ''
        };

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = currentLanguage === 'ml' ? 'സങ്കൽപം രജിസ്റ്റർ ചെയ്യുന്നു...' : 'Registering Sankalpam...';
        }

        try {
            const response = await fetch('/api/vazhipadu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Could not register Sankalpam. Please verify the details.');
            }

            if (errorBox) errorBox.classList.add('hidden');
            if (receiptBox) {
                document.getElementById('receiptRef').textContent = data.referenceId;
                document.getElementById('receiptName').textContent = data.devoteeName;
                document.getElementById('receiptStar').textContent = data.nakshatra;
                document.getElementById('receiptSeva').textContent = data.vazhipaduName;
                document.getElementById('receiptStar').dataset.originalLanguageText = data.nakshatra;
                document.getElementById('receiptSeva').dataset.originalLanguageText = data.vazhipaduName;
                translateDynamicText(currentLanguage);
                document.getElementById('receiptAmount').textContent = '₹' + data.amountInr;
                document.getElementById('receiptDate').textContent = data.preferredDate;
                document.getElementById('receiptTime').textContent = data.submittedAt;
                receiptBox.classList.remove('hidden');
                receiptBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            form.reset();
        } catch (err) {
            if (receiptBox) receiptBox.classList.add('hidden');
            if (errorBox) {
                errorBox.textContent = err.message;
                errorBox.dataset.originalLanguageText = err.message;
                translateDynamicText(currentLanguage);
                errorBox.classList.remove('hidden');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = currentLanguage === 'ml' ? malayalamTranslations['form.confirm'] : 'Confirm Sankalpam Slip';
            }
        }
    });
}

function initGalleryLightbox() {
    const cards = Array.from(document.querySelectorAll('.gallery-card'));
    const lightbox = document.getElementById('galleryLightbox');
    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const subtitle = document.getElementById('lightboxSubtitle');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    if (!cards.length || !lightbox || !img) return;

    let currentIndex = 0;

    function openAt(index) {
        currentIndex = (index + cards.length) % cards.length;
        const card = cards[currentIndex];
        img.src = card.dataset.img || '';
        img.alt = card.dataset.title || 'Temple image';
        const cardTitle = card.dataset.title || '';
        const cardSubtitle = card.dataset.subtitle || '';
        title.textContent = currentLanguage === 'ml'
            ? malayalamDynamicTranslations[cardTitle] || cardTitle
            : cardTitle;
        subtitle.textContent = currentLanguage === 'ml'
            ? malayalamDynamicTranslations[cardSubtitle] || cardSubtitle
            : cardSubtitle;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    }

    cards.forEach((card, idx) => {
        card.addEventListener('click', () => openAt(idx));
    });

    closeBtn?.addEventListener('click', closeLightbox);
    prevBtn?.addEventListener('click', () => openAt(currentIndex - 1));
    nextBtn?.addEventListener('click', () => openAt(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
        if (e.key === 'ArrowRight') openAt(currentIndex + 1);
    });
}

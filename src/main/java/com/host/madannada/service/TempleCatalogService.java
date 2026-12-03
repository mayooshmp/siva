package com.host.madannada.service;

import com.host.madannada.model.BookingReceipt;
import com.host.madannada.model.BookingRequest;
import com.host.madannada.model.FestivalEvent;
import com.host.madannada.model.GalleryItem;
import com.host.madannada.model.PoojaTiming;
import com.host.madannada.model.VazhipaduItem;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class TempleCatalogService {

        private final AtomicInteger receiptSequence = new AtomicInteger(1001);
        private final List<BookingReceipt> recentBookings = new CopyOnWriteArrayList<>();

        private final List<PoojaTiming> poojaTimings = List.of(
                        new PoojaTiming(
                                        "Nada Opening & Nirmalya Darshanam",
                                        "നിർമ്മാല്യ ദർശനം",
                                        "5:00 AM – 5:30 AM",
                                        "Morning",
                                        "Sacred dawn opening of the sanctum sanctorum with Abhishekam of the previous day's floral garlands."),
                        new PoojaTiming(
                                        "Usha Pooja & Jaladhara",
                                        "ഉഷഃപൂജ",
                                        "6:00 AM – 7:00 AM",
                                        "Morning",
                                        "Early morning Vedic worship accompanied by sacred Jaladhara and Bilva leaf offerings to Lord Shiva."),
                        new PoojaTiming(
                                        "Pantheeradi & Uchha Pooja",
                                        "പന്തീരടി & ഉച്ചപൂജ",
                                        "9:00 AM – 10:30 AM",
                                        "Morning",
                                        "Mid-morning and midday naivedyam offerings followed by sanctum closing at 11:00 AM."),
                        new PoojaTiming(
                                        "Evening Nada Opening & Deeparadhana",
                                        "ദീപാരാധന",
                                        "5:00 PM – 6:45 PM",
                                        "Evening",
                                        "Temple lamps (Nilavilakku) are lit across the Nalambalam and Chuttambalam with evening camphor aarti at sunset."),
                        new PoojaTiming(
                                        "Athazha Pooja & Nada Closing",
                                        "അത്താഴപൂജ",
                                        "7:30 PM – 8:00 PM",
                                        "Evening",
                                        "Final evening worship and Tripuka before the sanctum closes for the night."));

        private final List<VazhipaduItem> vazhipaduItems = List.of(
                        new VazhipaduItem(
                                        "jaladhara",
                                        "Jaladhara (Dhara)",
                                        "ജലധാര",
                                        "Abhishekam",
                                        50,
                                        "Continuous sacred water stream poured over the Shiva Lingam for peace, cooling energy, and spiritual clarity."),
                        new VazhipaduItem(
                                        "bilva-archana",
                                        "Koovala Mala & Archana",
                                        "കൂവളമാല & അർച്ചന",
                                        "Archana",
                                        75,
                                        "Offering of fresh sacred Bilva (Koovalam) leaves and garlands with Ashtottara Shatanamavali chanting."),
                        new VazhipaduItem(
                                        "mrityunjaya-homam",
                                        "Mrityunjaya Homam",
                                        "മൃത്യുഞ്ജയ ഹോമം",
                                        "Homam",
                                        501,
                                        "Vedic fire ritual invoking Lord Mrityunjaya for longevity, healing, and protection from adversities."),
                        new VazhipaduItem(
                                        "rudrabhishekam",
                                        "Rudrabhishekam",
                                        "രുദ്രാഭിഷേകം",
                                        "Abhishekam",
                                        351,
                                        "Ceremonial abhishekam accompanied by Sri Rudram chanting for harmony, prosperity, and inner strength."),
                        new VazhipaduItem(
                                        "pinvilakku",
                                        "Neyvilakku / Pinvilakku",
                                        "നെയ്‌വിളക്ക് / പിൻവിളക്ക്",
                                        "Lamp Offering",
                                        50,
                                        "Lighting sacred ghee lamps inside the sanctum perimeter seeking divine illumination and family well-being."),
                        new VazhipaduItem(
                                        "ayushya-pushpanjali",
                                        "Ayushya Suktha Pushpanjali",
                                        "ആയുഷ്യസൂക്ത പുഷ്പാഞ്ജലി",
                                        "Archana",
                                        101,
                                        "Floral archana performed with Ayushya Suktam hymns dedicated on the devotee's birth star (Nakshatra)."),
                        new VazhipaduItem(
                                        "karuka-homam",
                                        "Karuka Homam",
                                        "കറുക ഹോമം",
                                        "Homam",
                                        251,
                                        "Traditional Kerala Vedic homam using sacred Bermuda grass (Karuka) for children's health and vitality."),
                        new VazhipaduItem(
                                        "pradosha-pooja",
                                        "Pradosha Special Pooja",
                                        "പ്രദോഷ പൂജ",
                                        "Special",
                                        201,
                                        "Auspicious twilight worship performed on Trayodashi evenings dedicated to Lord Shiva and Nandi."));

        private final List<FestivalEvent> festivals = List.of(
                        new FestivalEvent(
                                        "Mahashivaratri",
                                        "Kumbham (Feb – Mar)",
                                        "Night-long Jagaran & Special Abhishekam",
                                        "The premier observance of the temple featuring night-long vigil (Jagaran), special Rudrabhishekam, Vilakku illumination, and continuous Panchakshari chanting."),
                        new FestivalEvent(
                                        "Meena Atham Maholsavam",
                                        "Meenam – Atham Star (Mar – Apr)",
                                        "Annual Temple Festival & Procession",
                                        "A vibrant annual festival celebrated in the Malayalam month of Meenam on the Atham star day, marked by traditional rituals, cultural programs, and ceremonial processions."),
                        new FestivalEvent(
                                        "Samooha Pongala",
                                        "Annual Community Offering",
                                        "Sacred Earthen-Pot Offering",
                                        "Devotees gather across the temple courtyard to prepare traditional offerings of rice, jaggery, and coconut in earthen pots, invoking collective grace and prosperity."),
                        new FestivalEvent(
                                        "Pradosha Vratham",
                                        "Bi-monthly Trayodashi",
                                        "Twilight Abhishekams & Deeparadhana",
                                        "Observed twice every lunar month during the sacred evening twilight hours with special Abhishekam and floral decoration."));

        private final List<GalleryItem> galleryItems = List.of(
                        new GalleryItem(
                                        "sanctum-aerial",
                                        "Kottayathukonam Madannada Temple Complex",
                                        "Aerial view of the traditional Kerala terracotta-tiled Nalambalam nestled amidst the serene groves of Mudakkal.",
                                        "/pics/temple.png",
                                        "Aerial view of Mudakkal Kottayathukonam Madannada Siva Temple with terracotta roof and Lord Shiva",
                                        "Temple Grounds"),
                        new GalleryItem(
                                        "himalayan-dhyana",
                                        "Kailasa Dhyana Swaroopam",
                                        "Lord Shiva seated in serene Himalayan meditation beside the sacred dhuni, Damaru, and Trishul.",
                                        "/pics/ssivHmlya.jpeg",
                                        "Lord Shiva meditating on Mount Kailash with Trishul, Damaru, and sacred fire",
                                        "Sacred Vision"),
                        new GalleryItem(
                                        "trishul-swaroopam",
                                        "Sri Parameswara — Trishul Dhari",
                                        "Standing form of Lord Shiva adorning the crescent moon, Vasuki, rudraksha, and the radiant Trishul.",
                                        "/pics/Siva%20-%20Copy.jpg",
                                        "Standing portrait of Lord Shiva holding the sacred Trishul",
                                        "Deity Darshan"));

        private final List<String> nakshatras = List.of(
                        "Aswathi", "Bharani", "Karthika", "Rohini", "Makayiram", "Thiruvathira",
                        "Punartham", "Pooyam", "Ayilyam", "Makam", "Pooram", "Uthram",
                        "Atham", "Chithira", "Chothi", "Vishakham", "Anizham", "Thrikketta",
                        "Moolam", "Pooradam", "Uthradam", "Thiruvonam", "Avittam", "Chathayam",
                        "Pooruruttathi", "Uthrattathi", "Revathi");

        public List<PoojaTiming> getPoojaTimings() {
                return poojaTimings;
        }

        public List<VazhipaduItem> getVazhipaduItems() {
                return vazhipaduItems;
        }

        public List<String> getVazhipaduCategories() {
                return vazhipaduItems.stream()
                                .map(VazhipaduItem::category)
                                .distinct()
                                .toList();
        }

        public List<FestivalEvent> getFestivals() {
                return festivals;
        }

        public List<GalleryItem> getGalleryItems() {
                return galleryItems;
        }

        public List<String> getNakshatras() {
                return nakshatras;
        }

        public List<BookingReceipt> getRecentBookings() {
                return List.copyOf(recentBookings);
        }

        public Optional<VazhipaduItem> findVazhipaduById(String id) {
                return vazhipaduItems.stream()
                                .filter(item -> item.id().equals(id))
                                .findFirst();
        }

        public BookingReceipt registerBooking(BookingRequest request) {
                String name = safeTrim(request.getDevoteeName());
                if (name.isEmpty()) {
                        throw new IllegalArgumentException("Please enter the devotee's name for the Sankalpam.");
                }

                VazhipaduItem item = findVazhipaduById(safeTrim(request.getVazhipaduId()))
                                .orElseThrow(() -> new IllegalArgumentException(
                                                "Please select a valid Vazhipadu offering."));

                String nakshatra = safeTrim(request.getNakshatra());
                if (nakshatra.isEmpty()) {
                        nakshatra = "Not specified";
                }

                String preferredDate = safeTrim(request.getPreferredDate());
                if (preferredDate.isEmpty()) {
                        preferredDate = LocalDate.now().plusDays(1).toString();
                }

                String note = safeTrim(request.getSankalpamNote());
                String referenceId = "MKM-" + receiptSequence.getAndIncrement();

                BookingReceipt receipt = new BookingReceipt(
                                referenceId,
                                name,
                                nakshatra,
                                item.name(),
                                item.amountInr(),
                                preferredDate,
                                note,
                                BookingReceipt.formatTimestamp(LocalDateTime.now()));

                recentBookings.add(0, receipt);
                if (recentBookings.size() > 5) {
                        recentBookings.remove(recentBookings.size() - 1);
                }
                return receipt;
        }

        private String safeTrim(String value) {
                return value == null ? "" : value.trim();
        }
}

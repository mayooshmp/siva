package com.host.madannada.controller;

import com.host.madannada.model.BookingReceipt;
import com.host.madannada.model.BookingRequest;
import com.host.madannada.service.TempleCatalogService;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.time.LocalDate;
import java.util.Map;

@Controller
public class TempleController {

    private final TempleCatalogService catalogService;

    public TempleController(TempleCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping("/")
    public String home(Model model) {
        populateTempleModel(model);
        if (!model.containsAttribute("bookingRequest")) {
            BookingRequest defaultRequest = new BookingRequest();
            defaultRequest.setPreferredDate(LocalDate.now().plusDays(1).toString());
            defaultRequest.setVazhipaduId("jaladhara");
            model.addAttribute("bookingRequest", defaultRequest);
        }
        return "index";
    }

    @PostMapping("/vazhipadu/book")
    public String submitVazhipadu(
            @ModelAttribute BookingRequest bookingRequest,
            RedirectAttributes redirectAttributes
    ) {
        try {
            BookingReceipt receipt = catalogService.registerBooking(bookingRequest);
            redirectAttributes.addFlashAttribute("bookingReceipt", receipt);
        } catch (IllegalArgumentException ex) {
            redirectAttributes.addFlashAttribute("bookingError", ex.getMessage());
            redirectAttributes.addFlashAttribute("bookingRequest", bookingRequest);
        }
        return "redirect:/#vazhipadu-booking";
    }

    @PostMapping("/api/vazhipadu")
    @ResponseBody
    public ResponseEntity<?> submitVazhipaduApi(@RequestBody BookingRequest bookingRequest) {
        try {
            BookingReceipt receipt = catalogService.registerBooking(bookingRequest);
            return ResponseEntity.ok(receipt);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    private void populateTempleModel(Model model) {
        model.addAttribute("templeName", "Mudakkal Kottayathukonam Madannada Siva Temple");
        model.addAttribute("malayalamTitle", "മുദാക്കൽ കോട്ടയത്തുകോണം മാടൻനട ശിവക്ഷേത്രം");
        model.addAttribute("locationLine", "Elamba-Mudakkal, Attingal, Thiruvananthapuram, Kerala – 695103");
        model.addAttribute("poojaTimings", catalogService.getPoojaTimings());
        model.addAttribute("vazhipaduItems", catalogService.getVazhipaduItems());
        model.addAttribute("vazhipaduCategories", catalogService.getVazhipaduCategories());
        model.addAttribute("festivals", catalogService.getFestivals());
        model.addAttribute("galleryItems", catalogService.getGalleryItems());
        model.addAttribute("nakshatras", catalogService.getNakshatras());
        model.addAttribute("recentBookings", catalogService.getRecentBookings());
    }
}

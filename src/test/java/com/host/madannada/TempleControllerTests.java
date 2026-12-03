package com.host.madannada;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class TempleControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void homePageRendersTempleContentAndAllThreePics() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Mudakkal Kottayathukonam Madannada Siva Temple")))
                .andExpect(content().string(containsString("മുദാക്കൽ കോട്ടയത്തുകോണം മാടൻനട ശിവക്ഷേത്രം")))
                .andExpect(content().string(containsString("/pics/temple.png")))
                .andExpect(content().string(containsString("/pics/ssivHmlya.jpeg")))
                .andExpect(content().string(containsString("/pics/Siva%20-%20Copy.jpg")));
    }

    @Test
    void staticPicsAndAssetsAreServed() throws Exception {
        mockMvc.perform(get("/pics/temple.png")).andExpect(status().isOk());
        mockMvc.perform(get("/pics/ssivHmlya.jpeg")).andExpect(status().isOk());
        mockMvc.perform(get("/pics/Siva - Copy.jpg")).andExpect(status().isOk());
        mockMvc.perform(get("/css/style.css")).andExpect(status().isOk());
        mockMvc.perform(get("/js/main.js")).andExpect(status().isOk());
    }

    @Test
    void vazhipaduApiRegistersBookingAndValidatesInput() throws Exception {
        String validJson = """
                {
                  "devoteeName": "Arjun Nair",
                  "nakshatra": "Thiruvathira",
                  "vazhipaduId": "mrityunjaya-homam",
                  "preferredDate": "2026-12-10",
                  "sankalpamNote": "Family well-being"
                }
                """;

        mockMvc.perform(post("/api/vazhipadu")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.referenceId").value(containsString("MKM-")))
                .andExpect(jsonPath("$.devoteeName").value("Arjun Nair"))
                .andExpect(jsonPath("$.vazhipaduName").value("Mrityunjaya Homam"))
                .andExpect(jsonPath("$.amountInr").value(501));

        String invalidJson = """
                {
                  "devoteeName": "   ",
                  "vazhipaduId": "jaladhara"
                }
                """;

        mockMvc.perform(post("/api/vazhipadu")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").exists());
    }

    @Test
    void formSubmissionRedirectsToBookingSection() throws Exception {
        mockMvc.perform(post("/vazhipadu/book")
                        .param("devoteeName", "Lakshmi")
                        .param("nakshatra", "Aswathi")
                        .param("vazhipaduId", "jaladhara")
                        .param("preferredDate", "2026-12-12"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/#vazhipadu-booking"));
    }
}

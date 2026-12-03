package com.host.madannada.model;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public record BookingReceipt(
        String referenceId,
        String devoteeName,
        String nakshatra,
        String vazhipaduName,
        int amountInr,
        String preferredDate,
        String sankalpamNote,
        String submittedAt
) {
    public static String formatTimestamp(LocalDateTime time) {
        return time.format(DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a"));
    }
}

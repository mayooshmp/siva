package com.host.madannada.model;

public record GalleryItem(
        String id,
        String title,
        String subtitle,
        String imageUrl,
        String altText,
        String badge
) {
}

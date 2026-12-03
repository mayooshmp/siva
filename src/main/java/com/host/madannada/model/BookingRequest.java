package com.host.madannada.model;

public class BookingRequest {
    private String devoteeName;
    private String nakshatra;
    private String vazhipaduId;
    private String preferredDate;
    private String contactInfo;
    private String sankalpamNote;

    public String getDevoteeName() {
        return devoteeName;
    }

    public void setDevoteeName(String devoteeName) {
        this.devoteeName = devoteeName;
    }

    public String getNakshatra() {
        return nakshatra;
    }

    public void setNakshatra(String nakshatra) {
        this.nakshatra = nakshatra;
    }

    public String getVazhipaduId() {
        return vazhipaduId;
    }

    public void setVazhipaduId(String vazhipaduId) {
        this.vazhipaduId = vazhipaduId;
    }

    public String getPreferredDate() {
        return preferredDate;
    }

    public void setPreferredDate(String preferredDate) {
        this.preferredDate = preferredDate;
    }

    public String getContactInfo() {
        return contactInfo;
    }

    public void setContactInfo(String contactInfo) {
        this.contactInfo = contactInfo;
    }

    public String getSankalpamNote() {
        return sankalpamNote;
    }

    public void setSankalpamNote(String sankalpamNote) {
        this.sankalpamNote = sankalpamNote;
    }
}

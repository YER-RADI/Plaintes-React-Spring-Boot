package com.plaintes.dto;

import com.plaintes.model.Notification;

import java.time.LocalDateTime;

public class NotificationDto {
    private Long id;
    private String message;
    private boolean lue;
    private LocalDateTime date;
    private Long plainteId;
    private String plainteTitre;

    public static NotificationDto fromEntity(Notification n) {
        NotificationDto dto = new NotificationDto();
        dto.id = n.getId();
        dto.message = n.getMessage();
        dto.lue = n.isLue();
        dto.date = n.getDate();
        dto.plainteId = n.getPlainte().getId();
        dto.plainteTitre = n.getPlainte().getTitre();
        return dto;
    }

    public Long getId() { return id; }
    public String getMessage() { return message; }
    public boolean isLue() { return lue; }
    public LocalDateTime getDate() { return date; }
    public Long getPlainteId() { return plainteId; }
    public String getPlainteTitre() { return plainteTitre; }
    public void setId(Long id) { this.id = id; }
    public void setMessage(String message) { this.message = message; }
    public void setLue(boolean lue) { this.lue = lue; }
    public void setDate(LocalDateTime date) { this.date = date; }
    public void setPlainteId(Long plainteId) { this.plainteId = plainteId; }
    public void setPlainteTitre(String plainteTitre) { this.plainteTitre = plainteTitre; }
}

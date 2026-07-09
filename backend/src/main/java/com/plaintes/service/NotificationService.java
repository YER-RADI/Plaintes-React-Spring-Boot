package com.plaintes.service;

import com.plaintes.dto.NotificationDto;
import com.plaintes.model.Notification;
import com.plaintes.model.Plainte;
import com.plaintes.model.User;
import com.plaintes.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public void notify(User destinataire, Plainte plainte, String message) {
        Notification n = new Notification();
        n.setDestinataire(destinataire);
        n.setPlainte(plainte);
        n.setMessage(message);
        notificationRepository.save(n);
    }

    @Transactional
    public List<NotificationDto> listAndMarkRead(User currentUser) {
        List<Notification> notifs = notificationRepository.findByDestinataireOrderByDateDesc(currentUser);
        List<NotificationDto> dtos = notifs.stream().map(NotificationDto::fromEntity).collect(Collectors.toList());
        notifs.stream().filter(n -> !n.isLue()).forEach(n -> n.setLue(true));
        notificationRepository.saveAll(notifs);
        return dtos;
    }

    public long unreadCount(User currentUser) {
        return notificationRepository.countByDestinataireAndLueFalse(currentUser);
    }

    public List<NotificationDto> unread(User currentUser) {
        return notificationRepository.findByDestinataireAndLueFalse(currentUser).stream()
                .map(NotificationDto::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public void markPlainteNotificationsRead(User currentUser, Plainte plainte) {
        List<Notification> notifs = notificationRepository.findByDestinataireAndPlainteAndLueFalse(currentUser, plainte);
        notifs.forEach(n -> n.setLue(true));
        notificationRepository.saveAll(notifs);
    }
}

package com.plaintes.repository;

import com.plaintes.model.Notification;
import com.plaintes.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByDestinataireOrderByDateDesc(User destinataire);
    List<Notification> findByDestinataireAndLueFalse(User destinataire);
    List<Notification> findByDestinataireAndPlainteAndLueFalse(User destinataire, com.plaintes.model.Plainte plainte);
    long countByDestinataireAndLueFalse(User destinataire);
}

package com.plaintes.repository;

import com.plaintes.model.Plainte;
import com.plaintes.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.List;

public interface PlainteRepository extends JpaRepository<Plainte, Long>, JpaSpecificationExecutor<Plainte> {
    List<Plainte> findByCitoyenOrderByDateSoumissionDesc(User citoyen);
    List<Plainte> findAllByOrderByDateSoumissionDesc();

    long countByCitoyen(User citoyen);
    long countByCitoyenAndStatut(User citoyen, com.plaintes.model.Statut statut);
    long countByStatut(com.plaintes.model.Statut statut);
    long countByPriorite(com.plaintes.model.Priorite priorite);
    long countByCategorie(com.plaintes.model.Categorie categorie);
}

package com.blood.service;

import com.blood.dto.DonorDtos;
import com.blood.model.Donor;
import com.blood.model.User;
import com.blood.repository.DonorRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DonorService {

    private final DonorRepository repo;
    private final UserService userService;

    public DonorService(DonorRepository repo, UserService userService) {
        this.repo = repo;
        this.userService = userService;
    }

    @Transactional
    public Donor create(DonorDtos.CreateDonorRequest r, String username) {
        User user = userService.findByUsername(username);
        Donor donor = Donor.builder()
                .name(r.name())
                .bloodGroup(r.bloodGroup().toUpperCase())
                .city(r.city())
                .phone(r.phone())
                .lastDonated(r.lastDonated())
                .user(user)
                .availability(true)
                .build();
        return repo.save(donor);
    }

    public Donor get(Integer id) {
        return repo.findById(id).orElseThrow(() -> new IllegalArgumentException("Donor not found"));
    }

    public List<Donor> search(String bloodGroup, String city, Boolean availability) {
        Specification<Donor> spec = (root, q, cb) -> {
            var predicates = new java.util.ArrayList<Predicate>();
            if (bloodGroup != null && !bloodGroup.isBlank()) {
                predicates.add(cb.equal(root.get("bloodGroup"), bloodGroup.toUpperCase()));
            }
            if (city != null && !city.isBlank()) {
                predicates.add(cb.equal(root.get("city"), city));
            }
            if (availability != null) {
                predicates.add(cb.equal(root.get("availability"), availability));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return repo.findAll(spec);
    }

    @Transactional
    public Donor update(Integer id, DonorDtos.UpdateDonorRequest r, String username) {
        Donor donor = get(id);
        User actor = userService.findByUsername(username);
        if (!isAdmin(actor) && (donor.getUser() == null || !donor.getUser().getUsername().equals(username))) {
            throw new AccessDeniedException("Not allowed");
        }
        donor.setName(r.name());
        donor.setBloodGroup(r.bloodGroup().toUpperCase());
        donor.setCity(r.city());
        donor.setPhone(r.phone());
        if (r.availability() != null) donor.setAvailability(r.availability());
        donor.setLastDonated(r.lastDonated());
        return repo.save(donor);
    }

    @Transactional
    public void delete(Integer id, String username) {
        Donor donor = get(id);
        User actor = userService.findByUsername(username);
        if (!isAdmin(actor)) {
            throw new AccessDeniedException("Admin only");
        }
        repo.delete(donor);
    }

    @Transactional
    public Donor setAvailability(Integer id, boolean available, String username) {
        Donor donor = get(id);
        User actor = userService.findByUsername(username);
        if (!isAdmin(actor) && (donor.getUser() == null || !donor.getUser().getUsername().equals(username))) {
            throw new AccessDeniedException("Not allowed");
        }
        donor.setAvailability(available);
        return repo.save(donor);
    }

    private boolean isAdmin(User u) {
        return u.getRole() == User.Role.ADMIN;
    }
}
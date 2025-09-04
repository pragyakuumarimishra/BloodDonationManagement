package com.blood.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.Instant;

@Entity
@Table(name = "donors")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Donor {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable=false, length=100)
    private String name;

    @Column(nullable=false, length=5)
    private String bloodGroup;

    @Column(nullable=false, length=50)
    private String city;

    @Column(nullable=false, length=15)
    private String phone;

    @Column(nullable=false)
    private boolean availability = true;

    private LocalDate lastDonated;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="user_id")
    private User user;

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @Column(nullable = false)
    private Instant updatedAt = Instant.now();

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
    }
}
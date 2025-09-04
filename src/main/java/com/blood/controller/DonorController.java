package com.blood.controller;

import com.blood.dto.DonorDtos.*;
import com.blood.model.Donor;
import com.blood.service.DonorService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donors")
public class DonorController {

    private final DonorService service;

    public DonorController(DonorService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<DonorResponse> create(@Valid @RequestBody CreateDonorRequest r,
                                                @AuthenticationPrincipal UserDetails user) {
        Donor d = service.create(r, user.getUsername());
        return ResponseEntity.ok(toResp(d));
    }

    @GetMapping
    public ResponseEntity<List<DonorResponse>> search(@RequestParam(required = false) String bloodGroup,
                                                      @RequestParam(required = false) String city,
                                                      @RequestParam(required = false) Boolean availability) {
        return ResponseEntity.ok(
                service.search(bloodGroup, city, availability)
                        .stream().map(this::toResp).toList()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DonorResponse> get(@PathVariable Integer id) {
        return ResponseEntity.ok(toResp(service.get(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DonorResponse> update(@PathVariable Integer id,
                                                @Valid @RequestBody UpdateDonorRequest r,
                                                @AuthenticationPrincipal UserDetails user) {
        Donor d = service.update(id, r, user.getUsername());
        return ResponseEntity.ok(toResp(d));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id,
                                       @AuthenticationPrincipal UserDetails user) {
        service.delete(id, user.getUsername());
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/availability")
    public ResponseEntity<DonorResponse> setAvailability(@PathVariable Integer id,
                                                         @RequestParam boolean value,
                                                         @AuthenticationPrincipal UserDetails user) {
        Donor d = service.setAvailability(id, value, user.getUsername());
        return ResponseEntity.ok(toResp(d));
    }

    private DonorResponse toResp(Donor d) {
        return new DonorResponse(
                d.getId(),
                d.getName(),
                d.getBloodGroup(),
                d.getCity(),
                d.getPhone(),
                d.isAvailability(),
                d.getLastDonated()
        );
    }
}
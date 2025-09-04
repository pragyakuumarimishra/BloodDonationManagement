package com.blood.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDate;

public class DonorDtos {

    public record CreateDonorRequest(
            @NotBlank @Size(max=100) String name,
            @Pattern(regexp="^(A|B|AB|O)[+-]$", message="Invalid blood group") String bloodGroup,
            @NotBlank @Size(max=50) String city,
            @NotBlank @Size(max=15) String phone,
            LocalDate lastDonated
    ) {}

    public record UpdateDonorRequest(
            @NotBlank @Size(max=100) String name,
            @Pattern(regexp="^(A|B|AB|O)[+-]$") String bloodGroup,
            @NotBlank @Size(max=50) String city,
            @NotBlank @Size(max=15) String phone,
            Boolean availability,
            LocalDate lastDonated
    ) {}

    public record DonorResponse(
            Integer id,
            String name,
            String bloodGroup,
            String city,
            String phone,
            boolean availability,
            LocalDate lastDonated
    ) {}
}
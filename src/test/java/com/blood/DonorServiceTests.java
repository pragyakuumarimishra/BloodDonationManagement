package com.blood;

import com.blood.dto.DonorDtos;
import com.blood.model.Donor;
import com.blood.model.User;
import com.blood.repository.DonorRepository;
import com.blood.service.DonorService;
import com.blood.service.UserService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

public class DonorServiceTests {

    @Test
    void createDonor() {
        DonorRepository repo = Mockito.mock(DonorRepository.class);
        UserService userService = Mockito.mock(UserService.class);
        DonorService service = new DonorService(repo, userService);
        User user = User.builder().id(1).username("alice").role(User.Role.DONOR).build();
        Mockito.when(userService.findByUsername("alice")).thenReturn(user);

        DonorDtos.CreateDonorRequest req = new DonorDtos.CreateDonorRequest(
                "Alice","O+","Delhi","9999999999", LocalDate.now()
        );

        Mockito.when(repo.save(Mockito.any())).thenAnswer(inv -> {
            Donor d = inv.getArgument(0);
            d.setId(42);
            return d;
        });

        Donor d = service.create(req,"alice");
        assertThat(d.getId()).isEqualTo(42);
        assertThat(d.getBloodGroup()).isEqualTo("O+");
    }
}
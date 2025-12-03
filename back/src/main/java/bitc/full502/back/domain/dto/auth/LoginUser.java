package bitc.full502.back.domain.dto.auth;

import bitc.full502.back.domain.entity.UserRole;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class LoginUser {

  private Long id;
  private String loginId;
  private String name;
  private UserRole role;
  private String phone;
  private LocalDateTime createdAt;
}

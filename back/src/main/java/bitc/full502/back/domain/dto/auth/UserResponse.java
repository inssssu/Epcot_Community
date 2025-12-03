package bitc.full502.back.domain.dto.auth;

import bitc.full502.back.domain.entity.UserEntity;
import bitc.full502.back.domain.entity.UserRole;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Builder
public class UserResponse {

  private Long id;
  private String loginId;
  private String name;
  private String phone;
  private UserRole role;
  private LocalDate createdAt;


  public static UserResponse from(UserEntity user) {
    return UserResponse.builder()
        .id(user.getId())
        .loginId(user.getLoginId())
        .name(user.getName())
        .phone(user.getPhone())
        .role(user.getRole())
        .createdAt(LocalDate.from(user.getCreatedAt()))
        .build();
  }
}

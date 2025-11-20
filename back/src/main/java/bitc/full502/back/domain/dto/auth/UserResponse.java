package bitc.full502.back.domain.dto.auth;

import bitc.full502.back.domain.entity.UserEntity;
import bitc.full502.back.domain.entity.UserRole;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class UserResponse {

  private Long id;
  private String loginId;
  private String name;
  private String phone;
  private UserRole role;
  private LocalDateTime createdAt;
  private LocalDateTime lastLoginAt;

  public static UserResponse from(UserEntity user) {
    return UserResponse.builder()
        .id(user.getId())
        .loginId(user.getLoginId())
        .name(user.getName())
        .phone(user.getPhone())
        .role(user.getRole())
        .createdAt(user.getCreatedAt())
        .lastLoginAt(user.getLastLoginAt())
        .build();
  }
}

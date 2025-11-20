package bitc.full502.back.domain.dto.auth;

import bitc.full502.back.domain.entity.UserRole;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginUser {

  private Long id;
  private String loginId;
  private String name;
  private UserRole role;

}

package bitc.full502.back.domain.dto.auth;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginRequest {

  private String loginId;
  private String password;
}

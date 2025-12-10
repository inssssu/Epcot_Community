package bitc.full502.back.service;

import bitc.full502.back.config.PasswordEncoderUtil;
import bitc.full502.back.domain.dto.auth.*;
import bitc.full502.back.domain.entity.UserEntity;
import bitc.full502.back.domain.entity.UserRole;
import bitc.full502.back.domain.repository.LoginHistoryRepository;
import bitc.full502.back.domain.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthService {

  public static final String SESSION_KEY = "LOGIN_USER";

  private final UserRepository userRepository;
  private final LoginHistoryRepository loginHistoryRepository;
  private final PasswordEncoderUtil passwordEncoder;

  public UserResponse join(JoinRequest request) {

    // 아이디 중복 체크
    if (userRepository.existsByLoginId(request.getLoginId())) {
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST, "이미 사용 중인 아이디입니다."
      );
    }

    String encodedPw = passwordEncoder.encode(request.getPassword());

    UserEntity user = UserEntity.builder()
        .loginId(request.getLoginId())
        .passwordHash(encodedPw)
        .name(request.getName())
        .phone(request.getPhone())
        .role(UserRole.USER)
        .build();

    UserEntity saved = userRepository.save(user);
    return UserResponse.from(saved);
  }

  // 로그인 (세션 생성)
  public UserResponse login(LoginRequest request, HttpSession session) {

    UserEntity user = userRepository.findByLoginId(request.getLoginId())
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 일치하지 않습니다."
        ));

    if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
      throw new ResponseStatusException(
          HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 일치하지 않습니다."
      );
    }

    userRepository.save(user);

    // 세션에 로그인 정보 저장
    LoginUser loginUser = new LoginUser(
        user.getId(),
        user.getLoginId(),
        user.getName(),
        user.getRole(),
        user.getPhone(),
        user.getCreatedAt()
    );

    session.setAttribute(SESSION_KEY, loginUser);

    return UserResponse.from(user);
  }

  // 현재 로그인된 사용자 정보 조회
  public UserResponse me(HttpSession session) {

    LoginUser loginUser = (LoginUser) session.getAttribute(SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    UserEntity user = userRepository.findById(loginUser.getId())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "사용자를 찾을 수 없습니다."));

    return UserResponse.from(user);
  }

  // 로그아웃
  public void logout(HttpSession session) {
    session.invalidate();
  }

  // 로그인 히스토리
  public UserResponse login(
      LoginRequest request,
      HttpSession session,
      HttpServletRequest httpRequest
  ) {

//    String loginId
    return null;
  }

  @Transactional
  public UserResponse updateMyInfo(Long userId, MyInfoUpdateRequest request) {

    UserEntity user = userRepository.findById(userId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "사용자를 찾을 수 없습니다"));

    if (request.getPassword() != null && !request.getPassword().isBlank()) {
      String hashed = passwordEncoder.encode(request.getPassword());
      user.setPasswordHash(hashed);
    }

    if (request.getPhone() != null && !request.getPhone().isBlank()) {
      user.setPhone(request.getPhone());
    }

    return UserResponse.from(user);
  }
}


























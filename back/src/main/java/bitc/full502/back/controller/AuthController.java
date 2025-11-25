package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.auth.JoinRequest;
import bitc.full502.back.domain.dto.auth.LoginRequest;
import bitc.full502.back.domain.dto.auth.UserResponse;
import bitc.full502.back.service.AuthService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class AuthController {

  private final AuthService authService;

  // 회원가입
  @PostMapping("/join")
  public ResponseEntity<UserResponse> join(@RequestBody JoinRequest request) {
    UserResponse response = authService.join(request);
    return ResponseEntity.ok(response);
  }

  // 로그인
  @PostMapping("/login")
  public ResponseEntity<UserResponse> login(@RequestBody LoginRequest request, HttpSession session) {
    UserResponse response = authService.login(request, session);
    return ResponseEntity.ok(response);
  }
//
//  // 내 정보
//  @GetMapping("/me")
//  public ResponseEntity<UserResponse> me(HttpSession session) {
//    UserResponse response = authService.me(session);
//    return ResponseEntity.ok(response);
//  }
//
  // 로그아웃
  @PostMapping("/logout")
  public ResponseEntity<Void> logout(HttpSession session) {
    authService.logout(session);
    return ResponseEntity.ok().build();
  }
}

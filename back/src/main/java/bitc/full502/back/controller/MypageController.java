package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.auth.LoginUser;
import bitc.full502.back.domain.dto.auth.MyInfoUpdateRequest;
import bitc.full502.back.domain.dto.auth.UserResponse;
import bitc.full502.back.domain.dto.post.MyPostListResponse;
import bitc.full502.back.domain.dto.post.PostListResponse;
import bitc.full502.back.domain.dto.post.PostSummaryResponse;
import bitc.full502.back.service.AuthService;
import bitc.full502.back.service.PostService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/mypage")
@RequiredArgsConstructor
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class MypageController {

  private final PostService postService;
  private final AuthService authService;

  @GetMapping("/posts")
  public ResponseEntity<MyPostListResponse> getMyPostList(HttpSession session) {

    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    List<PostSummaryResponse> myPostList = postService.getMyPostList(loginUser.getId());

    return ResponseEntity.ok(new MyPostListResponse(myPostList));
  }

  @PutMapping("/profile")
  public ResponseEntity<UserResponse> updateMyInfo(@RequestBody MyInfoUpdateRequest request, HttpSession session) {
    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    UserResponse updated = authService.updateMyInfo(loginUser.getId(), request);
    return ResponseEntity.ok(updated);
  }
}

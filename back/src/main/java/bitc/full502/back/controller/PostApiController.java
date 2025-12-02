package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.auth.LoginUser;
import bitc.full502.back.domain.dto.post.PostDetailResponse;
import bitc.full502.back.domain.dto.post.PostListResponse;
import bitc.full502.back.domain.dto.post.PostWriteResponse;
import bitc.full502.back.domain.entity.PostEntity;
import bitc.full502.back.service.AuthService;
import bitc.full502.back.service.PostService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import lombok.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/board")
@RequiredArgsConstructor
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class PostApiController {

  private final PostService postService;

  // 게시글 목록 조회
  @GetMapping
  public ResponseEntity<PostListResponse> getPostList() {
    PostListResponse result = postService.getPostList();
    return ResponseEntity.ok(result);
  }

  // 게시글 작성
  @PostMapping("/write")
  public ResponseEntity<PostWriteResponse> writePost(
      @RequestParam("title") String title,
      @RequestParam(value = "content", required = false) String content,
      @RequestParam(value = "files", required = false) List<MultipartFile> files,
      HttpSession session
  ) throws Exception {

    // 로그인 체크
    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    if (title == null || title.trim().isEmpty()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "제목은 필수입니다");
    }

    PostEntity post = postService.createPostWithFile(
        loginUser.getId(),
        title,
        content,
        files
    );

    PostWriteResponse response = new PostWriteResponse(
        post.getId(),
        post.getTitle(),
        files != null && !files.isEmpty()
    );

    return ResponseEntity.ok(response);
  }

  // 상세 조회 & 조회수 증가
  @GetMapping("/detail/{postId}")
  public ResponseEntity<PostDetailResponse> getPostDetail(@PathVariable Long postId, HttpSession session) {
    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);

    PostDetailResponse dto = postService.getPostDetailAndIncreaseViewCount(postId);

    if (loginUser != null && loginUser.getLoginId().equals(dto.getLoginId())) {
      dto.setOwner(true);
    } else {
      dto.setOwner(false);
    }

    return ResponseEntity.ok(dto);
  }

  // 게시글 수정
  @PutMapping(
      value = "/{postId}",
      consumes = MediaType.MULTIPART_FORM_DATA_VALUE
  )
  public ResponseEntity<Void> updatePost(
      @PathVariable Long postId,
      @RequestParam("title") String title,
      @RequestParam(value = "content", required = false) String content,
      @RequestParam(value = "files", required = false) List<MultipartFile> files,
      @RequestParam(value = "deleteFileIds", required = false) List<Long> deleteFileIds,
      HttpSession session
  ) throws Exception {

    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    if (title == null || title.trim().isEmpty()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "제목은 필수입니다");
    }

    postService.updatePostWithFiles(
        postId,
        loginUser.getId(),
        title.trim(),
        content,
        files,
        deleteFileIds
    );

    return ResponseEntity.ok().build();
  }

  // 게시글 삭제
  @DeleteMapping("/{postId}")
  public ResponseEntity<Void> deletePost(
      @PathVariable Long postId,
      HttpSession session
  ) {

    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    postService.deletePost(postId, loginUser.getId());

    return ResponseEntity.noContent().build();
  }


}
























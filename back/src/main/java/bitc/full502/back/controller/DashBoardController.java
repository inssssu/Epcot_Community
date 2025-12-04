package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.file.FileListResponse;
import bitc.full502.back.domain.dto.post.PostListResponse;
import bitc.full502.back.domain.dto.post.PostSummaryResponse;
import bitc.full502.back.service.FileService;
import bitc.full502.back.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class DashBoardController {

  private final PostService postService;
  private final FileService fileService;

  @GetMapping("/recent/post")
  public ResponseEntity<PostListResponse> getRecentPostList() {
    PostListResponse recentPost = postService.getPostList();

    return ResponseEntity.ok(recentPost);
  }

  @GetMapping("/recent/file")
  public ResponseEntity<FileListResponse> getRecentFileList() {
    FileListResponse recentFile = fileService.getFileList();

    return ResponseEntity.ok(recentFile);
  }

//  @GetMapping("/list")
//  public ResponseEntity<FileListResponse> getFileList() {
//    FileListResponse fileList = fileService.getFileList();
//    return ResponseEntity.ok(fileList);
//  }
}

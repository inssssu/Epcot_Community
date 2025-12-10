package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.auth.LoginUser;
import bitc.full502.back.domain.dto.file.FileListResponse;
import bitc.full502.back.domain.entity.PostFileEntity;
import bitc.full502.back.domain.repository.PostFileRepository;
import bitc.full502.back.service.AuthService;
import bitc.full502.back.service.FileService;
import bitc.full502.back.service.FileStorageService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriUtils;

import java.net.MalformedURLException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.List;

@RestController
@RequestMapping("/api/file")
@RequiredArgsConstructor
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class FileApiController {

  private final FileService fileService;
  private final PostFileRepository postFileRepository;
  private final FileStorageService fileStorageService;

  @GetMapping("/list")
  public ResponseEntity<FileListResponse> getFileList() {
    FileListResponse fileList = fileService.getFileList();
    return ResponseEntity.ok(fileList);
  }

  @GetMapping("/list/{fileId}")
  public ResponseEntity<Resource> downloadFile(
      @PathVariable Long fileId,
      HttpSession session
  ) throws MalformedURLException {

    // 로그인 체크
    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    // 파일 메타데이터 조회
    PostFileEntity fileEntity = postFileRepository.findByIdAndIsDeletedFalse(fileId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "파일 정보를 찾을 수 없습니다"));

    // 실제 파일 Resource 로딩
    Resource resource = fileStorageService.loadAsResource(fileEntity.getFilePath());

    // 다운로드 카운트 증가
    Long current = fileEntity.getDownloadCount() == null ? 0L : fileEntity.getDownloadCount();
    fileEntity.setDownloadCount(current + 1);

    // 응답 헤더 구성 (파일명, 콘텐츠 타입)
    String originalName = fileEntity.getFileName();
    String encodedName = UriUtils.encode(originalName, StandardCharsets.UTF_8);

    String contentType = "application/octet-stream";
    try {
      String probe = Files.probeContentType(resource.getFile().toPath());
      if (probe != null) {

        contentType = probe;
      }
    } catch (Exception ignored) { }

    return ResponseEntity.ok()
        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; fileName=\"" + encodedName + "\"")
        .header(HttpHeaders.CONTENT_TYPE, contentType)
        .body(resource);
  }


//  @GetMapping("/list/{postId}")
//  public ResponseEntity<FileListResponse> downloadCount(@PathVariable Long postId, HttpSession session) {
//    FileListResponse fileList = fileService.getFileDownloadCount(postId);
//  }

}

package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.auth.LoginUser;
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
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriUtils;

import java.net.MalformedURLException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.Objects;

@RestController
@RequestMapping("/api/board/file")
@RequiredArgsConstructor
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class PostFileApiController {

  private final PostFileRepository postFileRepository;
  private final FileStorageService fileStorageService;
  private final FileService fileService;

  @GetMapping("/{fileId}")
  public ResponseEntity<Resource> downloadFile(
      @PathVariable Long fileId,
      HttpSession session
  ) throws Exception {

    LoginUser loginUser = (LoginUser) session.getAttribute(AuthService.SESSION_KEY);
    if (loginUser == null) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "로그인이 필요합니다");
    }

    FileService.DownloadResult result = fileService.getFileForDownload(fileId);
    String encodedName = UriUtils.encode(Objects.requireNonNull(result.getResource().getFilename()),  StandardCharsets.UTF_8);


    return ResponseEntity.ok()
        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + encodedName + "\"")
        .contentType(MediaType.APPLICATION_OCTET_STREAM)
        .body(result.getResource());

  }
}















































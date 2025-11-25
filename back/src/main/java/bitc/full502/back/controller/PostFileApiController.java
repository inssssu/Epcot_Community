//package bitc.full502.back.controller;
//
//import bitc.full502.back.domain.entity.PostFileEntity;
//import bitc.full502.back.domain.repository.PostFileRepository;
//import jakarta.annotation.Resource;
//import lombok.RequiredArgsConstructor;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.core.io.UrlResource;
//import org.springframework.http.HttpHeaders;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.stereotype.Controller;
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.PathVariable;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//import org.springframework.web.server.ResponseStatusException;
//import org.springframework.web.util.UriUtils;
//
//import java.io.IOException;
//import java.nio.charset.StandardCharsets;
//import java.nio.file.Files;
//import java.nio.file.Path;
//import java.nio.file.Paths;
//
//@RestController
//@RequestMapping("/api/files")
//@RequiredArgsConstructor
//public class PostFileApiController {
//
//  private final PostFileRepository postFileRepository;
//
//  @Value("${app.upload.rood-dir}")
//  private String uploadRootDir;
//
//  @GetMapping("/{fileId}/download")
//  public ResponseEntity<UrlResource> downloadFile(@PathVariable Long fileId) throws IOException {
//
//    PostFileEntity fileEntity = postFileRepository.findById(fileId)
//        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "파일을 찾을 수 없습니다"));
//
//    if (Boolean.TRUE.equals(fileEntity.getIsDeleted())) {
//      throw new ResponseStatusException(HttpStatus.GONE, "삭제된 파일입니다");
//    }
//
//    Path path = Paths.get(
//        uploadRootDir,
//        fileEntity.getFilePath(),
//        fileEntity.getStoredName()
//    );
//
//    if (!Files.exists(path)) {
//      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "서버에 파일이 존재하지 않습니다.");
//    }
//
//    UrlResource resource = new UrlResource(path.toUri());
//
//    String encodeName = UriUtils.encode(fileEntity.getOriginalName(), StandardCharsets.UTF_8);
//
//    return ResponseEntity.ok()
//        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + encodeName + "\"")
//        .header(HttpHeaders.CONTENT_LENGTH, String.valueOf(Files.size(path)))
//        .body(resource);
//  }
//}
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

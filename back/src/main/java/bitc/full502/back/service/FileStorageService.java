package bitc.full502.back.service;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FileStorageService {

  @Value("${app.upload.root-dir}")
  private String uploadRootDir;

  @Getter
  @AllArgsConstructor
  public static class StoredFileInfo {

    private String fileName;
    private String filePath;
    private long fileSize;
  }

  public StoredFileInfo store(MultipartFile file) throws IOException {
    if (file == null || file.isEmpty()) {
      return null;
    }

    String originalName = StringUtils.cleanPath(file.getOriginalFilename());
    if (originalName == null || originalName.isBlank()) {
      originalName = "file";
    }

    String ext = "";
    int dot = originalName.lastIndexOf('.');
    if (dot != -1) {
      ext = originalName.substring(dot);
    }

    // 실제 저장 파일명 (UUID + 확장자)
    String storedFileName = UUID.randomUUID().toString() + ext;

    // yyyy/MM/dd 구조
    String datePath = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy/MM/dd"));

    Path dirPath = Paths.get(uploadRootDir, datePath);
    Files.createDirectories(dirPath);

    Path targetPath = dirPath.resolve(storedFileName);
    file.transferTo(targetPath.toFile());

    // DB에는 상대경로 + 파일명까지 합쳐서 저장
    String relativePath = datePath + "/" + storedFileName;

    return new StoredFileInfo(
        originalName,
        relativePath,
        file.getSize()
    );
  }

  public Resource loadAsResource(String relativePath) throws MalformedURLException {

    if (relativePath == null || relativePath.isEmpty()) {
      throw new MalformedURLException("파일 경로가 비어 있습니다");
    }

    Path filePath = Paths.get(uploadRootDir).resolve(relativePath).normalize();
    Resource resource = new UrlResource(filePath.toUri());

    if (!resource.exists() || !resource.isReadable()) {
      throw new MalformedURLException("파일을 읽을 수 없습니다 : " + relativePath);
    }

    return resource;
  }
}























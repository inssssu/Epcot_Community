package bitc.full502.back.service;

import bitc.full502.back.domain.dto.file.FileListResponse;
import bitc.full502.back.domain.dto.file.FileRowResponse;
import bitc.full502.back.domain.dto.post.PostFileItemResponse;
import bitc.full502.back.domain.entity.PostEntity;
import bitc.full502.back.domain.entity.PostFileEntity;
import bitc.full502.back.domain.entity.UserEntity;
import bitc.full502.back.domain.repository.PostFileRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriUtils;

import java.nio.charset.StandardCharsets;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
@RequiredArgsConstructor
@Transactional
public class FileService {

  private final PostFileRepository postFileRepository;
  private final FileStorageService fileStorageService;

  @Transactional(readOnly = true)
  public FileListResponse getFileList() {

    // 삭제되지 않은 파일 최신순 업로드
    List<PostFileEntity> allFiles = postFileRepository.findByIsDeletedFalseOrderByCreatedAtDesc();

    // postId 기준으로 묶기
    Map<Long, List<PostFileEntity>> fileGrouped =
        allFiles.stream().collect(Collectors.groupingBy(
            f -> f.getPost().getId(),
            LinkedHashMap::new,
            Collectors.toList()
        ));

    // 그룹별 FileRowResponse 생성
    List<FileRowResponse> fileRows = fileGrouped.values().stream()
        .map(files -> {
          PostFileEntity first = files.get(0);
          PostEntity post =first.getPost();
          UserEntity uploader = first.getUploader();

          List<PostFileItemResponse> fileDtos = files.stream()
              .map(f -> new PostFileItemResponse(
                  f.getId(),
                  f.getFileName(),
                  f.getFileSize(),
                  f.getDownloadCount()
              ))
              .toList();

          return new FileRowResponse(
              post.getId(),
              uploader.getName(),
              uploader.getLoginId(),
              first.getCreatedAt(),
              fileDtos

          );
        })
        .toList();

    return new FileListResponse(fileRows);
  }

//  public FileListResponse getFileDownloadCount(Long postId) {
//    Optional<PostFileEntity> file = postFileRepository.findById(postId)
//        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "게시글을 찾을 수 없습니다"));
//
//  }

  @Transactional
  public DownloadResult getFileForDownload(Long fileId) throws Exception {

    PostFileEntity file = postFileRepository.findByIdAndIsDeletedFalse(fileId)
        .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "파일을 찾을 수 없습니다"));

    Long downloadCount = (file.getDownloadCount() == null ? 0L : file.getDownloadCount());
    file.setDownloadCount(downloadCount + 1);

    Resource resource = fileStorageService.loadAsResource(file.getFilePath());

    String encodedName = UriUtils.encode(file.getFileName(), StandardCharsets.UTF_8);

    HttpHeaders headers = new HttpHeaders();
    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
    headers.setContentDispositionFormData("attachment", encodedName);

    return new DownloadResult(resource, headers);
  }

  @Getter
  @AllArgsConstructor
  public static class DownloadResult {
    private final Resource resource;
    private final HttpHeaders headers;

  }
}

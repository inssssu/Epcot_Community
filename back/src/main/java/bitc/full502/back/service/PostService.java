package bitc.full502.back.service;

import bitc.full502.back.domain.dto.post.PostDetailResponse;
import bitc.full502.back.domain.dto.post.PostFileItemResponse;
import bitc.full502.back.domain.dto.post.PostListResponse;
import bitc.full502.back.domain.dto.post.PostSummaryResponse;
import bitc.full502.back.domain.entity.PostEntity;
import bitc.full502.back.domain.entity.PostFileEntity;
import bitc.full502.back.domain.entity.UserEntity;
import bitc.full502.back.domain.repository.PostFileRepository;
import bitc.full502.back.domain.repository.PostRepository;
import bitc.full502.back.domain.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PostService {

  private final PostRepository postRepository;
  private final PostFileRepository postFileRepository;
  private final UserRepository userRepository;
  private final FileStorageService fileStorageService;

  public PostEntity createPostWithFile(
      Long userId,
      String title,
      String content,
      List<MultipartFile> files
  ) throws Exception {
    UserEntity user = userRepository.findById(userId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "작성자 정보를 찾을 수 없습니다."));

    // 게시글 저장
    PostEntity post = PostEntity.builder()
        .user(user)                           // FK : login_id
        .title(title)
        .content(content)
        .viewCount(0L)
        .commentCount(0L)
        .isDeleted(false)
        .createdAt(LocalDateTime.now())
        .updatedAt(LocalDateTime.now())
        .build();

    post = postRepository.save(post);

    // 파일이 있으면 파일저장 + PostFileEntity 생성
    if (files != null && !files.isEmpty()) {
      for (MultipartFile file : files) {
        if (file == null || file.isEmpty()) {
          continue;
        }

        FileStorageService.StoredFileInfo info = fileStorageService.store(file);

        PostFileEntity postFile = PostFileEntity.builder()
            .post(post)
            .uploader(user)                     // FK : login_id
            .fileName(info.getFileName())
            .fileSize(info.getFileSize())
            .downloadCount(0L)
            .filePath(info.getFilePath())
            .isDeleted(false)
            .createdAt(LocalDateTime.now())
            .build();

        postFileRepository.save(postFile);
      }
    }

    return post;
  }

  // 게시글 목록 조회
  @Transactional(readOnly = true)
  public PostListResponse getPostList() {

    List<PostSummaryResponse> postSummaries = postRepository.findAllPostSummaries();

    return new PostListResponse(
        Collections.emptyList(),
        postSummaries
    );
  }

  // 상세 조회 & 조회수 증가
  @Transactional
  public PostDetailResponse getPostDetailAndIncreaseViewCount(Long postId) {
    PostEntity post = postRepository.findById(postId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "게시글을 찾을 수 없습니다."));

    // 조회수 + 1
    Long current = post.getViewCount() == null ? 0L : post.getViewCount();
    post.setViewCount(current + 1);

    UserEntity user = post.getUser();

    // 첨부파일 전체 조회
    List<PostFileEntity> files = postFileRepository
        .findByPostIdAndIsDeletedFalse(post.getId());

    List<PostFileItemResponse> fileDtos = files.stream()
        .map(f -> new PostFileItemResponse(
            f.getId(),
            f.getFileName(),
            f.getFileSize(),
            f.getDownloadCount()
        ))
        .toList();

    return new PostDetailResponse(
        post.getId(),
        post.getTitle(),
        post.getContent(),
        user.getName(),
        user.getLoginId(),
        post.getViewCount(),
        post.getCommentCount(),
        post.getCreatedAt(),
        post.getUpdatedAt(),
        fileDtos
    );
  }
}





















































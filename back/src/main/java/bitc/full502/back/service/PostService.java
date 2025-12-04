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
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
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
        fileDtos,
        false
    );
  }

  // 게시글 수정
  @Transactional
  public PostEntity updatePostWithFiles(
      Long postId,
      Long userId,
      String title,
      String content,
      List<MultipartFile> newFiles,
      List<Long> deleteFileIds
  ) throws Exception {

    PostEntity post = postRepository.findById(postId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "게시글을 찾을 수 없습니다"));

    if (Boolean.TRUE.equals(post.getIsDeleted())) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "삭제된 게시글입니다");
    }

    // 본인 글 검증
    if (!post.getUser().getId().equals(userId)) {
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "본인이 작성한 게시글만 수정할 수 있습니다");
    }

    // 내용 수정
    post.setTitle(title);
    post.setContent(content);
    post.setUpdatedAt(LocalDateTime.now());

    // 기존 첨부파일 삭제 처리
    if (deleteFileIds != null && !deleteFileIds.isEmpty()) {
      List<PostFileEntity> toDelete = postFileRepository
          .findByIdInAndPostIdAndIsDeletedFalse(deleteFileIds, postId);

      for (PostFileEntity f : toDelete) {
        f.setIsDeleted(true);
      }
    }

    // 새로 업로드된 파일이 있으면 추가 저장
    if (newFiles != null && !newFiles.isEmpty()) {
      UserEntity user = post.getUser();

      for (MultipartFile file : newFiles) {
        if (file == null || file.isEmpty()) {
          continue;
        }

        FileStorageService.StoredFileInfo info = fileStorageService.store(file);

        PostFileEntity postFile = PostFileEntity.builder()
            .post(post)
            .uploader(user)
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

  // 게시글 삭제
  @Transactional
  public void deletePost(Long postId, Long userId) {

    PostEntity post = postRepository.findById(postId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "게시글을 찾을 수 없습니다"));

    if (Boolean.TRUE.equals(post.getIsDeleted())) {
      return;
    }

    // 본인 글 검증
    if (!post.getUser().getId().equals(userId)) {
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "본인이 작성한 게시글만 삭제할 수 있습니다");
    }

    // 게시글 논리 삭제
    post.setIsDeleted(true);
    post.setUpdatedAt(LocalDateTime.now());

    // 첨부파일도 같이 논리 삭제
    List<PostFileEntity> files = postFileRepository.findByPostIdAndIsDeletedFalse(post.getId());
    for (PostFileEntity f : files) {
      f.setIsDeleted(true);
    }

  }

  // 마이페이지 내 게시글 조회
  @Transactional(readOnly = true)
  public List<PostSummaryResponse> getMyPostList(Long userId) {
    return postRepository.findMyPostSummaries(userId);
  }

  // 최신 게시글 5개
//  @Transactional(readOnly = true)
//  public List<PostSummaryResponse> getRecentPostListTop5() {
//    List<PostEntity> posts = postRepository.findTop5ByIsDeletedFalseOrderByCreatedAtDesc();
//
//    return posts.stream()
//        .map(p -> {
//          UserEntity user = p.getUser();
//          return new PostSummaryResponse(
//              p.getId(),
//              p.getTitle(),
//              user != null ? user.getName() : null,
//              p.getCreatedAt(),
//              p.getViewCount()
//          );
//        })
//        .toList();
//  }
}





















































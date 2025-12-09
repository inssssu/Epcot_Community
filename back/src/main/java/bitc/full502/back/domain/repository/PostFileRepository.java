package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.dto.search.SearchFileResponse;
import bitc.full502.back.domain.entity.PostFileEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface PostFileRepository extends JpaRepository<PostFileEntity, Long> {

  List<PostFileEntity> findByPostIdAndIsDeletedFalse(Long postId);

  List<PostFileEntity> findByIdInAndPostIdAndIsDeletedFalse(List<Long> ids, Long postId);

  Optional<PostFileEntity> findByIdAndIsDeletedFalse(Long id);

  List<PostFileEntity> findByIsDeletedFalseOrderByCreatedAtDesc();

  @Query("""
    select new bitc.full502.back.domain.dto.search.SearchFileResponse(
      f.id,
      f.fileName,
      f.fileSize,
      f.downloadCount,
      p.id,
      p.title,
      u.name,
      f.createdAt
    )
    from PostFileEntity f
      join f.post p
      join f.uploader u
    where f.isDeleted = false
      and lower(f.fileName) like lower(concat('%', :keyword, '%'))
    order by f.createdAt desc
  """)
  List<SearchFileResponse> searchFileByFileName(@Param("keyword") String keyword);
}

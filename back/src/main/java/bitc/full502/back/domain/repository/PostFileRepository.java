package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.entity.PostFileEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PostFileRepository extends JpaRepository<PostFileEntity, Long> {

  List<PostFileEntity> findByPostIdAndIsDeletedFalse(Long postId);

  List<PostFileEntity> findByIdInAndPostIdAndIsDeletedFalse(List<Long> ids, Long postId);

  Optional<PostFileEntity> findByIdAndIsDeletedFalse(Long id);

  List<PostFileEntity> findByIsDeletedFalseOrderByCreatedAtDesc();
}

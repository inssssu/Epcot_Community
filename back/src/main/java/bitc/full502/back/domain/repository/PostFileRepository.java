package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.entity.PostEntity;
import bitc.full502.back.domain.entity.PostFileEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostFileRepository extends JpaRepository<PostFileEntity, Long> {

}

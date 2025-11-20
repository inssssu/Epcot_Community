package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.entity.PostEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostFileRepository extends JpaRepository<PostEntity, Long> {

}

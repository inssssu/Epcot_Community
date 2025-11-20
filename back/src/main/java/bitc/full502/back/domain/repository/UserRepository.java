package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, Long> {

  Optional<UserEntity> findByLoginId(String loginId);
  boolean existsByLoginId(String loginId);
}

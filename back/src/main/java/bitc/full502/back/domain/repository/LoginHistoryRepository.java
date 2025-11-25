package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.entity.LoginHistoryEntity;
import bitc.full502.back.domain.entity.LoginStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoginHistoryRepository extends JpaRepository<LoginHistoryEntity, Long> {

  long countByLoginIdAndIpAddressAndStatus(String loginId, String ipAddress, LoginStatus status);
}

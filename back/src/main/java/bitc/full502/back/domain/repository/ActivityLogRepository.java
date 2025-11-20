package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.entity.ActivityLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ActivityLogRepository extends JpaRepository<ActivityLogEntity, Long> {
}

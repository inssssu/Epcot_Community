package bitc.full502.back.domain.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "post_files")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostFileEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "post_id", nullable = false)
  private PostEntity post;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "login_id", nullable = false)
  private UserEntity login_id;

  @Column(name = "file_name", nullable = false, length = 255)
  private String fileName;

  @Column(name = "file_size", nullable = false)
  private Long fileSize;

  @Column(name = "download_count", nullable = false)
  private Long downloadCount;

  @Column(name = "file_path", nullable = false, length = 500)
  private String filePath;

  @Column(name = "is_deleted", nullable = false)
  private Boolean isDeleted;

  @Column(name = "created_at", nullable = false)
  private LocalDateTime createdAt;

  @PrePersist
  protected void onCreate() {
    createdAt = LocalDateTime.now();
    if (downloadCount == null) downloadCount = 0L;
    if (isDeleted == null) isDeleted = false;
  }

  public void softDelete(Long deletedByUserId) {
    this.isDeleted = true;
  }
}

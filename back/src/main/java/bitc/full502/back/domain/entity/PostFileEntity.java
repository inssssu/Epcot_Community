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
  @JoinColumn(name = "uploader_id", nullable = false)
  private UserEntity uploader;

  @Column(name = "original_name", nullable = false, length = 255)
  private String originalName;

  @Column(name = "stored_name", nullable = false, length = 255)
  private String storedName;

  @Column(name = "file_size", nullable = false)
  private Long fileSize;

  @Column(name = "download_count", nullable = false)
  private Long downloadCount;

  @Column(name = "file_path", nullable = false, length = 500)
  private String filePath;

  @Column(name = "is_deleted", nullable = false)
  private Boolean isDeleted;

  @Column(name = "deleted_by")
  private Long deletedBy;

  @Column(name = "deleted_at")
  private LocalDateTime deletedAt;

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
    this.deletedBy = deletedByUserId;
    this.deletedAt = LocalDateTime.now();
  }
}

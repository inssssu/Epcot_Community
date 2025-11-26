package bitc.full502.back.domain.dto.post;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class PostDetailResponse {

  private Long id;
  private String title;
  private String content;

  private String author;
  private String loginId;
  private Long viewCount;
  private Long commentCount;

  private LocalDateTime createdAt;
  private LocalDateTime updatedAt;
}

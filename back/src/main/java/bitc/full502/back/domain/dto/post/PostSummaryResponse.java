package bitc.full502.back.domain.dto.post;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class PostSummaryResponse {

  private Long id;
  private String title;
  private String author;
  private LocalDateTime createdAt;
  private Long views;
}

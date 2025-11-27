package bitc.full502.back.domain.dto.post;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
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

  private List<PostFileItemResponse> files;

}

package bitc.full502.back.domain.dto.search;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class SearchPostResponse {

  private Long id;
  private String title;
  private String author;
  private LocalDateTime createdAt;
  private Long viewCount;
  private boolean hasFiles;

}

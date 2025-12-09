package bitc.full502.back.domain.dto.search;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class SearchFileResponse {

  private Long fileId;
  private String fileName;
  private Long fileSize;
  private Long downloadCount;

  private Long postId;
  private String postTitle;
  private String author;
  private LocalDateTime uploadedAt;
}

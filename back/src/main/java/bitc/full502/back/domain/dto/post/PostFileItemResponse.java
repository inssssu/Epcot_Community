package bitc.full502.back.domain.dto.post;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostFileItemResponse {

  private Long fileId;
  private String fileName;
  private Long fileSize;
  private Long downloadCount;
}

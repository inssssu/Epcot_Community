package bitc.full502.back.domain.dto.post;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class PostWriteResponse {

  private Long postId;
  private String title;
  private boolean hasFile;
}

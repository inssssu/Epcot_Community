package bitc.full502.back.domain.dto.file;

import bitc.full502.back.domain.dto.post.PostFileItemResponse;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@AllArgsConstructor
public class FileRowResponse {

  private Long postId;
  private String author;
  private String loginId;
  private LocalDateTime createdAt;
  private List<PostFileItemResponse> files;
//  private int downloadCount;
}

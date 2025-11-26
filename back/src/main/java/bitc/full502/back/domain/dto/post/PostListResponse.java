package bitc.full502.back.domain.dto.post;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class PostListResponse {

  private List<PostSummaryResponse> notices;

  private List<PostSummaryResponse> posts;
}

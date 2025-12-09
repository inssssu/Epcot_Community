package bitc.full502.back.domain.dto.search;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class SearchResultResponse {

  private List<SearchPostResponse> posts;
  private List<SearchFileResponse> files;

}

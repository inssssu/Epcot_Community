package bitc.full502.back.service;

import bitc.full502.back.domain.dto.search.SearchFileResponse;
import bitc.full502.back.domain.dto.search.SearchPostResponse;
import bitc.full502.back.domain.dto.search.SearchResultResponse;
import bitc.full502.back.domain.repository.PostFileRepository;
import bitc.full502.back.domain.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.naming.directory.SearchResult;
import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SearchService {

  private final PostRepository postRepository;
  private final PostFileRepository postFileRepository;

  public SearchResultResponse search(String keyword) {
    if (keyword == null || keyword.isBlank()) {
      return new SearchResultResponse(
          Collections.emptyList(),
          Collections.emptyList()
      );
    }

    String trimmed = keyword.trim();

    List<SearchPostResponse> posts = postRepository.searchPostsByTitle(trimmed);

    List<SearchFileResponse> files = postFileRepository.searchFileByFileName(trimmed);

    return new SearchResultResponse(posts, files);
  }

}

package bitc.full502.back.controller;

import bitc.full502.back.domain.dto.search.SearchResultResponse;
import bitc.full502.back.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/search")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class SearchController {

  private final SearchService searchService;

  @GetMapping
  public ResponseEntity<SearchResultResponse> search(@RequestParam("keyword") String keyword) {
    SearchResultResponse result = searchService.search(keyword);
    return ResponseEntity.ok(result);
  }

}

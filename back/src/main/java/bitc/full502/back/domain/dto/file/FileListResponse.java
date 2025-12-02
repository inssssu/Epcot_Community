package bitc.full502.back.domain.dto.file;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class FileListResponse {

  private List<FileRowResponse> fileList;
}

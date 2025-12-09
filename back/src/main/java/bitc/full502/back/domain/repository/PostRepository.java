package bitc.full502.back.domain.repository;

import bitc.full502.back.domain.dto.post.PostListResponse;
import bitc.full502.back.domain.dto.post.PostSummaryResponse;
import bitc.full502.back.domain.dto.search.SearchPostResponse;
import bitc.full502.back.domain.entity.PostEntity;
import bitc.full502.back.domain.entity.UserEntity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PostRepository extends JpaRepository<PostEntity, Long> {

  // 게시글 요약 목록 조회
  @Query(
      "select new bitc.full502.back.domain.dto.post.PostSummaryResponse(" +
      "p.id, p.title, u.name, p.createdAt, p.viewCount) " +
      "from PostEntity p " +
      "join p.user u " +
      "where p.isDeleted = false " +
      "order by p.createdAt desc"
  )
  List<PostSummaryResponse> findAllPostSummaries();

  @Query("""
    select new bitc.full502.back.domain.dto.post.PostSummaryResponse(
      p.id,
      p.title,
      u.name,
      p.createdAt,
      p.viewCount
    )
    from PostEntity p
      join p.user u
    where p.isDeleted = false
      and u.id = :userId
    order by p.createdAt desc
  """)
  List<PostSummaryResponse> findMyPostSummaries(@Param("userId") Long userId);

  Iterable<Long> user(UserEntity user);

  Iterable<Long> id(Long id);

  List<PostEntity> findTop5ByIsDeletedFalseOrderByCreatedAtDesc();

  @Query("""
    select new bitc.full502.back.domain.dto.search.SearchPostResponse(
      p.id,
      p.title,
      u.name,
      p.createdAt,
      p.viewCount,
      case when exists (
        select f.id from PostFileEntity f
        where f.post.id = p.id
          and f.isDeleted = false  
      ) then true else false end
    )
    from PostEntity p
      join p.user u
    where p.isDeleted = false
      and lower(p.title) like lower(concat('%', :keyword, '%'))
    order by p.createdAt desc
  """)
  List<SearchPostResponse> searchPostsByTitle(@Param("keyword") String keyword);
}

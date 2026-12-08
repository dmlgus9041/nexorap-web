
import { useState, useEffect } from "react";
import api from "../../api/axios";
import { type CSSProperties } from "react";

// 한 페이지에 보여줄 데이터 개수
const PAGE_SIZE = 10;

// 사용할 랭킹 데이터 개수
const MAX_RANKING = 40;

export default function RankingCard() {
  const [page, setPage] = useState(0);
  const [rankingData, setRankingData] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  // 전체 랭킹 데이터 가져오기
  useEffect(() => {
    (async () => {
      try {
        const response = await api.get("/rankings?mode");

        // 상위 40개만 사용
        const topRankings = response.data.rankings.slice(0, MAX_RANKING);

        setRankingData(topRankings);
        setTotalCount(topRankings.length);
      } catch (error) {
        console.error("랭킹 조회 실패:", error);
      }
    })();
  }, []);

  // 전체 페이지 수 계산
  const pageCount = Math.ceil(totalCount / PAGE_SIZE);

  // 현재 페이지에 보여줄 데이터 10개 추출
  const visibleRankings = rankingData.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <section className="ranking-card" id="ranking">
      <div className="section-heading">
        <span>TOP RUNNERS</span>
        <span>이번 시즌</span>
      </div>

      <ol className="ranking-list">
        {visibleRankings.map((item: any) => (
          <li key={item.rank}>
            <span className={`rank-number ${item.rank === 1 ? "top-rank" : ""}`}>
              {item.rank}
            </span>

            <span
              className="mini-avatar"
              style={{ "--avatar-color": 'orange' } as CSSProperties}
            >
              {item.nickname.slice(0, 1)}
            </span>

            <strong>{item.nickname}</strong>

            <span className="score">
              {item.bestScore.toLocaleString()} P
            </span>
          </li>
        ))}
      </ol>

      <nav className="ranking-pagination" aria-label="랭킹 페이지">
        {/* 이전 페이지 */}
        <button
          type="button"
          aria-label="이전 페이지"
          disabled={page === 0}
          onClick={() => setPage((current) => current - 1)}
        >
          ←
        </button>

        {/* 페이지 번호 */}
        {Array.from({ length: pageCount }, (_, index) => (
          <button
            key={index}
            type="button"
            className={page === index ? "active" : ""}
            aria-label={`${index + 1}페이지`}
            aria-current={page === index ? "page" : undefined}
            onClick={() => setPage(index)}
          >
            {index + 1}
          </button>
        ))}

        {/* 다음 페이지 */}
        <button
          type="button"
          aria-label="다음 페이지"
          disabled={page >= pageCount - 1 || pageCount === 0}
          onClick={() => setPage((current) => current + 1)}
        >
          →
        </button>
      </nav>
    </section>
  );
}

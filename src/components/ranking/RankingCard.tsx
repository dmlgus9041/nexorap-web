import { useState, type CSSProperties } from "react";
import { rankings } from "../../data/mockData";

const PAGE_SIZE = 5;

export default function RankingCard() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(rankings.length / PAGE_SIZE);
  const visibleRankings = rankings.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="ranking-card" id="ranking">
      <div className="section-heading">
        <span>TOP RUNNERS</span>
        <span>이번 시즌</span>
      </div>
      <ol className="ranking-list">
        {visibleRankings.map((runner) => (
          <li key={runner.rank}>
            <span className={`rank-number ${runner.rank === 1 ? "top-rank" : ""}`}>
              {runner.rank}
            </span>
            <span
              className="mini-avatar"
              style={{ "--avatar-color": runner.color } as CSSProperties}
            >
              {runner.name.slice(0, 1)}
            </span>
            <strong>{runner.name}</strong>
            <span className="score">{runner.score.toLocaleString()} P</span>
          </li>
        ))}
      </ol>
      <nav className="ranking-pagination" aria-label="랭킹 페이지">
        <button
          type="button"
          aria-label="이전 페이지"
          disabled={page === 0}
          onClick={() => setPage((current) => current - 1)}
        >
          ←
        </button>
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
        <button
          type="button"
          aria-label="다음 페이지"
          disabled={page === pageCount - 1}
          onClick={() => setPage((current) => current + 1)}
        >
          →
        </button>
      </nav>
    </section>
  );
}

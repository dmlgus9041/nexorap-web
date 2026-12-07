import WingMark from "../common/WingMark";

export default function PlayerInfo({
    nickname,
    avatar,
    rank,
    score,
}: {
    nickname: string;
    avatar: string | null;
    rank: number;
    score: number;
}) {
    return (
        <>
            <div className="player-identity">
                <span className={`player-avatar ${avatar ? "has-image" : ""}`}>
                    {avatar ? <img src={avatar} alt={`${nickname} 프로필`} /> : <WingMark />}
                </span>
                <div>
                    <span>MY NICKNAME</span>
                    <h2>{nickname}</h2>
                </div>
            </div>
            <div className="player-stats">
                <div>
                    <span>RANK</span>
                    <strong>#{rank}</strong>
                </div>
                <div>
                    <span>SCORE</span>
                    <strong>{score.toLocaleString()} P</strong>
                </div>
            </div>
        </>
    );
}

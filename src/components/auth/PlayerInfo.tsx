
import WingMark from "../common/WingMark";
import { useAuth } from "../../hooks/useAuth";
import { useState } from "react";
import api from "../../api/axios";
import { useEffect } from "react";

export default function PlayerInfo({ }) {
    const { user } = useAuth();

    const [myRanking, setMyRanking] = useState(null);
    const [myScore, setMyScore] = useState(0);

    useEffect(() => {
        (async () => {
            const response = await api.get("/rankings?mode");
            setMyRanking(response.data.myRanking.rank);
            setMyScore(response.data.myRanking.bestScore);

        })();
    }, []);

    return (
        <>
            <div className="player-identity">
                <span className={`player-avatar ${user!.profileImageUrl ? "has-image" : ""}`}>
                    {user!.profileImageUrl ? <img src={user!.profileImageUrl} alt={`${user!.nickname} 프로필`} /> : <WingMark />}
                </span>
                <div>
                    <span>MY NICKNAME</span>
                    <h2>{user!.nickname}</h2>
                </div>
            </div>
            <div className="player-stats">
                <div>
                    <span>RANK</span>
                    <strong>#{myRanking}</strong>
                </div>
                <div>
                    <span>SCORE</span>
                    <strong>{myScore} P</strong>
                </div>
            </div>
        </>
    );
}

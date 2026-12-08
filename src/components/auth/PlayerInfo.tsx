
import WingMark from "../common/WingMark";
import { useAuth } from "../../hooks/useAuth";
import { useState } from "react";
import api from "../../api/axios";
import { useEffect } from "react";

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
    const [myRanking, setMyRanking] = useState(null);
    const [myScore, setMyScore] = useState(0);
    const [myProfileImage, setMyProfileTmage] = useState(null);


    useEffect(() => {
        (async () => {
            const response = await api.get("/rankings?mode");
            setMyRanking(response.data.myRanking.rank);
            setMyScore(response.data.myRanking.bestScore);
            setMyProfileTmage(response.data.myRanking.profileImageUrl);

        })();
    }, []);



    const { user } = useAuth();
    return (
        <>
            <div className="player-identity">
                <span className={`player-avatar ${myProfileImage ? "has-image" : ""}`}>
                    {myProfileImage ? <img src={myProfileImage} alt={`${nickname} 프로필`} /> : <WingMark />}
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

import { useState } from "react";
import { mockPlayer } from "../../data/mockData";
import PlayerEditForm from "./PlayerEditForm";
import PlayerInfo from "./PlayerInfo";

export default function PlayerCard({ onLogout }: { onLogout: () => void }) {
  const [nickname, setNickname] = useState(mockPlayer.nickname);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draftNickname, setDraftNickname] = useState(nickname);
  const [draftAvatar, setDraftAvatar] = useState<string | null>(avatar);

  const openEditor = () => {
    setDraftNickname(nickname);
    setDraftAvatar(avatar);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftNickname(nickname);
    setDraftAvatar(avatar);
    setIsEditing(false);
  };

  const saveProfile = () => {
    const nextNickname = draftNickname.trim();
    if (nextNickname) setNickname(nextNickname);
    setAvatar(draftAvatar);
    setIsEditing(false);
  };

  return (
    <section className="auth-card player-card" id="auth" aria-label="내 게임 정보">
      <div className="section-heading">
        <span>MY RUNNER</span>
        <div className="player-actions">
          {!isEditing && (
            <button className="player-edit" type="button" onClick={openEditor}>
              정보 수정
            </button>
          )}
          <button className="player-logout" type="button" onClick={onLogout}>
            로그아웃
          </button>
        </div>
      </div>
      <div className="player-card-body">
        {isEditing ? (
          <PlayerEditForm
            nickname={draftNickname}
            avatar={draftAvatar}
            onNicknameChange={setDraftNickname}
            onAvatarChange={setDraftAvatar}
            onCancel={cancelEditing}
            onSave={saveProfile}
          />
        ) : (
          <PlayerInfo
            nickname={nickname}
            avatar={avatar}
            rank={mockPlayer.rank}
            score={mockPlayer.score}
          />
        )}
      </div>
    </section>
  );
}

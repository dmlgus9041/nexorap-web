import { useState, type ChangeEvent } from "react";
import { mockPlayer } from "../../data/mockData";
import WingMark from "../common/WingMark";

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

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setDraftAvatar(String(reader.result));
    reader.readAsDataURL(file);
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
          <form
            className="profile-edit-form"
            onSubmit={(event) => {
              event.preventDefault();
              saveProfile();
            }}
          >
            <label className="avatar-upload">
              <span className={`player-avatar ${draftAvatar ? "has-image" : ""}`}>
                {draftAvatar ? (
                  <img src={draftAvatar} alt="프로필 이미지 미리보기" />
                ) : (
                  <WingMark />
                )}
              </span>
              <span className="avatar-upload-label">이미지 변경</span>
              <input type="file" accept="image/*" onChange={handleImageChange} />
            </label>
            <label className="nickname-field">
              닉네임
              <input
                type="text"
                value={draftNickname}
                maxLength={16}
                onChange={(event) => setDraftNickname(event.target.value)}
                required
              />
            </label>
            <div className="profile-edit-actions">
              <button type="button" onClick={cancelEditing}>
                취소
              </button>
              <button className="save-profile" type="submit">
                저장
              </button>
            </div>
          </form>
        ) : (
          <div className="player-identity">
            <span className={`player-avatar ${avatar ? "has-image" : ""}`}>
              {avatar ? <img src={avatar} alt={`${nickname} 프로필`} /> : <WingMark />}
            </span>
            <div>
              <span>MY NICKNAME</span>
              <h2>{nickname}</h2>
            </div>
          </div>
        )}
        {!isEditing && (
          <div className="player-stats">
            <div>
              <span>RANK</span>
              <strong>#{mockPlayer.rank}</strong>
            </div>
            <div>
              <span>SCORE</span>
              <strong>{mockPlayer.score.toLocaleString()} P</strong>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

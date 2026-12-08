import { useState } from "react";
import PlayerEditForm from "./PlayerEditForm";
import PlayerInfo from "./PlayerInfo";
import { useAuth } from "../../hooks/useAuth";


export default function PlayerCard({ onLogout }: { onLogout: () => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onLogout();
  }

  return (
    <section className="auth-card player-card" id="auth" aria-label="내 게임 정보">
      <div className="section-heading">
        <span>MY RUNNER</span>
        <div className="player-actions">
          {!isEditing && (
            <button className="player-edit" type="button" onClick={() => setIsEditing(true)}>
              정보 수정
            </button>
          )}
          <button className="player-logout" type="button" onClick={handleLogout}>
            로그아웃
          </button>
        </div>
      </div>
      <div className="player-card-body">
        {isEditing ? (
          <PlayerEditForm
            onCancel={() => setIsEditing(false)}
            onSave={() => setIsEditing(false)}
          />
        ) : (
          <PlayerInfo />
        )}
      </div>
    </section>
  );
}

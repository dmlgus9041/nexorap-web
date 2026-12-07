import type { ChangeEvent } from "react";
import WingMark from "../common/WingMark";

export default function PlayerEditForm({
    nickname,
    avatar,
    onNicknameChange,
    onAvatarChange,
    onCancel,
    onSave,
}: {
    nickname: string;
    avatar: string | null;
    onNicknameChange: (nickname: string) => void;
    onAvatarChange: (avatar: string) => void;
    onCancel: () => void;
    onSave: () => void;
}) {
    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => onAvatarChange(String(reader.result));
        reader.readAsDataURL(file);
    };

    return (
        <form
            className="profile-edit-form"
            onSubmit={(event) => {
                event.preventDefault();
                onSave();
            }}
        >
            <label className="avatar-upload">
                <span className={`player-avatar ${avatar ? "has-image" : ""}`}>
                    {avatar ? <img src={avatar} alt="프로필 이미지 미리보기" /> : <WingMark />}
                </span>
                <span className="avatar-upload-label">이미지 변경</span>
                <input type="file" accept="image/*" onChange={handleImageChange} />
            </label>
            <label className="nickname-field">
                닉네임
                <input
                    type="text"
                    value={nickname}
                    maxLength={16}
                    onChange={(event) => onNicknameChange(event.target.value)}
                    required
                />
            </label>
            <div className="profile-edit-actions">
                <button type="button" onClick={onCancel}>
                    취소
                </button>
                <button className="save-profile" type="submit">
                    저장
                </button>
            </div>
        </form>
    );
}

import type { ChangeEvent } from "react";
import WingMark from "../common/WingMark";
import { useAuth } from "../../hooks/useAuth";
import { useState } from "react";
import api from "../../api/axios"

export default function PlayerEditForm({
    onCancel,
    onSave,
}: {
    onCancel: () => void;
    onSave: () => void;
}) {

    const { user, login } = useAuth();
    const [nickname, setNickname] = useState(user!.nickname);
    const [imgurl, setImgurl] = useState<any>(user!.profileImageUrl)
    const [imgfile, setImgfile] = useState<any>();

    const handleChange = (e: any) => {
        setNickname(e.target.value)
    };

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setImgfile(file);

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => { setImgurl(reader.result) };
    };


    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("file", imgfile);

        await api.patch("users/me/nickname", { nickname: nickname });
        const response = await api.put("users/me/profile-image", formData);

        login(
            localStorage.getItem("accessToken")!,
            { ...JSON.parse(localStorage.getItem("user")!), nickname, profileImageUrl: response.data.profileImageUrl },
            localStorage.getItem("accessTokenExpiresAt")!
        );

        onSave();
    }

    return (
        <form
            className="profile-edit-form"
            onSubmit={handleSubmit}
        >
            <label className="avatar-upload">
                <span className={`player-avatar ${imgurl ? "has-image" : ""}`}>
                    {imgurl ? <img src={imgurl} alt="프로필 이미지 미리보기" /> : <WingMark />}
                </span>
                <span className="avatar-upload-label">이미지 변경</span>
                <input type="file" accept="image/*" onChange={handleImageChange} />
            </label>
            <label className="nickname-field">
                닉네임
                <input
                    type="text"
                    name="nickname"
                    value={nickname}
                    maxLength={16}
                    onChange={handleChange}
                    required
                />
            </label>
            <div className="profile-edit-actions">
                <button type="button" onClick={onCancel}>
                    취소
                </button>
                <button className="save-profile" type="submit" >
                    저장
                </button>
            </div>
        </form>
    );
}

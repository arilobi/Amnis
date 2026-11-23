
import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabase";

function EditProfileModal({ profile, onClose, onSave }) {
  const [name, setName] = useState(profile.name || "");
  const [username, setUsername] = useState(profile.username || "");
  const [avatar, setAvatar] = useState(profile.avatar || null);
  const [banner, setBanner] = useState(profile.banner || null);

  const [avatarFile, setAvatarFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);

  const [usernameStatus, setUsernameStatus] = useState("unchanged");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  const normalizedUsername = username.trim().toLowerCase();
  const originalUsername = (profile.username || "").toLowerCase();

  // Check username availability in Supabase.
  useEffect(() => {
    let isActive = true;

    const checkUsername = async () => {
      if (!normalizedUsername) {
        setUsernameStatus("invalid");
        return;
      }

      if (normalizedUsername === originalUsername) {
        setUsernameStatus("unchanged");
        return;
      }

      if (!/^[a-z0-9_]{3,20}$/.test(normalizedUsername)) {
        setUsernameStatus("invalid");
        return;
      }

      setUsernameStatus("checking");

      const { data, error: queryError } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", normalizedUsername)
        .maybeSingle();

      if (!isActive) return;

      if (queryError) {
        console.error("Username check failed:", queryError);
        setUsernameStatus("error");
        return;
      }

      setUsernameStatus(data ? "taken" : "available");
    };

    const timeout = setTimeout(checkUsername, 300);

    return () => {
      isActive = false;
      clearTimeout(timeout);
    };
  }, [normalizedUsername, originalUsername]);

  // Handle avatar and banner selection.
  const handleImageChange = (event, setPreview, setFile) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, WebP, or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Images must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result);
      setFile(file);
      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read this image. Please try another one.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  // Upload an image to the profile-images Supabase bucket.
  const uploadProfileImage = async (file, folder, userId) => {
    const extensionByType = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/gif": "gif",
    };

    const extension = extensionByType[file.type];

    if (!extension) {
      throw new Error("Unsupported image format.");
    }

    const filePath = `${userId}/${folder}-${Date.now()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("profile-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from("profile-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  // Save profile details and image URLs to Supabase.
  const handleSave = async () => {
    if (saving) return;

    setError("");

    if (!name.trim()) {
      setError("Display name cannot be empty.");
      return;
    }

    if (!/^[a-z0-9_]{3,20}$/.test(normalizedUsername)) {
      setError(
        "Username must be 3–20 characters and contain only letters, numbers, and underscores."
      );
      return;
    }

    if (
      usernameStatus !== "unchanged" &&
      usernameStatus !== "available"
    ) {
      setError("Please choose an available username.");
      return;
    }

    setSaving(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        throw new Error("You must be logged in to edit your profile.");
      }

      let avatarUrl = profile.avatar || null;
      let bannerUrl = profile.banner || null;

      // Upload the new avatar if one was selected.
      if (avatarFile) {
        avatarUrl = await uploadProfileImage(
          avatarFile,
          "avatar",
          user.id
        );
      }

      // Upload the new cover image if one was selected.
      if (bannerFile) {
        bannerUrl = await uploadProfileImage(
          bannerFile,
          "banner",
          user.id
        );
      }

      const updatedProfile = {
        username: normalizedUsername,
        display_name: name.trim(),
        bio: profile.bio || "",
        avatar_url: avatarUrl,
        banner_url: bannerUrl,
      };

      const { error: updateError } = await supabase
        .from("profiles")
        .update(updatedProfile)
        .eq("id", user.id);

      if (updateError) throw updateError;

      // Update the profile displayed in the parent component.
      onSave({
        name: updatedProfile.display_name,
        username: updatedProfile.username,
        bio: updatedProfile.bio,
        avatar: updatedProfile.avatar_url,
        banner: updatedProfile.banner_url,
      });
    } catch (err) {
      console.error("Profile update failed:", err);

      if (err.code === "23505") {
        setError("That username is already taken. Try another one.");
        setUsernameStatus("taken");
      } else {
        setError(
          err.message || "Unable to save your profile. Please try again."
        );
      }

      setSaving(false);
    }
  };

  const canSave =
    name.trim().length > 0 &&
    (usernameStatus === "unchanged" ||
      usernameStatus === "available") &&
    !saving;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-8 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <div className="relative my-auto w-full max-w-lg rounded-xl border border-white/15 bg-[#1b0d20] p-5 text-white shadow-2xl sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-dm-sans text-xl font-semibold">
            Edit profile
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close edit profile"
            className="flex h-9 w-9 items-center justify-center rounded-full text-2xl text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-40"
          >
            &times;
          </button>
        </div>

        <div className="space-y-6">
          {/* Display name */}
          <div>
            <label
              htmlFor="profile-name"
              className="mb-2 block text-sm text-white/70"
            >
              Display name
            </label>

            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={40}
              className="w-full rounded-md border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#a99bb9]"
              placeholder="Enter your display name"
            />
          </div>

          {/* Username */}
          <div>
            <label
              htmlFor="profile-username"
              className="mb-2 block text-sm text-white/70"
            >
              Username
            </label>

            <div className="flex items-center rounded-md border border-white/15 bg-white/[0.06] px-4 focus-within:border-[#a99bb9]">
              <span className="text-sm text-white/45">@</span>

              <input
                id="profile-username"
                type="text"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value.toLowerCase());
                  setError("");
                }}
                maxLength={20}
                className="w-full bg-transparent px-2 py-3 text-sm text-white outline-none"
                placeholder="yourusername"
                autoComplete="off"
              />
            </div>

            <div className="mt-2 min-h-5 text-xs">
              {usernameStatus === "available" && (
                <p className="text-green-400">
                  Username available
                </p>
              )}

              {usernameStatus === "taken" && (
                <p className="text-red-400">
                  Username already taken. Try another one.
                </p>
              )}

              {usernameStatus === "invalid" && (
                <p className="text-red-400">
                  Use 3–20 characters: letters, numbers, and underscores only.
                </p>
              )}

              {usernameStatus === "unchanged" && (
                <p className="text-white/40">
                  This is your current username.
                </p>
              )}

              {usernameStatus === "checking" && (
                <p className="text-white/45">
                  Checking username...
                </p>
              )}

              {usernameStatus === "error" && (
                <p className="text-red-400">
                  Unable to check username. Please try again.
                </p>
              )}
            </div>
          </div>

          {/* Profile picture */}
          <div>
            <label className="mb-3 block text-sm text-white/70">
              Profile picture
            </label>

            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/30 bg-[#302335]">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="h-10 w-10 text-white/30"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" />
                  </svg>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="rounded-md border border-white/25 px-4 py-2 text-sm transition-colors hover:bg-white/10"
                >
                  {avatar ? "Change picture" : "Upload picture"}
                </button>

                <p className="mt-2 text-xs text-white/45">
                  Maximum file size: 5 MB
                </p>
              </div>
            </div>

            <input
              ref={avatarInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(event) =>
                handleImageChange(event, setAvatar, setAvatarFile)
              }
            />
          </div>

          {/* Cover image */}
          <div>
            <label className="mb-3 block text-sm text-white/70">
              Cover image
            </label>

            {banner ? (
              <img
                src={banner}
                alt="Cover preview"
                className="mb-3 h-32 w-full rounded-md border border-white/15 object-cover"
              />
            ) : (
              <div className="mb-3 flex h-32 w-full items-center justify-center rounded-md border border-dashed border-white/20 bg-[#302335]">
                <span className="text-sm text-white/35">
                  No cover image selected
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              className="rounded-md border border-white/25 px-4 py-2 text-sm transition-colors hover:bg-white/10"
            >
              {banner ? "Change cover image" : "Upload cover image"}
            </button>

            <input
              ref={bannerInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(event) =>
                handleImageChange(event, setBanner, setBannerFile)
              }
            />

            <p className="mt-2 text-xs text-white/45">
              Maximum file size: 5 MB
            </p>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-md border border-white/20 px-5 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10 disabled:opacity-40"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!canSave}
            className="rounded-md bg-[#71358a] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#85469e] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProfileModal;

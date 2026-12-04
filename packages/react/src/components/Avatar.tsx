import React from "react";

export interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: number;
  status?: "online" | "busy" | "offline";
  gradient?: string;
}

const STATUS_COLOR = {
  online: "#34c759",
  busy: "#ff9f0a",
  offline: "#8e8e93",
};

export function Avatar({ src, alt = "User", initials = "LG", size = 38, status, gradient }: AvatarProps) {
  return (
    <span
      className="lg-avatar"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.36)),
        ...(gradient ? { background: gradient } : {}),
      }}
      aria-label={alt}
    >
      {src ? <img src={src} alt={alt} /> : initials.slice(0, 2).toUpperCase()}
      {status && <span className="lg-avatar-status" style={{ background: STATUS_COLOR[status] }} />}
    </span>
  );
}

export function AvatarGroup({ children }: { children: React.ReactNode }) {
  return <div className="lg-avatar-group">{children}</div>;
}

import { Avatar } from "../atoms/Avatar";
import { Badge } from "../atoms/Badge";

type UserRole = "client" | "worker";

interface UserInfoProps {
  name: string;
  role: UserRole;
  avatarUrl?: string | null;
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const roleLabel: Record<UserRole, string> = {
  client: "Client",
  worker: "Professional",
};

const avatarSize = {
  sm: "sm",
  md: "md",
  lg: "lg",
} as const;

const nameSize = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const subtitleSize = {
  sm: "text-xs",
  md: "text-xs",
  lg: "text-sm",
};

export function UserInfo({
  name,
  role,
  avatarUrl,
  subtitle,
  size = "md",
  className = "",
}: UserInfoProps) {
  return (
    <div
      className={["flex items-center gap-3", className].filter(Boolean).join(" ")}
    >
      <Avatar src={avatarUrl} name={name} size={avatarSize[size]} />

      <div className="min-w-0">
        <p
          className={[
            "truncate font-body font-medium text-forest-800",
            nameSize[size],
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {name}
        </p>

        {subtitle ? (
          <p
            className={[
              "truncate font-body text-forest-700/60",
              subtitleSize[size],
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {subtitle}
          </p>
        ) : (
          <Badge variant={role === "worker" ? "category" : "default"} className="mt-0.5">
            {roleLabel[role]}
          </Badge>
        )}
      </div>
    </div>
  );
}

"use client";

import { DownloadOutlined, LinkedinFilled, MailOutlined } from "@ant-design/icons";

type IconProps = { className?: string; "aria-hidden"?: boolean };

export function DownloadIcon({ className, ...props }: IconProps) {
  return <DownloadOutlined className={className} {...props} />;
}

export function LinkedinIcon({ className, ...props }: IconProps) {
  return <LinkedinFilled className={className} {...props} />;
}

export function MailIcon({ className, ...props }: IconProps) {
  return <MailOutlined className={className} {...props} />;
}

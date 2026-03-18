import React from 'react';

export interface UserBannerProps {
  message?: string;
}

export function UserBanner({ message = 'You are Test User' }: UserBannerProps): React.ReactElement {
  return <div className="testuser-banner">{message}</div>;
}

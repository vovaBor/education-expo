export interface SettingItemProps {
  icon: string;
  title: string;
  description: string;
  value: boolean;
  onToggle: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export interface ActionItemProps {
  icon: string;
  title: string;
  description: string;
  onPress: () => void;
  color?: string;
}

export interface InfoNoticeProps {
  message: string;
  icon?: string;
}

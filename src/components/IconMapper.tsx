import React from 'react';
import { PenTool, Megaphone, Video, Camera, MousePointerClick, Printer, Share2, Layers, Briefcase, Zap, HelpCircle } from 'lucide-react';

export const getIconPlaceholder = (iconName: string, className?: string) => {
  const icons: Record<string, React.ElementType> = {
    PenTool: PenTool,
    Megaphone: Megaphone,
    Video: Video,
    Camera: Camera,
    MousePointerClick: MousePointerClick,
    Printer: Printer,
    Share2: Share2,
    Layers: Layers,
    Briefcase: Briefcase,
    Zap: Zap,
  };

  const IconComponent = icons[iconName] || HelpCircle;
  return <IconComponent className={className || "w-6 h-6"} />;
};

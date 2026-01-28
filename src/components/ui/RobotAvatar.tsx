import React from 'react';
import Image from 'next/image';

interface RobotAvatarProps {
  variant?: 'default' | 'waving' | 'small';
  className?: string;
}

export default function RobotAvatar({ variant = 'default', className = '' }: RobotAvatarProps) {
  const baseClasses = "flex items-center justify-center";
  
  if (variant === 'small') {
    return (
      <div className={`${baseClasses} w-20 h-20 ${className}`}>
        <Image
          src="/images/robots/logoo3.png"
          alt="EZCare AI Robot"
          width={80}
          height={80}
          className="object-contain"
        />
      </div>
    );
  }
  
  if (variant === 'waving') {
    return (
      <div className={`${baseClasses} w-32 h-32 ${className}`}>
        <Image
          src="/images/robots/logoo2.png"
          alt="EZCare AI Robot Waving"
          width={128}
          height={128}
          className="object-contain"
        />
      </div>
    );
  }
  
  // Default robot
  return (
    <div className={`${baseClasses} w-40 h-40 ${className}`}>
      <Image
        src="/images/robots/logoo.png"
        alt="EZCare AI Robot"
        width={160}
        height={160}
        className="object-contain"
      />
    </div>
  );
}
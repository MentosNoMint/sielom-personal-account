import {type ClassValue, clsx} from "clsx";
import {twMerge} from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

export const formatTeacherScheduleName = (fullName: string): string => {
  const parts = fullName.trim().split(/\s+/);

  if (parts.length < 3) return fullName.trim();

  const [lastName, ...nameParts] = parts;
  const initials = nameParts
    .map((part) => part[0]?.toUpperCase())
    .filter(Boolean)
    .join(".");

  return `${lastName} ${initials}`;
};

import type {ReactNode} from "react";

export type CardProps = {
  classname?: string,
  children?: ReactNode,
  onClick?: () => void;
}

export type BadgeProps = {
  name: string,
  classname?: string, 
}

export type InfoCardProps = {
  title: string;
  subtitle?: string;
  badges?: BadgeProps[];
  classname?: string;
  onClick?: () => void;
};

export type PairCardProps = {
  name: string,
  teacher: string,
  time: string,
  cab: string,
}

export type SubjectCardProps = {
  title: string,
  score: string,
  course?: string,
  semester?: string,
  hours: string,
  onClick?: () => void;
}
export interface CardProps {
  title: string;
  description: string;
  message: string;}

export interface ButtonProps {
    title: string;
    onClick: () => void;
    className?: string;
}

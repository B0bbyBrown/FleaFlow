import { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  clickable?: boolean;
}

function Card({ className, clickable, children, ...props }: CardProps) {
  return (
    <div
      className={cn(styles.card, clickable && styles.clickable, className)}
      {...props}
    >
      {children}
    </div>
  );
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={styles.cardImage} />
  );
}

function CardBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(styles.cardBody, className)}>{children}</div>;
}

function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className={styles.cardTitle}>{children}</h3>;
}

function CardDescription({ children }: { children: ReactNode }) {
  return <p className={styles.cardDescription}>{children}</p>;
}

function CardFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(styles.cardFooter, className)}>{children}</div>;
}

export { Card, CardImage, CardBody, CardTitle, CardDescription, CardFooter };

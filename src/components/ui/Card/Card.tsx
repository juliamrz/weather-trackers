import type {FC, PropsWithChildren} from "react";
import styles from "./Card.module.css";

interface CardProps {
  title?: string;
  className?: string;
}

const Card: FC<PropsWithChildren<CardProps>> = (props) => {
  const {
    title = '',
    className = '',
    children,
  } = props;

  return (
    <article className={`${styles.Card} ${className}`}>
      {title.length ? <h3>{title}</h3> : null}
      {children}
    </article>
  )
}

export default Card;

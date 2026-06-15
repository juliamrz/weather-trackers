import {type FC} from 'react';
import styles from './Alert.module.css';

interface AlertProps {
  viewType: "error" | "info" | "warning";
  message: string;
}

const Alert: FC<AlertProps> = (props) => {
  const {
    viewType = 'info',
    message,
  } = props;

  return (
    <div className={`${styles.Alert} ${styles[`Alert__${viewType}`]}`}>
      <span>{message}</span>
    </div>
  );
}

export default Alert;

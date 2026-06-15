import type {ChangeEvent, FC} from 'react';
import styles from './TextInput.module.css';

interface TextInputProps {
  value: string;
  name: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const TextInput: FC<TextInputProps> = (props) => {
  const {
    value,
    name,
    placeholder,
    onChange,
  } = props;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  }

  return (
    <input
      type="text"
      name={name}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      className={styles.TextInput}
    />
  )
}

export default TextInput;

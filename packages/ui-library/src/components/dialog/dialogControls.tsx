import type {DialogControlsProps} from './types';
import styles from './dialog.module.scss';
import cls from '@utils/conditionalClass';

export function DialogControls(props: DialogControlsProps) {
  const {
    children,
    position = 'end'
  } = props;
  
  return (
    <div className={cls([styles.controls, styles[position]])}>
      {children}
    </div>
  );
}
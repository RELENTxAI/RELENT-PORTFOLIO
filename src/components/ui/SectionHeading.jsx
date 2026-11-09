import React from 'react';
import TechnicalLabel from './TechnicalLabel';
import TextReveal from '../motion/TextReveal';
import styles from './SectionHeading.module.css';

export const SectionHeading = ({
  eyebrow = null,
  title,
  titleAccent = null,
  description = null,
  index = null,
  showRule = false,
  className = '',
  as: Component = 'div',
  ...rest
}) => {
  return (
    <Component className={`${styles.wrapper} ${className}`.trim()} {...rest}>
      <div className={styles.headerRow}>
        {eyebrow && (
          <div className={styles.eyebrowGroup}>
            <TechnicalLabel indicator="slash" color="primary">
              {eyebrow}
            </TechnicalLabel>
          </div>
        )}
        {index && <span className={styles.indexTag}>// {index}</span>}
      </div>

      <h2 className={styles.title}>
        <TextReveal text={title} initialDelay={100} />
        {titleAccent && <TextReveal text={` ${titleAccent}`} className={styles.titleAccent} initialDelay={250} />}
      </h2>

      {description && <p className={styles.description}>{description}</p>}

      {showRule && <div className={styles.rule} aria-hidden="true" />}
    </Component>
  );
};

export default SectionHeading;

import React from 'react';
import { Check, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { useSound } from '../../context/SoundContext';
import styles from './PricingCard.module.css';

export const PricingCard = ({
  plan,
  isSelected,
  onSelect,
  isCouponApplied = false
}) => {
  const { play } = useSound();

  const handleSelect = (e) => {
    e.stopPropagation();
    play('click');
    onSelect(plan.id);
  };

  const handleMouseEnter = () => {
    play('hover');
  };

  const displayPrice = isCouponApplied ? '₹0' : plan.formattedPrice;

  return (
    <div
      className={`${styles.cardWrapper} ${isSelected ? styles.cardSelected : ''}`}
      onClick={handleSelect}
      onMouseEnter={handleMouseEnter}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      aria-label={`Select ${plan.title} plan`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelect(e);
        }
      }}
    >
      {/* Popular or Best Value Badge */}
      {plan.badge && (
        <div className={styles.badgeContainer}>
          <span
            className={`${styles.badge} ${
              plan.badge === 'BEST VALUE' ? styles.badgeBestValue : ''
            }`}
          >
            <Sparkles size={11} /> {plan.badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className={styles.cardHeader}>
        <span className={styles.tagline}>{plan.tagline}</span>
        <h3 className={styles.title}>{plan.title}</h3>
        <p className={styles.description}>{plan.description}</p>
      </div>

      {/* Pricing Row */}
      <div className={styles.pricingRow}>
        <div className={`${styles.currentPrice} ${isCouponApplied ? styles.discountedZero : ''}`}>
          {displayPrice}
        </div>
        {isCouponApplied && (
          <span className={styles.originalPriceStrike}>{plan.formattedPrice}</span>
        )}
        <span className={styles.pricePeriod}>
          {plan.maintenanceDuration ? '/ 30 days' : '/ one-time'}
        </span>

        {isCouponApplied && (
          <div className={styles.couponAppliedPill}>
            <CheckCircle2 size={10} /> 100% OFF
          </div>
        )}
      </div>

      {/* Features List */}
      <ul className={styles.featuresList}>
        {plan.features.map((feature, idx) => (
          <li
            key={idx}
            className={`${styles.featureItem} ${
              feature.highlight ? styles.featureHighlight : ''
            } ${!feature.included ? styles.featureDisabled : ''}`}
          >
            <span className={styles.featureIcon}>
              {feature.included ? (
                <Check size={14} className={styles.iconCheck} />
              ) : (
                <X size={14} className={styles.iconCross} />
              )}
            </span>
            <span>
              {feature.text}
              {feature.notice && (
                <em style={{ display: 'block', fontSize: '11px', opacity: 0.6 }}>
                  ({feature.notice})
                </em>
              )}
            </span>
          </li>
        ))}
      </ul>

      {/* Selection CTA */}
      <button
        type="button"
        className={`${styles.ctaButton} ${isSelected ? styles.ctaButtonSelected : ''}`}
        onClick={handleSelect}
      >
        {isSelected ? (
          <>
            <CheckCircle2 size={15} /> Selected Plan
          </>
        ) : (
          plan.ctaText
        )}
      </button>

      {/* Card Fine Print */}
      {plan.notes && <div className={styles.cardNote}>{plan.notes}</div>}
    </div>
  );
};

export default PricingCard;

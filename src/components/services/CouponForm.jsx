import React, { useState } from 'react';
import { Tag, CheckCircle2, AlertTriangle, X, Loader2, Sparkles } from 'lucide-react';
import { servicesService } from '../../lib/supabase';
import { SERVICE_CONFIG } from '../../data/servicesData';
import { useSound } from '../../context/SoundContext';
import styles from './CouponForm.module.css';

export const CouponForm = ({
  couponCode,
  setCouponCode,
  appliedCoupon,
  setAppliedCoupon,
  selectedPlan
}) => {
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState(null);
  const { play } = useSound();

  const handleApply = async (e) => {
    e.preventDefault();
    const cleanCode = (couponCode || '').trim();

    if (!cleanCode) {
      setValidationError('Please enter a coupon code.');
      play('error');
      return;
    }

    setIsValidating(true);
    setValidationError(null);
    play('click');

    try {
      const res = await servicesService.validateCoupon(cleanCode);

      if (res.success) {
        if (res.is_exhausted) {
          setValidationError(
            'This launch offer has ended. All 10 promotional slots across all plans have been claimed.'
          );
          setAppliedCoupon(null);
          play('error');
        } else {
          setAppliedCoupon({
            code: res.coupon_code || cleanCode.toUpperCase(),
            discountPercent: res.discount_percent || 100,
            slotsRemaining: res.slots_remaining,
            slotsTotal: res.slots_total || 10
          });
          play('toggle');
        }
      } else {
        setValidationError(res.message || 'Invalid coupon code. Please try again.');
        setAppliedCoupon(null);
        play('error');
      }
    } catch (err) {
      console.error('Validation error:', err);
      setValidationError('Failed to connect to coupon verification service. Please try again.');
      setAppliedCoupon(null);
      play('error');
    } finally {
      setIsValidating(false);
    }
  };

  const handleClear = () => {
    play('click');
    setCouponCode('');
    setAppliedCoupon(null);
    setValidationError(null);
  };

  return (
    <div
      className={`${styles.couponWrapper} ${
        appliedCoupon ? styles.couponWrapperActive : ''
      }`}
    >
      {/* Header */}
      <div className={styles.headerBlock}>
        <div>
          <div className={styles.titleArea}>
            <Tag size={18} color="var(--color-primary, #FF6B00)" />
            <h4 className={styles.title}>{SERVICE_CONFIG.offerHeadline}</h4>
            <span className={styles.badge}>
              <Sparkles size={11} /> {SERVICE_CONFIG.offerBadge}
            </span>
          </div>
          <p className={styles.description}>{SERVICE_CONFIG.offerDescription}</p>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleApply} className={styles.formRow}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            className={styles.inputField}
            placeholder="Enter coupon code (e.g. RUDRA107)"
            value={couponCode}
            onChange={(e) => {
              setCouponCode(e.target.value);
              if (validationError) setValidationError(null);
            }}
            disabled={isValidating || Boolean(appliedCoupon)}
            aria-label="Coupon code input"
          />
          {(couponCode || appliedCoupon) && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              title="Clear coupon"
              aria-label="Clear coupon"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {appliedCoupon ? (
          <button
            type="button"
            className={styles.applyButton}
            onClick={handleClear}
            style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#FFFFFF', borderColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            Remove
          </button>
        ) : (
          <button
            type="submit"
            className={styles.applyButton}
            disabled={isValidating || !couponCode.trim()}
          >
            {isValidating ? (
              <>
                <Loader2 size={14} className="spin" /> Verifying...
              </>
            ) : (
              'Apply Coupon'
            )}
          </button>
        )}
      </form>

      {/* Validation Result Messages */}
      {appliedCoupon && (
        <div className={`${styles.statusBanner} ${styles.statusSuccess}`}>
          <CheckCircle2 size={16} className={styles.statusIcon} />
          <div className={styles.statusContent}>
            <div className={styles.statusHeading}>100% Discount Applied</div>
            <div>
              Coupon <strong>{appliedCoupon.code}</strong> verified. Final price for{' '}
              <strong>{selectedPlan.title}</strong> is <strong>₹0</strong>.
            </div>
            {typeof appliedCoupon.slotsRemaining === 'number' && (
              <div className={styles.slotsIndicator}>
                Database Status: {appliedCoupon.slotsRemaining} of {appliedCoupon.slotsTotal} promotional slots available.
              </div>
            )}
          </div>
        </div>
      )}

      {validationError && (
        <div className={`${styles.statusBanner} ${styles.statusError}`}>
          <AlertTriangle size={16} className={styles.statusIcon} />
          <div className={styles.statusContent}>
            <div className={styles.statusHeading}>Coupon Notice</div>
            <div>{validationError}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponForm;

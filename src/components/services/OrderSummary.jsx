import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Loader2, ExternalLink, AlertTriangle, MessageCircle } from 'lucide-react';
import { servicesService } from '../../lib/supabase';
import { SERVICE_CONFIG, getWhatsAppUrl } from '../../data/servicesData';
import { useSound } from '../../context/SoundContext';
import styles from './OrderSummary.module.css';

export const OrderSummary = ({
  plan,
  appliedCoupon,
  onReservationFailed
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [reservationError, setReservationError] = useState(null);
  const [fallbackUrl, setFallbackUrl] = useState(null);
  const { play } = useSound();

  const isCouponActive = Boolean(appliedCoupon);
  const originalPriceFormatted = plan.formattedPrice;
  const discountFormatted = isCouponActive ? plan.formattedPrice : '₹0';
  const finalPriceFormatted = isCouponActive ? '₹0' : plan.formattedPrice;

  const buildWhatsAppMessage = (ref = null) => {
    if (isCouponActive) {
      const refSuffix = ref ? `\nRedemption Reference: ${ref}` : '';
      return `Hello RELENT, I am interested in the ${plan.title} plan priced at ₹0 with launch coupon ${appliedCoupon.code} (Regular ${plan.formattedPrice}).${refSuffix}\nPlease share the next steps.`;
    }

    return `Hello RELENT, I am interested in the ${plan.title} plan priced at ${plan.formattedPrice}. Please share the next steps.`;
  };

  const handleProceedToWhatsApp = async () => {
    play('click');
    setIsProcessing(true);
    setReservationError(null);
    setFallbackUrl(null);

    let reference = null;

    if (isCouponActive) {
      try {
        const result = await servicesService.reserveCoupon(appliedCoupon.code, plan.id);

        if (result && result.success) {
          reference = result.reference;
        } else if (result && result.error === 'COUPON_EXHAUSTED') {
          setIsProcessing(false);
          setReservationError(
            'The promotional offer has reached its 10-customer limit. Please continue at regular price or choose another plan.'
          );
          play('error');
          if (onReservationFailed) onReservationFailed();
          return;
        } else {
          // If offline or reservation unavailable, fall back to manual verification without blocking user
          console.warn('Coupon auto-reservation notice:', result?.message);
          reference = result?.reference || 'MANUAL-VERIFICATION';
        }
      } catch (err) {
        console.warn('Reservation exception, falling back to manual verification:', err);
        reference = 'MANUAL-VERIFICATION';
      }
    }

    const message = buildWhatsAppMessage(reference);
    const targetUrl = getWhatsAppUrl(message);

    setFallbackUrl(targetUrl);
    setIsProcessing(false);

    try {
      const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (!opened || opened.closed || typeof opened.closed === 'undefined') {
        window.location.href = targetUrl;
      }
    } catch {
      window.location.href = targetUrl;
    }
  };

  return (
    <div className={styles.summaryWrapper}>
      {/* Header */}
      <div className={styles.summaryHeader}>
        <h4 className={styles.summaryTitle}>Order Configuration Summary</h4>
        <span className={styles.telemetryTag}>SYS.ORDER // ACTIVE</span>
      </div>

      {/* Summary Table */}
      <div className={styles.summaryTable}>
        <div className={styles.summaryRow}>
          <span className={styles.rowLabel}>Selected Package:</span>
          <span className={styles.rowValue}>{plan.title}</span>
        </div>

        <div className={styles.summaryRow}>
          <span className={styles.rowLabel}>Original Price:</span>
          <span className={styles.rowValue}>{originalPriceFormatted}</span>
        </div>

        <div className={styles.summaryRow}>
          <span className={styles.rowLabel}>Applied Coupon:</span>
          <span className={styles.rowValue}>
            {isCouponActive ? appliedCoupon.code : 'None'}
          </span>
        </div>

        {isCouponActive && (
          <div className={styles.summaryRow}>
            <span className={styles.rowLabel}>Promotional Discount (100%):</span>
            <span className={`${styles.rowValue} ${styles.discountValue}`}>
              -{discountFormatted}
            </span>
          </div>
        )}

        {plan.maintenanceDuration && (
          <div className={styles.summaryRow}>
            <span className={styles.rowLabel}>Maintenance Support:</span>
            <span className={styles.rowValue}>{plan.maintenanceDuration}</span>
          </div>
        )}

        <div className={styles.divider} />

        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Payable Total:</span>
          <span
            className={`${styles.totalAmount} ${
              isCouponActive ? styles.totalZero : ''
            }`}
          >
            {finalPriceFormatted}
          </span>
        </div>
      </div>

      {/* Reservation Error Banner */}
      {reservationError && (
        <div
          style={{
            marginBottom: '16px',
            padding: '12px 14px',
            background: 'rgba(255, 82, 82, 0.12)',
            border: '1px solid rgba(255, 82, 82, 0.4)',
            borderRadius: '6px',
            color: '#FF5252',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px'
          }}
        >
          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>{reservationError}</div>
        </div>
      )}

      {/* Actions */}
      <div className={styles.ctaContainer}>
        <button
          type="button"
          className={`${styles.whatsappButton} ${
            isCouponActive ? styles.couponCtaHighlight : ''
          }`}
          onClick={handleProceedToWhatsApp}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <Loader2 size={16} className="spin" /> Verifying & Connecting...
            </>
          ) : isCouponActive ? (
            <>
              <ShieldCheck size={16} /> Redeem Offer & Continue
            </>
          ) : (
            <>
              <Send size={16} /> Continue to WhatsApp
            </>
          )}
        </button>

        <p className={styles.disclaimerText}>
          Your order request will be sent to RELENT through WhatsApp. Final service confirmation will be provided after reviewing your requirements.
        </p>

        {/* Fallback button if popup was blocked */}
        {fallbackUrl && (
          <div className={styles.fallbackNotice}>
            <span>WhatsApp didn't open automatically?</span>
            <a
              href={fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.fallbackLink}
            >
              Open Direct Chat <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;

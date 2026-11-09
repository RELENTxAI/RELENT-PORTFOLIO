import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Loader2, ExternalLink, AlertTriangle } from 'lucide-react';
import { servicesService } from '../../lib/supabase';
import { SERVICE_CONFIG } from '../../data/servicesData';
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
      if (plan.id === 'hosting-maintenance') {
        return `Hello RELENT! I am interested in the Hosting + Maintenance plan.

Selected Plan: ${plan.title}
Plan ID: ${plan.id}
Original Price: ${plan.formattedPrice}
Coupon Code: ${appliedCoupon.code}
Discount: 100%
Final Price: ₹0
Maintenance Duration: 30 days after launch${ref ? `\nRedemption Reference: ${ref}` : ''}

Please confirm my offer and share the next steps.`;
      }

      return `Hello RELENT! I want to redeem the ${appliedCoupon.code} launch offer.

Selected Plan: ${plan.title}
Plan ID: ${plan.id}
Original Price: ${plan.formattedPrice}
Coupon Code: ${appliedCoupon.code}
Discount: 100%
Discount Amount: ${plan.formattedPrice}
Final Price: ₹0${ref ? `\nRedemption Reference: ${ref}` : ''}

Please confirm my offer and share the next steps.`;
    }

    return `Hello RELENT! I am interested in your Website Development Services.

Selected Plan: ${plan.title}
Plan ID: ${plan.id}
Original Price: ${plan.formattedPrice}
Coupon: None
Final Price: ${plan.formattedPrice}

Please share the next steps.`;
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

        if (!result.success) {
          setIsProcessing(false);
          setReservationError(
            result.message || 'The promotional offer has reached its 10-customer limit. Please continue at regular price or choose another plan.'
          );
          play('error');
          if (onReservationFailed) onReservationFailed();
          return;
        }

        reference = result.reference;
      } catch (err) {
        console.error('Reservation error:', err);
        setIsProcessing(false);
        setReservationError('Unable to reserve promotional slot right now. Please try again or reach out on WhatsApp.');
        play('error');
        return;
      }
    }

    const message = buildWhatsAppMessage(reference);
    const encodedMessage = encodeURIComponent(message);
    const targetUrl = `https://wa.me/${SERVICE_CONFIG.whatsappInternational}?text=${encodedMessage}`;

    setFallbackUrl(targetUrl);
    setIsProcessing(false);

    try {
      const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (!opened || opened.closed || typeof opened.closed === 'undefined') {
        // Popup was blocked by browser
        console.warn('WhatsApp window open was blocked by browser popup setting');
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

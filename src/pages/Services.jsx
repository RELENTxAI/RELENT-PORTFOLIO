import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, AlertCircle, ArrowLeft } from 'lucide-react';
import Container from '../components/layout/Container';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import TechnicalLabel from '../components/ui/TechnicalLabel';
import TextScramble from '../components/motion/TextScramble';

import PricingCard from '../components/services/PricingCard';
import CouponForm from '../components/services/CouponForm';
import OrderSummary from '../components/services/OrderSummary';
import ServiceFAQ from '../components/services/ServiceFAQ';

import { SERVICE_CONFIG, SERVICE_PLANS } from '../data/servicesData';
import styles from './Services.module.css';

const SERVICES_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#/home' },
  { id: 'projects', label: 'Projects', href: '#/projects' },
  { id: 'apps', label: 'Apps', href: '#/apps' },
  { id: 'services', label: 'Services', href: '#/services' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
];

export const Services = ({ onNavigate }) => {
  // Default to second plan (Hosted Website, Popular)
  const [selectedPlanId, setSelectedPlanId] = useState('hosted-website');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Set document title and SEO metadata
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Website Development Services | RELENT';

    let metaDesc = document.querySelector('meta[name="description"]');
    let originalDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Custom website development, code delivery, hosting, and maintenance plans by RELENT.'
      );
    }

    window.scrollTo({ top: 0, behavior: 'instant' });

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute('content', originalDesc);
    };
  }, []);

  const selectedPlan = SERVICE_PLANS.find(p => p.id === selectedPlanId) || SERVICE_PLANS[1];

  return (
    <div className={styles.page}>
      <Navbar
        items={SERVICES_NAV_ITEMS}
        activeSection="services"
        onSelectSection={(id) => {
          if (id === 'services') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (onNavigate) {
            onNavigate(id);
          } else {
            window.location.hash = `#/${id}`;
          }
        }}
      />

      <main className={styles.main}>
        <Container size="default">
          {/* Hero Section */}
          <section className={styles.heroSection}>
            <div className={styles.eyebrow}>
              <TechnicalLabel indicator="pulse" color="primary">
                <TextScramble text="WEBSITE DEVELOPMENT SERVICES // RELENT" durationMs={450} />
              </TechnicalLabel>
            </div>

            <h1 className={styles.headline}>
              <span className={styles.headlineGradient}>{SERVICE_CONFIG.headline}</span>
            </h1>

            <p className={styles.subheadline}>
              {SERVICE_CONFIG.subheadline}
            </p>

            <div className={styles.trustPill}>
              <span className={styles.trustDot} aria-hidden="true" />
              <span>{SERVICE_CONFIG.trustText}</span>
            </div>
          </section>

          {/* Pricing Plans Grid */}
          <section aria-label="Available Service Plans">
            <div className={styles.pricingGrid}>
              {SERVICE_PLANS.map((plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  isSelected={plan.id === selectedPlanId}
                  onSelect={(id) => setSelectedPlanId(id)}
                  isCouponApplied={Boolean(appliedCoupon)}
                />
              ))}
            </div>
          </section>

          {/* Checkout & Coupon Section */}
          <section aria-label="Coupon Validation and Order Summary">
            <div className={styles.checkoutGrid}>
              {/* Coupon Form */}
              <CouponForm
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                appliedCoupon={appliedCoupon}
                setAppliedCoupon={setAppliedCoupon}
                selectedPlan={selectedPlan}
              />

              {/* Order Summary */}
              <OrderSummary
                plan={selectedPlan}
                appliedCoupon={appliedCoupon}
                onReservationFailed={() => setAppliedCoupon(null)}
              />
            </div>
          </section>

          {/* Service Scope Disclaimers Banner */}
          <div className={styles.scopeNoticeBox}>
            <AlertCircle size={18} className={styles.scopeIcon} />
            <div>
              <strong>TRANSPARENT SERVICE SCOPE & HOSTING POLICY:</strong>
              <div style={{ marginTop: '4px' }}>
                All websites are custom-coded to professional production standards. The <strong>Hosting + Maintenance</strong> package includes 30 calendar days of technical monitoring and availability checks from the launch date; ongoing support beyond 30 days is quoted separately. Custom domain registrations, third-party API subscriptions, and dedicated paid server infrastructures remain under client billing.
              </div>
            </div>
          </div>

          {/* FAQ Accordion Section */}
          <ServiceFAQ />
        </Container>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Services;

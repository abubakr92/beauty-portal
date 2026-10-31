import Image from "next/image";
import styles from "./page.module.css";

export function PaymentLogos() {
  return (
    <div className={styles.paymentLogos}>
      <Image src="/join-community/payment-visa.png" alt="Visa" width={37} height={19} />
      <Image src="/join-community/payment-mastercard.png" alt="Mastercard" width={37} height={18} />
      <Image src="/join-community/payment-stripe.png" alt="Stripe" width={37} height={18} />
      <Image src="/join-community/payment-paypal.png" alt="PayPal" width={32} height={15} />
    </div>
  );
}

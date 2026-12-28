import PolicyShell from "../policy-shell";

export default function RefundPolicyPage() {
  return (
    <PolicyShell title="Refund and Cancellation Policy">
      <p><strong>Last Updated:</strong> 26 December 2026</p>
      <p>Thank you for registering for an educational webinar organised by The Trading Minds.</p>
      <p>Please read this Refund and Cancellation Policy carefully before completing your registration.</p>

      <h2>1. Webinar Registration Fee</h2>
      <p>The registration fee for the three-day educational webinar scheduled for 10, 11 and 12 January 2027 is <span className="fee-highlight">₹99</span> per registration.</p>
      <p>Registration is confirmed after successful payment.</p>

      <h2>2. Participant-Initiated Cancellation</h2>
      <p>There is no provision for cancellations of courses once enrolled. Once the payment is processed, the course enrollment is considered final, and cancellations cannot be accommodated.</p>
      <p>All course fees are non-refundable once payment is made.</p>
      <p>Please review this condition before making payment.</p>

      <h2>3. Duplicate Payments</h2>
      <p>If a participant is charged more than once for the same webinar registration due to a duplicate transaction, the additional successful payment will be reviewed and refunded after verification.</p>

      <h2>4. Failed Transactions</h2>
      <p>If an amount is deducted from your account but registration is not confirmed, please contact our support team with the transaction reference.</p>
      <p>We will verify the transaction with the payment gateway and take appropriate action.</p>

      <h2>5. Webinar Cancellation by The Trading Minds</h2>
      <p>If The Trading Minds cancels the webinar without providing an alternative session, eligible registered participants will receive a refund of the registration fee.</p>

      <h2>6. Webinar Rescheduling</h2>
      <p>If the webinar is rescheduled, registered participants will be informed through their registered contact details.</p>

      <h2>7. Participant Non-Attendance</h2>
      <p>All course fees are non-refundable once payment is made.</p>

      <h2>8. Refund Processing</h2>
      <p>Approved refunds will be processed through the original payment method wherever possible.</p>
      <p>The actual time taken for the refund to reflect in the participant&apos;s account may depend on the payment gateway and the participant&apos;s bank.</p>

      <h2>9. How to Request a Refund</h2>
      <p>To submit a refund request, contact:</p>
      <p>Email: <a href="mailto:contact@thetradingminds.com">contact@thetradingminds.com</a></p>
      <p>WhatsApp / Phone: +91 8951456331</p>
      <p>Please provide:</p>
      <ul>
        <li>Full name used during registration.</li>
        <li>Registered mobile number.</li>
        <li>Registered email address.</li>
        <li>Payment transaction ID.</li>
        <li>Reason for the refund request.</li>
      </ul>

      <h2>10. Refund Support</h2>
      <p>Our support team is available:</p>
      <p>Monday to Saturday</p>
      <p>10:00 AM – 7:00 PM IST</p>
      <p>Email: <a href="mailto:contact@thetradingminds.com">contact@thetradingminds.com</a></p>
      <p>Phone: +91 8951456331</p>

      <h2>11. Policy Updates</h2>
      <p>The Trading Minds may update this policy when required. The applicable policy and any changes will be communicated in accordance with applicable law.</p>
      <p>For questions regarding refunds, please contact our support team before submitting a payment.</p>
    </PolicyShell>
  );
}

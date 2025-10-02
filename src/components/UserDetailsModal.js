"use client";

import { motion, AnimatePresence } from "framer-motion";
import styles from "./UserDetailsModal.module.css";

export default function UserDetailsModal({ user, onClose, dark }) {
  return (
    <AnimatePresence>
      {user && (
       <motion.div
  className={`${styles.backdropWrapper} ${dark ? styles.darkBackdrop : ""}`}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
>

          {/* Overlay للخلفية */}
          <div className={styles.overlay} onClick={onClose} />

          {/* المودال */}
          <motion.div
            initial={{ scale: 0.95, y: 10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={styles.modal}
          >
            {/* زر الإغلاق العلوي */}
            <button onClick={onClose} className={styles.closeBtn} aria-label="Close">
              ×
            </button>

            {/* العنوان */}
            <h3 className={styles.title}>{user.name}</h3>
            <p className={styles.subtitle}>
              📧 {user.email} • 📞 {user.phone}
            </p>

            {/* تفاصيل المستخدم */}
            <div className={styles.grid}>
              <div className={styles.card}>
                <div className={styles.label}>🏢 Company</div>
                <div className={styles.value}>{user.company?.name}</div>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>🌐 Website</div>
                <div className={styles.value}>{user.website}</div>
              </div>
              <div className={`${styles.card} ${styles.fullWidth}`}>
                <div className={styles.label}>📍 Address</div>
                <div className={styles.value}>
                  {user.address?.street}, {user.address?.city} {user.address?.zipcode}
                </div>
              </div>
            </div>

            {/* زر الإغلاق السفلي */}
            <div className={styles.footer}>
              <button onClick={onClose} className={styles.closeBottomBtn}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


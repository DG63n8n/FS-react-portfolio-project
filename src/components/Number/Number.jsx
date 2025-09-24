// src/components/Number/Number.jsx
import React, { useEffect, useRef } from 'react';
import styles from './Number.module.css';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from 'react-countup';

function Stat({ end, label, duration = 2, suffix = '+' }) {
  const { ref, inView } = useInView({
    threshold: 0.35,            // เห็น ~35% ของกล่องถือว่าเข้า viewport
    rootMargin: '0px 0px -8% 0px',
    triggerOnce: false,         // ต้องการให้ทำงานทุกครั้งเมื่อเข้า/ออก
  });

  const spanRef = useRef(null);

  const { start, reset } = useCountUp({
    ref: spanRef,
    start: 0,
    end,
    duration,
    startOnMount: false,        // ควบคุมเองผ่าน effect
  });

  useEffect(() => {
    if (inView) {
      reset();                  // เริ่มใหม่ทุกครั้งที่เข้า
      start();
    } else {
      reset();                  // ออกจากจอแล้วรีเซ็ต (ถ้าอยากค้างค่าล่าสุด ให้ลบบรรทัดนี้)
    }
  }, [inView, reset, start]);

  return (
    <div className={styles.number_items} ref={ref}>
      <h3><span ref={spanRef} />{suffix}</h3>
      <p>{label}</p>
    </div>
  );
}

export default function Number() {
  return (
    <div className={styles.number_con}>
      <Stat end={100} label="Project Delivered" duration={5} />
      <Stat end={50}  label="Companies Helped" duration={5} />
      <Stat end={100} label="Years of experience" duration={5} />
      <Stat end={200} label="Happy Clients" duration={5} />
    </div>
  );
}

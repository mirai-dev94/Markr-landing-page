import styles from './ScrollingBanner.module.css';
const schools = ['Northside College','St Clare\'s Academy','Greenhill Primary','Western Heights P–12','Riverside Grammar'];
export default function ScrollingBanner() {
  const doubled = [...schools, ...schools, ...schools, ...schools];
  return (
    <div className={styles.banner}>
      <div className={styles.track}>
        {doubled.map((name, i) => (
          <span key={i} className={styles.item}>{name}</span>
        ))}
      </div>
    </div>
  );
}

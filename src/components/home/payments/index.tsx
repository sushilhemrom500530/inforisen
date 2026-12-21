import Image, { type StaticImageData } from "next/image";
import american from "../../../assets/visited/american.png";
import bkash from "../../../assets/visited/bkash.png";
import cellfin from "../../../assets/visited/cellfin.png";
import cityTouch from "../../../assets/visited/city-touch.png";
import dbbl from "../../../assets/visited/dba.png";
import dmoney from "../../../assets/visited/dmoney.png";
import islamicWallet from "../../../assets/visited/islamic-wallet.png";
import mastercard from "../../../assets/visited/mastercard.png";
import mcash from "../../../assets/visited/mcash.png";
import meghnaPay from "../../../assets/visited/meghna-pay.png";
import mtb from "../../../assets/visited/mtb.png";
import nagad from "../../../assets/visited/nagad.png";
import ok from "../../../assets/visited/ook.png";
import rocket from "../../../assets/visited/rocket.png";
import tap from "../../../assets/visited/tap.png";
import unionpay from "../../../assets/visited/unionpay.png";
import upay from "../../../assets/visited/upay.png";
import visa from "../../../assets/visited/visa.png";
import ui from "../shared/ui.module.css";
import styles from "./payments.module.css";

const methods: { name: string; logo: StaticImageData }[] = [
  { name: "bKash", logo: bkash },
  { name: "Nagad", logo: nagad },
  { name: "Rocket", logo: rocket },
  { name: "Upay", logo: upay },
  { name: "Visa", logo: visa },
  { name: "Mastercard", logo: mastercard },
  { name: "American Express", logo: american },
  { name: "UnionPay", logo: unionpay },
  { name: "CellFin", logo: cellfin },
  { name: "Dmoney", logo: dmoney },
  { name: "mCash", logo: mcash },
  { name: "Tap", logo: tap },
  { name: "OK Wallet", logo: ok },
  { name: "Meghna Pay", logo: meghnaPay },
  { name: "MTB", logo: mtb },
  { name: "City Touch", logo: cityTouch },
  { name: "DBBL", logo: dbbl },
  { name: "Islamic Wallet", logo: islamicWallet },
];

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className={styles.row}>
      {methods.map((method) => (
        <li className={styles.chip} key={method.name}>
          <Image
            alt={hidden ? "" : method.name}
            className={styles.logo}
            src={method.logo}
            unoptimized
          />
        </li>
      ))}
    </ul>
  );
}

export default function PaymentsSection() {
  return (
    <section aria-labelledby="payments-heading" className={styles.section}>
      <div className={`${ui.container} ${styles.inner}`}>
        <div data-reveal="left">
          <h2 className={styles.heading} id="payments-heading">
            Add funds the way you already pay
          </h2>
          <p className={styles.text}>
            18 local wallets, banks and cards. Balance updates instantly.
          </p>
        </div>

        <div className={styles.marquee} data-reveal="fade">
          <div className={styles.track}>
            <LogoRow />
            <LogoRow hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

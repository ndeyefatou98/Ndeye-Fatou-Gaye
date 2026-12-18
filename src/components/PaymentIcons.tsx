export function WaveIcon({ className = 'h-5 w-5 shrink-0' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/image_b6ba5ef7.png"
      alt="Wave"
      className={`${className} rounded-[5px] object-cover`}
    />
  );
}

export function OrangeMoneyIcon({
  className = 'h-5 w-5 shrink-0',
}: {
  className?: string;
}) {
  return (
    <img
      src="/assets/aistudio/image_89d64934.png"
      alt="Orange Money"
      className={`${className} rounded-[5px] bg-white object-contain`}
    />
  );
}

export function CardBrandIcon({
  className = 'h-5 w-5 shrink-0',
}: {
  className?: string;
}) {
  return (
    <span
      className={`${className} inline-flex overflow-hidden rounded-[5px] bg-white`}
    >
      <img
        src="/assets/aistudio/image_7ae44658.png"
        alt="Visa et Mastercard"
        className="h-full w-full scale-[1.1] object-cover object-[50%_12%]"
      />
    </span>
  );
}

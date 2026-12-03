import logoIcon from '../assets/xortican-logo.png';

const BrandLogo = ({ size = 'sm' }) => {
  const isSmall = size === 'sm';

  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <img
        src={logoIcon}
        alt="Xortican Technologies Logo"
        className={`${isSmall ? 'w-9 h-9 xl:w-10 xl:h-10' : 'w-11 h-11 md:w-12 md:h-12'} object-contain shrink-0`}
      />

      <div className="flex flex-col justify-center">
        <span
          className={`${
            isSmall ? 'text-xl xl:text-[23px]' : 'text-2xl md:text-[26px]'
          } font-semibold tracking-tight leading-none text-[#0894CC]`}
        >
          Xortican
        </span>

        <span className="my-1 h-[2px] w-full bg-gray-400/80 rounded-full block" />

        <span
          className={`${
            isSmall ? 'text-[10.5px] xl:text-[11.5px]' : 'text-xs md:text-[13px]'
          } font-medium tracking-[0.06em] leading-none text-[#F28533] text-center`}
        >
          Technologies
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;

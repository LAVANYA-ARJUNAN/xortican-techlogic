import logoIcon from '../assets/xortican-logo.png';

const BrandLogo = ({ size = 'sm' }) => {
  const isSmall = size === 'sm';

  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <img
        src={logoIcon}
        alt="Xortican Techlogic Logo"
        className={`${isSmall ? 'w-9 h-9 xl:w-10 xl:h-10' : 'w-11 h-11 md:w-12 md:h-12'} object-contain shrink-0`}
      />

      <div className="flex flex-col justify-center">
        <span
          className={`${
            isSmall ? 'text-xl xl:text-[23px]' : 'text-2xl md:text-[26px]'
          } font-bold tracking-tight leading-none bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#8B5CF6] bg-clip-text text-transparent`}
        >
          Xortican
        </span>

        <span className="my-0.5 h-[2px] w-full bg-gray-400/80 rounded-full block" />

        <span
          className={`${
            isSmall ? 'text-xl xl:text-[23px]' : 'text-2xl md:text-[26px]'
          } font-semibold tracking-tight leading-none text-[#F28533] text-center`}
        >
          Techlogic
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;

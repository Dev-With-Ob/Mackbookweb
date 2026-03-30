type NavButtonProps = {
  img: string;
  label: string;
  onClick: () => void;
};

function NavButtons({ img, label, onClick }: NavButtonProps) {
  return (
    <div
      onClick={onClick}
      className="relative hidden lg:block rounded-lg  flex w-16 h-16 flex-col justify-center items-center cursor-pointer group "
    >
      <span className="bg-neutral-950/60 px-2  rounded-sm absolute  text-white opacity-0 group-hover:opacity-100 top-[-2.5rem] transition-all duration-75">
        {label}
      </span>

      <img
        src={img}
        alt={label}
        className="w-full h-full object-cover transition-all duration-300 group-hover:scale-130"
      />
    </div>
  );
}

export default NavButtons;

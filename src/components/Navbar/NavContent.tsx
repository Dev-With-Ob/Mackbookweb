type Props = {
  data?: {
    left: string[];
    right: string[];
  };
};

const NavContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <div className="flex gap-16 p-8 text-white text-left ">
      
      <div >
        <h3 className=" text-white/80 mb-2">Explore</h3>
        {data.left.map((item, index) => (
          <p key={index} className="py-1 text-3xl font-bold  cursor-pointer">
            {item}
          </p>
        ))}
      </div>

      <div>
       <h3 className=" text-white/80 mb-2">Quick Links</h3>
        {data.right.map((item, index) => (
          <p key={index} className="py-1 text-md font-semibold  cursor-pointer">
            {item}
          </p>
        ))}
      </div>

    </div>
  );
};

export default NavContent;
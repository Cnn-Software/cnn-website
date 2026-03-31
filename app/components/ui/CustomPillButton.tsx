const CustomPillButton = ({ text, className, href }: { text: string, className:string, href?: string }) => {
  return (
    <a href={href} className={`${className} flex items-center justify-center  px-8 py-3 rounded-lg  transition-all duration-300 font-medium transform cursor-pointer `}>
      {text}
    </a>
  );
};

export default CustomPillButton;

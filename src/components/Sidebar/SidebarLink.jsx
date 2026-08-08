const SidebarLink = ({ index, text, Icon, SelectedIcon, value, setValue }) => {
  return (
    <a
      onClick={() => setValue(index)}
      href="#"
      className={`p-2 hover:bg-slate-950 transition flex items-center gap-1.5 ${value === index ? "font-bold bg-slate-950" : ""}`}
    >
      {value === index ? (
        <SelectedIcon fontSize="small" />
      ) : (
        <Icon fontSize="small" />
      )}
      {text}
    </a>
  );
};

export default SidebarLink;

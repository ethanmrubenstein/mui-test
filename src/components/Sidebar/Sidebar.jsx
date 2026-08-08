import {
  RestoreOutlined as RestoreOutlinedIcon,
  Restore as RestoreIcon,
  FavoriteBorderOutlined as FavoriteBorderOutlinedIcon,
  Favorite as FavoriteIcon,
  LocationOnOutlined as LocationOnOutlinedIcon,
  LocationOn as LocationOnIcon,
} from "@mui/icons-material";
import SidebarLink from "./SidebarLink";

const Sidebar = ({ value, setValue }) => {
  return (
    <nav className="bg-slate-800 border-r border-gray-700 flex flex-col w-full max-w-37.5 gap-2">
      <SidebarLink
        index={0}
        text="Recents"
        Icon={RestoreOutlinedIcon}
        SelectedIcon={RestoreIcon}
        value={value}
        setValue={setValue}
      />
      <SidebarLink
        index={1}
        text="Favorites"
        Icon={FavoriteBorderOutlinedIcon}
        SelectedIcon={FavoriteIcon}
        value={value}
        setValue={setValue}
      />
      <SidebarLink
        index={2}
        text="Nearby"
        Icon={LocationOnOutlinedIcon}
        SelectedIcon={LocationOnIcon}
        value={value}
        setValue={setValue}
      />
    </nav>
  );
};

export default Sidebar;

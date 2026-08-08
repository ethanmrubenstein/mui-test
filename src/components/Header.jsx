import { Button } from "@mui/material";

const Header = () => {
  return (
    <div className="bg-slate-800 flex justify-between items-center p-2 border-b border-gray-700">
      <p className="text-2xl">Header</p>
      <div className="flex items-center gap-1.5">
        <Button variant="contained">Login</Button>
        <Button variant="contained" color="success">
          Signup
        </Button>
      </div>
    </div>
  );
};

export default Header;

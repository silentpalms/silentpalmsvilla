import { poppins } from "@/app/fonts";
import Nav from "./Nav";
const AdminLayout = ({ children }) => {
  return (
    <div className={`${poppins.className}`}>
      <div>
        <Nav />
      </div>

      <div className=" pl-2">{children}</div>
    </div>
  );
};

export default AdminLayout;

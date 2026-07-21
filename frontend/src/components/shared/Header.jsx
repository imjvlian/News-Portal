import React from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import DarkModeToggler from "../ui/DarkModeToggler";
import { useDispatch, useSelector } from "react-redux";
import { signOutSuccess } from "@/redux/user/userSlice";
import { toast } from "@/hooks/use-toast";
import logo from "../../assets/logo.PNG";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  const handleSignout = async () => {
    try {
      const res = await fetch("/api/user/signout", {
        method: "POST",
      });
      const data = await res.json();

      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signOutSuccess());
        toast({ title: "Logged out!" });
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="shadow-lg sticky dark:shadow-gray-900">
      <div className="flex justify-between items-center max-w-6xl lg:max=w-7xl mx-auto p-4">
        <Link to={"/"}>
          <div className="h-12">
            <img
              src={logo}
              alt="Logo"
              className="h-full w-full object-contain"
            />
          </div>
          {/* <h1 className="font-bold text-xl sm:text-2xl flex flex-wrap">
            <span className="text-slate-500">Test</span>
            <span className="text-slate-900">Frontend</span>
          </h1> */}
        </Link>

        <form className="p-3 bg-slate-100 rounded-lg flex items-center">
          <input
            type="text"
            placeholder="Search..."
            className="focus:outline-none bg-transparent w-24 sm:w-64"
          />

          <button>
            <FaSearch className="text-slate-600" />
          </button>
        </form>

        <ul className="flex gap-4">
          <Link to={"/"}>
            <li className="hidden lg:inline text-slate-700 dark:text-slate-300 hover:underline">
              Home
            </li>
          </Link>

          <Link to={"/about"}>
            <li className="hidden lg:inline text-slate-700 dark:text-slate-300 hover:underline">
              About
            </li>
          </Link>

          <Link to={"/about"}>
            <li className="hidden lg:inline text-slate-700 dark:text-slate-300 hover:underline">
              Contact
            </li>
          </Link>

          <Link to={"/news"}>
            <li className="hidden lg:inline text-slate-700 dark:text-slate-300 hover:underline">
              Articles
            </li>
          </Link>
        </ul>

        <div className="flex align-item-center gap-4">
          {/* Current User */}
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="min-w-10 min-h-10">
                  <img
                    src={currentUser.profilePicture}
                    alt="user photo"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-60">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-gray-400" />

                <DropdownMenuItem className="block font-semibold text-sm">
                  <div className="flex flex-col gap-1">
                    <span>{currentUser.username}</span>
                    <span>{currentUser.email}</span>
                  </div>
                </DropdownMenuItem>

                <DropdownMenuItem className="font-semibold mt-2">
                  <Link to="/dashboard?tab=profile">Profile</Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="font-semibold mt-2"
                  onClick={handleSignout}
                >
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to={"/sign-in"}>
              <Button>Sign In</Button>
            </Link>
          )}

          <DarkModeToggler />
        </div>
      </div>
    </header>
  );
};

export default Header;

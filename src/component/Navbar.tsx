"use client";

import logo from "@/assests/logo.png";
import { IUser } from "@/models/user.model";
import { AnimatePresence, motion } from "motion/react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AiOutlineAppstore,
  AiOutlineClose,
  AiOutlineHome,
  AiOutlineLogout,
  AiOutlineMenu,
  AiOutlinePhone,
  AiOutlineSearch,
  AiOutlineShop,
  AiOutlineShoppingCart,
  AiOutlineUser,
} from "react-icons/ai";
import { GoListOrdered } from "react-icons/go";

function Navbar({ user }: { user: IUser }) {
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className=" fixed top-0 left-0 w-full bg-black text-white z-100 shadow-lg">
      <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => router.push("/")}
        >
          <Image
            src={logo}
            width={40}
            height={40}
            alt="logo"
            className=" rounded-full"
          />
          <span className="text-xl font-semibold hidden sm:inline">
            ShopNest
          </span>
        </div>
        {user.role === "user" ? (
          <>
            <div className="md:flex hidden gap-8">
              <NavItem label="Home" path="/" router={router} />
              <NavItem label="Category" path="/category" router={router} />
              <NavItem label="Shop" path="/shop" router={router} />
              <NavItem label="Orders" path="/orders" router={router} />
            </div>
            <div className="hidden md:flex gap-6 items-center">
              <IconBtn
                Icon={AiOutlineSearch}
                onClick={() => router.push("/category")}
              />
              <IconBtn
                Icon={AiOutlinePhone}
                onClick={() => router.push("/support")}
              />
              {user.role === "user" && (
                <CartBtn router={router} count={user.carts?.length || "0"} />
              )}
              <div className=" relative">
                {user?.image ? (
                  <Image
                    src={user?.image}
                    className="w-10 h-10 rounded-full object-cover border border-gray-700 cursor-pointer"
                    alt="user"
                    width={32}
                    height={32}
                    onClick={() => setOpenMenu(!openMenu)}
                  />
                ) : (
                  <IconBtn
                    Icon={AiOutlineUser}
                    onClick={() => setOpenMenu(!openMenu)}
                  />
                )}
                <AnimatePresence>
                  {openMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                      className=" absolute right-0 mt-3 backdrop-blur-lg rounded-xl shadow-lg border w-48 bg-[#6a69693c]"
                    >
                      <DropDownBtn
                        Icon={AiOutlineUser}
                        label="Profile"
                        onClick={() => {
                          router.push("/profile");
                          setOpenMenu(false);
                        }}
                      />

                      <DropDownBtn
                        Icon={AiOutlineLogout}
                        label="SignOut"
                        onClick={() => {
                          signOut();
                          setOpenMenu(false);
                        }}
                      />
                    </motion.div>
                  )}{" "}
                </AnimatePresence>
              </div>
            </div>
          </>
        ) : (
          <div className=" hidden md:flex items-center gap-4">
            <IconBtn
              Icon={AiOutlinePhone}
              onClick={() => router.push("/support")}
            />
            <div className=" relative">
              {user?.image ? (
                <Image
                  src={user?.image}
                  className="w-10 h-10 rounded-full object-cover border border-gray-700 cursor-pointer"
                  alt="user"
                  width={32}
                  height={32}
                  onClick={() => setOpenMenu(!openMenu)}
                />
              ) : (
                <IconBtn
                  Icon={AiOutlineUser}
                  onClick={() => setOpenMenu(!openMenu)}
                />
              )}
              <AnimatePresence>
                {openMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className=" absolute right-0 mt-3 backdrop-blur-lg rounded-xl shadow-lg border w-48 bg-[#6a69693c]"
                  >
                    <DropDownBtn
                      Icon={AiOutlineUser}
                      label="Profile"
                      onClick={() => {
                        router.push("/profile");
                        setOpenMenu(false);
                      }}
                    />

                    <DropDownBtn
                      Icon={AiOutlineLogout}
                      label="SignOut"
                      onClick={() => {
                        signOut();
                        setOpenMenu(false);
                      }}
                    />
                  </motion.div>
                )}{" "}
              </AnimatePresence>
            </div>
          </div>
        )}

        <div className="flex items-center md:hidden gap-4">
          {user.role === "vendor" || user.role === "admin" ? (
            <>
              <IconBtn
                Icon={AiOutlinePhone}
                onClick={() => router.push("/support")}
              />
              <div className=" relative">
                {user?.image ? (
                  <Image
                    src={user?.image}
                    className="w-10 h-10 rounded-full object-cover border border-gray-700 cursor-pointer"
                    alt="user"
                    width={32}
                    height={32}
                    onClick={() => setOpenMenu(!openMenu)}
                  />
                ) : (
                  <IconBtn
                    Icon={AiOutlineUser}
                    onClick={() => setOpenMenu(!openMenu)}
                  />
                )}
                <AnimatePresence>
                  {openMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                      className=" absolute right-0 mt-3 backdrop-blur-lg rounded-xl shadow-lg border w-48 bg-[#6a69693c]"
                    >
                      <DropDownBtn
                        Icon={AiOutlineUser}
                        label="Profile"
                        onClick={() => {
                          router.push("/profile");
                          setOpenMenu(false);
                        }}
                      />

                      <DropDownBtn
                        Icon={AiOutlineLogout}
                        label="SignOut"
                        onClick={() => {
                          signOut();
                          setOpenMenu(false);
                        }}
                      />
                    </motion.div>
                  )}{" "}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <IconBtn
                Icon={AiOutlineSearch}
                onClick={() => router.push("/category")}
              />
              <IconBtn
                Icon={AiOutlinePhone}
                onClick={() => router.push("/support")}
              />
              <CartBtn router={router} count={user.carts?.length || "0"} />
              <AiOutlineMenu
                size={28}
                className=" cursor-pointer"
                onClick={() => setSidebarOpen(true)}
              />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                    className="fixed top-0 right-0 h-screen w-[65%] bg-black/90 backdrop-blur-lg text-white p-6"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h1 className="text-xl font-semibold">Menu</h1>
                      <AiOutlineClose
                        size={28}
                        className=" cursor-pointer"
                        onClick={() => setSidebarOpen(false)}
                      />
                    </div>
                    <div className="flex flex-col gap-4 text-lg">
                      <SidebarBtn
                        label="Home"
                        Icon={AiOutlineHome}
                        path={"/"}
                        router={router}
                        setSidebarOpen={setSidebarOpen}
                      />
                      <SidebarBtn
                        label="Category"
                        Icon={AiOutlineAppstore}
                        path={"/category"}
                        router={router}
                        setSidebarOpen={setSidebarOpen}
                      />
                      <SidebarBtn
                        label="Shop"
                        Icon={AiOutlineShop}
                        path={"/shop"}
                        router={router}
                        setSidebarOpen={setSidebarOpen}
                      />
                      <SidebarBtn
                        label="Orders"
                        Icon={GoListOrdered}
                        path={"/orders"}
                        router={router}
                        setSidebarOpen={setSidebarOpen}
                      />
                      <SidebarBtn
                        label="Profile"
                        Icon={AiOutlineUser}
                        path={"/profile"}
                        router={router}
                        setSidebarOpen={setSidebarOpen}
                      />
                      <SidebarForSignOutBtn
                        label="SignOut"
                        Icon={AiOutlineLogout}
                        setSidebarOpen={setSidebarOpen}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;

const NavItem = ({ label, path, router }: any) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    onClick={() => router.push(path)}
    className=" hover:text-gray-300"
  >
    {label}
  </motion.button>
);

const IconBtn = ({ Icon, onClick }: any) => (
  <motion.button whileHover={{ scale: 1.1 }} onClick={onClick}>
    <Icon size={24} />
  </motion.button>
);

const DropDownBtn = ({ Icon, label, onClick }: any) => (
  <button
    className="flex items-center gap-3 px-4 py-2 hover:bg-white/10 text-left w-full"
    onClick={() => {
      onClick();
    }}
  >
    <Icon size={18} />
    {label}
  </button>
);

const CartBtn = ({ router, count }: any) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    onClick={() => router.push("/cart")}
    className=" relative"
  >
    <AiOutlineShoppingCart size={24} />
    {count && (
      <span className=" absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full px-1">
        {count}
      </span>
    )}
  </motion.button>
);

const SidebarBtn = ({ label, path, router, Icon, setSidebarOpen }: any) => (
  <button
    className="flex items-center px-4 py-2 rounded-lg bg-[#6a69693c] hover:bg-white/10 text-left gap-3"
    onClick={() => {
      router.push(path);
      setSidebarOpen(false);
    }}
  >
    <Icon size={20} />
    {label}
  </button>
);

const SidebarForSignOutBtn = ({ label, Icon, setSidebarOpen }: any) => (
  <button
    className="flex items-center px-4 py-2 rounded-lg bg-[#6a69693c] hover:bg-white/10 text-left gap-3"
    onClick={() => {
      signOut();
      setSidebarOpen(false);
    }}
  >
    <Icon size={20} />
    {label}
  </button>
);

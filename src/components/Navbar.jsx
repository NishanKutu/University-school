import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { buttonVariants, Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import {
  BellIcon,
  BookOpenIcon,
  SlashIcon,
  ChevronsUpDownIcon,
  CheckIcon,
  PlusCircleIcon,
  LogOut,
  Settings,
  User,
  MenuIcon,
  GraduationCapIcon,
  //   CalendarIcon,
  //   FileTextIcon,
  //   MailIcon,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  //   CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ---------------------- Navigation Data ----------------------
const navigationLinks = [
  {
    name: "Menu",
    items: [
      { to: "/", label: "Home" },
      { to: "/academics", label: "Academics" },
      { to: "/admissions", label: "Admissions" },
      { to: "/faculty", label: "Faculty" },
      { to: "/events", label: "Events & News" },
      { to: "/library", label: "Library" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

// ---------------------- Search + Cmd/Ctrl+K Modal ----------------------
// export function Search({ className, ...props }) {
//   const [open, setOpen] = React.useState(false);
//   const [isMac] = React.useState(
//     () =>
//       typeof navigator !== "undefined" &&
//       navigator.platform.toUpperCase().includes("MAC"),
//   );
//   const navigate = useNavigate();

//   React.useEffect(() => {
//     const handleKeyDown = (e) => {
//       if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
//         e.preventDefault();
//         setOpen((prev) => !prev);
//       }
//     };

//     document.addEventListener("keydown", handleKeyDown);
//     return () => document.removeEventListener("keydown", handleKeyDown);
//   }, []);

//   const handleSelect = (path) => {
//     setOpen(false);
//     navigate(path);
//   };

//   return (
//     <>
//       <Button
//         type="button"
//         variant="secondary"
//         onClick={() => setOpen(true)}
//         className={cn(
//           "bg-muted/50 text-muted-foreground relative h-8 w-full justify-start pl-2.5 font-normal shadow-none sm:pr-12 md:w-40 lg:w-56 xl:w-64",
//           className,
//         )}
//         {...props}
//       >
//         <span>Search...</span>
//         <div className="absolute top-1.5 right-1.5 hidden gap-1 sm:flex">
//           <CommandMenuKbd>{isMac ? "⌘" : "Ctrl"}</CommandMenuKbd>
//           <CommandMenuKbd className="h-5 w-5">K</CommandMenuKbd>
//         </div>
//       </Button>

//       <CommandDialog open={open} onOpenChange={setOpen}>
//         <CommandInput placeholder="Search pages, courses, events, or handbook..." />
//         <CommandList>
//           <CommandEmpty>No results found.</CommandEmpty>

//           <CommandGroup heading="School Pages">
//             {navigationLinks[0].items.map((item) => (
//               <CommandItem
//                 key={item.to}
//                 value={item.label}
//                 onSelect={() => handleSelect(item.to)}
//               >
//                 <FileTextIcon className="mr-2 h-4 w-4" />
//                 <span>{item.label}</span>
//               </CommandItem>
//             ))}
//           </CommandGroup>

//           <CommandSeparator />

//           <CommandGroup heading="Quick Resources">
//             <CommandItem
//               value="Announcements"
//               onSelect={() => handleSelect("/announcements")}
//             >
//               <BellIcon className="mr-2 h-4 w-4" />
//               <span>Announcements</span>
//             </CommandItem>
//             <CommandItem
//               value="Student Handbook"
//               onSelect={() => handleSelect("/resources")}
//             >
//               <BookOpenIcon className="mr-2 h-4 w-4" />
//               <span>Student Handbook</span>
//             </CommandItem>
//             <CommandItem
//               value="Academic Calendar"
//               onSelect={() => handleSelect("/events")}
//             >
//               <CalendarIcon className="mr-2 h-4 w-4" />
//               <span>Academic Calendar</span>
//             </CommandItem>
//             <CommandItem
//               value="Admissions Office"
//               onSelect={() => handleSelect("/contact")}
//             >
//               <MailIcon className="mr-2 h-4 w-4" />
//               <span>Contact Admissions</span>
//             </CommandItem>
//           </CommandGroup>
//         </CommandList>
//       </CommandDialog>
//     </>
//   );
// }

// function CommandMenuKbd({ className, ...props }) {
//   return (
//     <kbd
//       className={cn(
//         "bg-background text-muted-foreground pointer-events-none flex h-5 items-center justify-center gap-1 rounded border px-1 font-sans text-[0.7rem] font-medium select-none",
//         className,
//       )}
//       {...props}
//     />
//   );
// }

// ---------------------- Campus / Portal Switcher ----------------------
const defaultPortals = [
  { id: "main-campus", name: "Main Campus", path: "/" },
  { id: "student-portal", name: "Student Portal", path: "/student-portal" },
  { id: "faculty-portal", name: "Faculty Portal", path: "/faculty-portal" },
];

export function PortalSwitcher() {
  const [portal, setPortal] = React.useState(defaultPortals[0]);
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          role="combobox"
          aria-expanded={open}
          className="max-w-40 cursor-pointer justify-start px-2 sm:max-w-50 flex items-center gap-2"
        >
          <div className="h-5 w-5 shrink-0 rounded-full bg-primary/15 flex items-center justify-center">
            <GraduationCapIcon className="h-3.5 w-3.5 text-primary" />
          </div>
          <p className="truncate text-sm font-medium">{portal.name}</p>
          <ChevronsUpDownIcon className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-50 p-0" align="start">
        <Command>
          <CommandInput placeholder="Search portal..." />
          <CommandList>
            <CommandEmpty>No portal found.</CommandEmpty>
            <CommandGroup>
              {defaultPortals.map((item) => (
                <CommandItem
                  key={item.id}
                  value={item.name}
                  onSelect={(currentValue) => {
                    const selected = defaultPortals.find(
                      (p) =>
                        p.name.toLowerCase() === currentValue.toLowerCase(),
                    );
                    if (selected) {
                      setPortal(selected);
                      navigate(selected.path);
                    }
                    setOpen(false);
                  }}
                  className="flex items-center gap-2"
                >
                  <span className="flex-1">{item.name}</span>
                  <CheckIcon
                    className={cn(
                      "ml-auto h-4 w-4",
                      portal.id === item.id ? "opacity-100" : "opacity-0",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  setOpen(false);
                  navigate("/admissions");
                }}
                className="flex items-center gap-2"
              >
                <PlusCircleIcon className="h-4 w-4" />
                <span>Admissions Inquiry</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

// ---------------------- Mobile Navigation ----------------------
function MobileNav({ nav }) {
  const [open, setOpen] = React.useState(false);
  const location = useLocation();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden h-8 w-8">
          <MenuIcon className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-65">
        <SheetHeader>
          <SheetTitle className="text-left">Navigation</SheetTitle>
        </SheetHeader>
        <nav className="mt-6 flex flex-col gap-2">
          {nav[0]?.items.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

// ---------------------- User Profile Dropdown ----------------------
function UserProfileDropdown({ align = "end", sizeClass = "h-8 w-8" }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            sizeClass,
          )}
          aria-label="Open user menu"
        >
          <Avatar className="h-full w-full">
            <AvatarImage src="/avatar-1.png" alt="Student avatar" />
            <AvatarFallback>ST</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align={align} className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Alex Morgan</p>
            <p className="text-xs leading-none text-muted-foreground">
              Grade 11 • Student ID #4092
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link to="/profile" className="flex items-center">
              <User className="mr-2 h-4 w-4" />
              <span>Student Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/courses" className="flex items-center">
              <BookOpenIcon className="mr-2 h-4 w-4" />
              <span>My Courses</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/settings" className="flex items-center">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ---------------------- Main Navbar ----------------------
export default function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col gap-3 border-b border-border/80 bg-background/85 px-4 pt-3 backdrop-blur-md transition-colors xl:px-6">
      {/* Top Row */}
      <div className="flex w-full items-center justify-between gap-4">
        <div className="flex flex-1 items-center justify-start gap-2">
          {/* School Logo */}
          <Link
            to="/"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "hidden md:flex h-8 w-8",
            )}
            aria-label="School Home"
          >
            <GraduationCapIcon className="h-5 w-5" />
          </Link>

          <SlashIcon className="hidden md:flex h-4 w-4 text-muted-foreground rotate-[-20deg]" />

          <MobileNav nav={navigationLinks} />

          <PortalSwitcher />
        </div>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-2.5 md:flex-1">
          {/* <Search className="hidden md:flex" /> */}

          <Separator orientation="vertical" className="hidden h-5 md:flex" />

          {/* Theme Toggle */}
          <ThemeToggle />

          <div className="hidden items-center gap-1.5 sm:flex">
            <Link
              to="/announcements"
              aria-label="Announcements"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "h-8 w-8",
              )}
            >
              <BellIcon className="h-4 w-4" />
            </Link>

            <Link
              to="/resources"
              aria-label="Student Handbook"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "h-8 w-8",
              )}
            >
              <BookOpenIcon className="h-4 w-4" />
            </Link>
          </div>

          <Separator orientation="vertical" className="hidden h-5 sm:flex" />

          <UserProfileDropdown align="end" sizeClass="h-8 w-8" />
        </div>
      </div>

      {/* Bottom Row: Desktop Links */}
      <div className="flex w-full items-center justify-start pb-1.5">
        <NavigationMenu className="max-md:hidden">
          <NavigationMenuList>
            {navigationLinks[0].items.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <NavigationMenuItem key={link.to}>
                  <NavigationMenuLink asChild>
                    <Link
                      to={link.to}
                      data-active={isActive}
                      className="text-foreground/60 data-[active=true]:text-foreground data-[active=true]:font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground rounded-md px-3 py-1.5 text-sm transition-colors outline-none"
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}

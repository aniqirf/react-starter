import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, LogOut, User, Bell, Moon, Sun } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useTheme } from "next-themes"

export default function Header({ onToggleSidebar }) {
  const navigate = useNavigate()
  const { theme, setTheme } = useTheme()

  return (
    <header className="flex items-center justify-between p-4 border-b bg-blue-900 text-white backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar}>
          <Menu className="h-4 w-4" />
        </Button>
        <h1 className="text-xl font-bold">My App</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64 bg-white shadow-lg border backdrop-blur-sm" align="end" forceMount>
            <DropdownMenuItem>
              <div>
                <div className="font-medium">New Message</div>
                <div className="text-sm text-gray-500">From John Doe</div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <div>
                <div className="font-medium">Update Available</div>
                <div className="text-sm text-gray-500">Version 2.1.0 is ready</div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <div>
                <div className="font-medium">System Maintenance</div>
                <div className="text-sm text-gray-500">Scheduled for tonight</div>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" alt="User" />
                <AvatarFallback>UN</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-white shadow-lg border backdrop-blur-sm" align="end" forceMount>
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-1 border-t border-gray-200" />
            <DropdownMenuItem className="text-red-600 focus:text-red-700" onClick={() => { toast.success("Logged out successfully"); navigate('/login') }}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

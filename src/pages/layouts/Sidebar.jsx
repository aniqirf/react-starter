import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Home, User, Settings, ChevronDown, ChevronRight, Wrench } from "lucide-react"

export default function Sidebar({ isCollapsed }) {
    const [isToolsOpen, setIsToolsOpen] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()

    return (
        <aside className={`p-4 border-r bg-muted/10 transition-all duration-300 flex flex-col ${isCollapsed ? 'w-16' : 'w-64'}`}>
            <header className="mb-4">
                {!isCollapsed && <h2 className="text-lg font-semibold">My App</h2>}
                {isCollapsed && <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">M</div>}
            </header>
            <nav className="space-y-2 flex-1">
                <Button variant="ghost" className={`w-full justify-start hover:scale-105 transition-transform duration-200 ${location.pathname === '/dashboard' ? 'bg-blue-600 text-white' : ''} ${isCollapsed ? 'px-2' : ''}`} onClick={() => navigate('/dashboard')}>
                    <Home className="h-4 w-4" />
                    {!isCollapsed && <span className="ml-2">Dashboard</span>}
                </Button>
                <Button variant="ghost" className={`w-full justify-start hover:scale-105 transition-transform duration-200 ${location.pathname === '/profile' ? 'bg-blue-600 text-white' : ''} ${isCollapsed ? 'px-2' : ''}`} onClick={() => navigate('/profile')}>
                    <User className="h-4 w-4" />
                    {!isCollapsed && <span className="ml-2">Profile</span>}
                </Button>
                <Button variant="ghost" className={`w-full justify-start hover:scale-105 transition-transform duration-200 ${isCollapsed ? 'px-2' : ''}`}>
                    <Settings className="h-4 w-4" />
                    {!isCollapsed && <span className="ml-2">Settings</span>}
                </Button>
                {!isCollapsed && (
                    <div>
                        <Button
                            variant="ghost"
                            className="w-full justify-start hover:scale-105 transition-transform duration-200"
                            onClick={() => setIsToolsOpen(!isToolsOpen)}
                        >
                            <Wrench className="h-4 w-4 mr-2" />
                            Tools
                            {isToolsOpen ? <ChevronDown className="h-4 w-4 ml-auto" /> : <ChevronRight className="h-4 w-4 ml-auto" />}
                        </Button>
                        {isToolsOpen && (
                            <div className="ml-4 space-y-1">
                                <Button variant="ghost" size="sm" className="w-full justify-start hover:scale-105 transition-transform duration-200">
                                    Help
                                </Button>
                                <Button variant="ghost" size="sm" className="w-full justify-start hover:scale-105 transition-transform duration-200">
                                    About
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </nav>
            <footer className="mt-4">
                {!isCollapsed && <p className="text-xs text-muted-foreground">Version 1.0.0</p>}
            </footer>
        </aside>
    )
}

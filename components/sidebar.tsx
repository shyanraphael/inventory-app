import { UserButton } from "@stackframe/stack";
import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Link from "next/link";

export default function Sidebar({currentPath ="/dashboard"}:{currentPath?:string}){
    const navigation = [
        {name:"Dashboard",href:"/dashboard",icon:BarChart3},
        {name:"Inventory", href:"/inventory",icon:Package},
        {name:"Add Product",href:"/add-product",icon:Plus},
        {name:"Settings",href:"/settings",icon:Settings},
    ];

    return(
        <div className="fixed left-0 right-0 top-0 bg-gray-900 text-white min-h-screen w-64 p-6 z-10">
            <div className="mb-8">
                {/*Title Section*/}
                <div className="flex items-center space-x-2 mb-4">
                    <BarChart3 className="w-7 h-7"/>
                    <span className="text-lg font-semibold">Inventory App</span>
                </div>
                
                <nav className="space-y-1">
                    <div className="text-xm font-semibold text-gray-400 uppercase">Inventory</div>
                    {navigation.map((item, key)=>{
                        const IconComponent = item.icon;
                        const isActive = currentPath === item.href;
                        return (
                            <Link
                                href={item.href}
                                key={key}
                                className={`flex items-center space-x-3 px-3 py-2 rounded-xl ${isActive ? "bg-purple-100 text-gray-800": "hover:bg-gray-800 text-gray-300"}`}>
                                <IconComponent className="w-4 h-4 mr-2"/>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* shows the user pfp and user info (can sign out and sign in and view user info once clicked)*/}
                <div className="absolute bottom-0 left-0 right-0 border-t border-gray-700 p-4">
                    <div className="flex items-center justify-between"></div>
                        <UserButton showUserInfo/>
                </div>
            </div>
        </div>
    );
}
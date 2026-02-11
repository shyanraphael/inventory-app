import Sidebar from "@/components/sidebar";
import ProductsChart from "@/components/productChart";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { get } from "http";
import { TrendingUpIcon } from "lucide-react";

export default async function DashboardPage(){
    const user = await getCurrentUser();
    const userId = user.id;

    console.log("User ID:", userId); // Log the user ID to verify it's being retrieved correctly

    const [totalProducts, lowStock, allProducts] = await Promise.all([
        prisma.product.count({where: {userId}}),
        prisma.product.count({
        where:{
            userId,
            lowStockAt:{not:null},
            quantity:{lte:5}
        },
        }),
        prisma.product.findMany({
            where:{userId},
            select:{price:true, quantity:true, createdAt:true},
        }),
    ])    

    //all this is put into one Promise.all to make it faster
    // //if you dont put anything it's gonna count all the products, but you can also add filters here
    // const totalProducts = await prisma.product.count({where: {userId}});
    // const lowStock = await prisma.product.count({
    //     where:{
    //         userId,
    //         lowStockAt:{not:null},
    //         quantity:{lte:5}
    //     },
    // });


    // const allProducts = await prisma.product.findMany({
    //     where:{userId},
    //     select:{price:true, quantity:true, createdAt:true},
    // });

    const totalValue = allProducts.reduce((sum: number, product: { price: any; quantity: any; }) => sum + Number(product.price) * Number(product.quantity), 0);

    const now = new Date();
    const weeklyProductsData = []

    for(let i=11; i>=0; i--){
        const weekStart = new Date(now);
        weekStart.setDate(weekStart.getDate() -i*7)
        weekStart.setHours(0,0,0,0);

        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() +6)
        weekEnd.setHours(23,59,59,999);

        const weekLabel = `${String(weekStart.getMonth()+1).padStart(2, "0")}/${String(weekStart.getDate()+1).padStart(2, "0")}`

        const weekProducts = allProducts.filter((product: { createdAt: Date; }) => {
            const productDate = new Date(product.createdAt);
            return(
                productDate>=weekStart && productDate<=weekEnd
            );
        });

        weeklyProductsData.push({
            week: weekLabel,
            products: weekProducts.length,
        });
        
    }

    //RECENT PRODUCTS
    const recent = await prisma.product.findMany({
        //you get the 5 most recent products, you can change this to get more or less
        where:{userId},
        orderBy:{createdAt:"desc"},
        take:5,
    });

    return (
    <div className="min-h-screen bg-gray-50">
        <Sidebar currentPath="/dashboard"/>
        <main className="ml-64 p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div >
                        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
                        <p className="text-sm text-gray-500">Welcome back! Here is your inventory overview.</p>
                    </div>
                </div>
            </div>

            {/* Whole top section Key Matrics and New Products Per Week */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Key Metrics Sections */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Key Metrcis</h2>
                    <div className="grid grid-cols-3 gap-6">

                        {/* Total Products Sections */}
                        <div className="text-center">
                            <div className="text-3xl font-bold text-gray-900">{Number(totalProducts).toFixed(0)}</div>
                            <div className="text-sm text-gray-600">Total Products</div>
                            <div className="flex items-center justify-center mt-1">
                                <span className="text-xs text-green-600">+{totalProducts}</span>
                                <TrendingUpIcon className="w-3 h-3 text-green-600 ml-1"/>
                            </div>
                        </div>

                        {/* Total Value Section */}
                        <div className="text-center">
                            <div className="text-3xl font-bold text-gray-900">Rs.{Number(totalValue).toFixed(0)}</div>
                            <div className="text-sm text-gray-600">Total Value</div>
                            <div className="flex items-center justify-center mt-1">
                                <span className="text-xs text-green-600">+{totalValue}</span>
                                <TrendingUpIcon className="w-3 h-3 text-green-600 ml-1"/>
                            </div>
                        </div>

                        {/* Low Stock Section */}
                        <div className="text-center">
                            <div className="text-3xl font-bold text-gray-900">{Number(lowStock).toFixed(0)}</div>
                            <div className="text-sm text-gray-600">Low Stock Products</div>
                            <div className="flex items-center justify-center mt-1">
                                <span className="text-xs text-green-600">+{lowStock}</span>
                                <TrendingUpIcon className="w-3 h-3 text-green-600 ml-1"/>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Inventory Over time */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2>New products per week</h2>
                    </div>
                    {/* Actual chart */}
                    <div className="h-48">
                        <ProductsChart data={weeklyProductsData}/>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Stock Levels */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Stock Levels</h2>
                    </div>
                    <div className="space-y-3">
                        {/* Looping recent products */}
                        {recent.map((product, key)=>{
                            //stocklevel colours are based on colors
                            const stockLevel = product.quantity === 0 ? 0: product.quantity <= (product.lowStockAt || 5) ? 1 :2;

                            const bgColors = ["bg-red-600", "bg-yellow-600", "bg-green-600"];
                            const textColors = ["text-red-600", "text-yellow-600", "text-green-600"];
                            return(
                                <div key={key} className="flex items-center justify-between p-3 rounded-lg  bg-gray-100">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-3 h-3 rounded-2xl ${bgColors[stockLevel]}`}/>
                                        <span className="text-sm font-medium text-gray-900">{product.name}</span>
                                    </div>
                                    <div className={`text-sm font-medium ${textColors[stockLevel]}`}>{product.quantity} units</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </main>
    </div>
    );
}